from django.db import models
from django.utils.text import slugify

class Profile(models.Model):
    """Singleton/Main profile model for Abhinav Singh."""
    name = models.CharField(max_length=100, default="ABHINAV SINGH")
    roles = models.CharField(
        max_length=255, 
        default="Python Full-Stack Developer | Software Developer | Problem Solver"
    )
    hero_greeting = models.CharField(max_length=150, default="Hi, I'm Abhinav Singh 👋")
    hero_tagline = models.CharField(max_length=150, default="Python Full-Stack Developer")
    hero_intro = models.TextField(
        default="Aspiring Software Developer passionate about Full-Stack Development, Problem-Solving and building impactful software solutions."
    )
    
    # About Me
    about_title = models.CharField(max_length=150, default="More Than Just Code.")
    about_intro = models.TextField(
        default="I am a motivated computer science engineer specializing in full-stack development with Python and Django. I love architecting robust backend systems, intuitive user experiences, and solving real-world challenges through elegant, maintainable code.",
        help_text="[WRITE YOUR INTRODUCTION HERE]"
    )
    about_journey = models.TextField(
        default="My journey began with a curiosity about how software solves everyday bottlenecks. Over the years, I've honed skills across Python, relational databases, and modern frontend frameworks, creating end-to-end applications from predictive ML models to collaborative platforms.",
        help_text="[WRITE YOUR DEVELOPMENT JOURNEY HERE]"
    )
    about_motivation = models.TextField(
        default="What drives me every day is the process of continuous learning and turning complex algorithmic logic into tangible digital products that make a difference.",
        help_text="[WRITE WHAT MOTIVATES YOU HERE]"
    )
    
    # Personal info card
    location = models.CharField(max_length=120, default="Prayagraj / Uttar Pradesh, India")
    current_role = models.CharField(max_length=120, default="Python Full-Stack Developer & B.Tech Scholar")
    availability = models.CharField(max_length=120, default="Open to Software Engineering & Full-Stack Opportunities")
    interests = models.CharField(max_length=200, default="Full-Stack Systems, Machine Learning, Algorithms & Open Source")
    
    # Media & Links
    profile_image = models.ImageField(upload_to="profile/", blank=True, null=True)
    resume_file = models.FileField(upload_to="resume/", blank=True, null=True)
    resume_view_link = models.URLField(blank=True, default="", help_text="Direct link to resume online preview (e.g. Google Drive/Cloud)")
    github_url = models.URLField(default="https://github.com/Abhi2701Singh")
    github_username = models.CharField(max_length=100, default="Abhi2701Singh")
    linkedin_url = models.URLField(default="https://www.linkedin.com/in/abhinav-singh-303869294/")
    email = models.EmailField(default="erabhinav2701@gmail.com")
    phone = models.CharField(max_length=30, blank=True, default="")
    
    # SEO & Extras
    meta_description = models.TextField(
        default="Portfolio of Abhinav Singh - Python Full-Stack Developer, Software Engineer, and Problem Solver."
    )
    is_active = models.BooleanField(default=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Portfolio Profile"
        verbose_name_plural = "Portfolio Profiles"

    def __str__(self):
        return f"{self.name} Profile"


class Stat(models.Model):
    """Numerical highlight stats."""
    label = models.CharField(max_length=50) # e.g. "Projects", "Technologies"
    value = models.CharField(max_length=20) # e.g. "2+", "10+"
    suffix = models.CharField(max_length=10, blank=True, default="")
    icon = models.CharField(max_length=50, default="code", help_text="Lucide icon name (e.g. code, cpu, trophy, award)")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return f"{self.value} {self.label}"


class Philosophy(models.Model):
    """'How I Think' cards."""
    title = models.CharField(max_length=100) # e.g. Problem Solver
    description = models.TextField()
    icon = models.CharField(max_length=50, default="cpu", help_text="Lucide icon name")
    accent_color = models.CharField(max_length=30, default="indigo")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        verbose_name = "Philosophy Card"
        verbose_name_plural = "Philosophy Cards"
        ordering = ["order", "id"]

    def __str__(self):
        return self.title


class SkillCategory(models.Model):
    """Category grouping for skills."""
    name = models.CharField(max_length=100) # Programming Languages, Databases, etc.
    order = models.PositiveIntegerField(default=0)

    class Meta:
        verbose_name = "Skill Category"
        verbose_name_plural = "Skill Categories"
        ordering = ["order", "id"]

    def __str__(self):
        return self.name


class Skill(models.Model):
    """Individual skill item."""
    category = models.ForeignKey(SkillCategory, on_delete=models.CASCADE, related_name="skills")
    name = models.CharField(max_length=100)
    description = models.CharField(max_length=255, default="Core technology", help_text="Editable short hover description")
    level = models.CharField(max_length=50, default="Proficient", help_text="e.g. Advanced, Proficient, 90%")
    icon_class = models.CharField(max_length=80, blank=True, default="code", help_text="Icon name or SVG badge identifier")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return f"{self.name} ({self.category.name})"


class CurrentlyExploring(models.Model):
    """'Currently Exploring' / Learning section."""
    technology = models.CharField(max_length=100)
    why = models.TextField(help_text="Why are you learning it?")
    progress = models.CharField(max_length=50, default="In Progress", blank=True)
    next_goal = models.CharField(max_length=200, help_text="What is your next goal?")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        verbose_name = "Currently Exploring"
        verbose_name_plural = "Currently Exploring"
        ordering = ["order", "id"]

    def __str__(self):
        return self.technology


class Experience(models.Model):
    """Experience and Training."""
    company = models.CharField(max_length=150)
    role = models.CharField(max_length=150)
    duration = models.CharField(max_length=100) # e.g. Sep 2024 – Oct 2024
    location = models.CharField(max_length=100, default="India / Remote")
    description = models.TextField(blank=True, default="")
    responsibilities = models.TextField(
        help_text="List key responsibilities, one per line or JSON bullet points"
    )
    technologies = models.CharField(max_length=255, default="Django, Python, HTML, CSS, JavaScript, Bootstrap")
    achievements = models.TextField(blank=True, default="", help_text="Key achievements or impact")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def get_responsibilities_list(self):
        return [r.strip() for r in self.responsibilities.split("\n") if r.strip()]

    def get_tech_list(self):
        return [t.strip() for t in self.technologies.split(",") if t.strip()]

    def __str__(self):
        return f"{self.role} at {self.company}"


class Project(models.Model):
    """Featured Project with comprehensive Case Study structure."""
    CATEGORY_CHOICES = [
        ("all", "All"),
        ("web", "Web Development"),
        ("django", "Django"),
        ("python", "Python"),
        ("aiml", "AI/ML"),
        ("game", "3D & Game"),
        ("other", "Other"),
    ]

    title = models.CharField(max_length=150)
    slug = models.SlugField(unique=True, blank=True)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default="django")
    category_label = models.CharField(max_length=50, default="Django / Full-Stack")
    short_description = models.TextField()

    # Deep Case Study Elements
    problem = models.TextField(help_text="The core problem this project addresses")
    idea = models.TextField(help_text="The concept and foundational idea")
    solution = models.TextField(help_text="How the system solves the problem")
    architecture = models.TextField(help_text="Architecture and system design details")
    technologies = models.CharField(max_length=255, help_text="Comma-separated tech stack")
    features = models.TextField(help_text="Key features, one per line")
    data_analyzed = models.TextField(blank=True, default="", help_text="Data variables or datasets analyzed (if applicable)")
    implementation = models.TextField(blank=True, default="", help_text="Technical implementation highlights")
    challenges = models.TextField(blank=True, default="", help_text="Key challenges encountered and solutions")
    results = models.TextField(blank=True, default="", help_text="Outcome, performance, metrics, or impact")
    learnings = models.TextField(blank=True, default="", help_text="What I learned from building this")

    # Links & Media
    image = models.ImageField(upload_to="projects/", blank=True, null=True)
    live_demo_url = models.URLField(blank=True, null=True, help_text="Leave blank if not deployed")
    github_url = models.URLField(blank=True, null=True, help_text="Link to repository")
    is_featured = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["order", "-created_at"]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def get_features_list(self):
        return [f.strip() for f in self.features.split("\n") if f.strip()]

    def get_tech_list(self):
        return [t.strip() for t in self.technologies.split(",") if t.strip()]

    def get_data_analyzed_list(self):
        if not self.data_analyzed:
            return []
        return [d.strip() for d in self.data_analyzed.split("\n") if d.strip()]

    def __str__(self):
        return self.title


class Education(models.Model):
    """Education History."""
    degree = models.CharField(max_length=150)
    institution = models.CharField(max_length=200)
    period = models.CharField(max_length=100) # e.g. Sep 2022 – June 2026
    score = models.CharField(max_length=50) # e.g. CGPA: 7.4 or 77%
    relevant_coursework = models.TextField(
        blank=True, default="", 
        help_text="Relevant subjects or coursework, comma or newline separated"
    )
    order = models.PositiveIntegerField(default=0)

    class Meta:
        verbose_name_plural = "Education"
        ordering = ["order", "id"]

    def get_coursework_list(self):
        if not self.relevant_coursework:
            return []
        if "\n" in self.relevant_coursework:
            return [c.strip() for c in self.relevant_coursework.split("\n") if c.strip()]
        return [c.strip() for c in self.relevant_coursework.split(",") if c.strip()]

    def __str__(self):
        return f"{self.degree} - {self.institution}"


class Achievement(models.Model):
    """Achievements and recognitions."""
    title = models.CharField(max_length=150) # e.g. Hackathon Achievement
    category = models.CharField(max_length=100, default="Hackathon", help_text="e.g. Hackathon, Competition, Project, Other")
    description = models.TextField(help_text="Achievement details")
    icon = models.CharField(max_length=50, default="trophy", help_text="Lucide icon name")
    date = models.CharField(max_length=50, blank=True, default="")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.title


class Certification(models.Model):
    """Certifications & credentials."""
    title = models.CharField(max_length=150)
    organization = models.CharField(max_length=150)
    issue_date = models.CharField(max_length=100, blank=True, default="Issued")
    grade_or_type = models.CharField(max_length=100, blank=True, default="", help_text="e.g. Grade A+, Participation")
    credential_id = models.CharField(max_length=100, blank=True, default="", help_text="[Credential ID]")
    verification_url = models.URLField(blank=True, null=True, help_text="[Verification link]")
    certificate_file = models.FileField(upload_to="certifications/", blank=True, null=True, help_text="Certificate document/PDF")
    image = models.ImageField(upload_to="certifications/", blank=True, null=True)
    icon = models.CharField(max_length=50, default="award")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return f"{self.title} - {self.organization}"


class JourneyMilestone(models.Model):
    """Timeline of personal & coding journey."""
    year = models.CharField(max_length=50) # e.g. 2021, 2022, 2024, Next Chapter
    title = models.CharField(max_length=150) # e.g. Started Coding
    description = models.TextField(blank=True, default="")
    icon = models.CharField(max_length=50, default="milestone")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        verbose_name = "Journey Milestone"
        verbose_name_plural = "Journey Milestones"
        ordering = ["order", "id"]

    def __str__(self):
        return f"[{self.year}] {self.title}"


class Hobby(models.Model):
    """'Beyond the Code' Hobbies & Interests."""
    name = models.CharField(max_length=100) # Coding, Gaming, Reading, etc.
    description = models.TextField(blank=True, default="", help_text="Leave blank to automatically hide this card!")
    icon = models.CharField(max_length=50, default="heart")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        verbose_name_plural = "Hobbies & Interests"
        ordering = ["order", "id"]

    def __str__(self):
        return self.name


class Value(models.Model):
    """'What I Value' core principles."""
    title = models.CharField(max_length=100) # Learning, Consistency, Creativity, etc.
    description = models.TextField()
    icon = models.CharField(max_length=50, default="sparkles")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.title


class Testimonial(models.Model):
    """Endorsements & Testimonials."""
    person_name = models.CharField(max_length=120)
    role = models.CharField(max_length=120)
    company = models.CharField(max_length=120)
    testimonial = models.TextField()
    avatar = models.ImageField(upload_to="testimonials/", blank=True, null=True)
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return f"{self.person_name} ({self.company})"


class BlogPost(models.Model):
    """Articles / Blog section."""
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True, blank=True)
    category = models.CharField(max_length=100, default="Python")
    summary = models.TextField()
    content = models.TextField(blank=True, default="")
    created_at = models.DateField(auto_now_add=True)
    is_published = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "-created_at"]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


class ContactMessage(models.Model):
    """Incoming messages via contact form."""
    name = models.CharField(max_length=100)
    email = models.EmailField()
    subject = models.CharField(max_length=200)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"Message from {self.name}: {self.subject}"
