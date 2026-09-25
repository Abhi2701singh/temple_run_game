from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from portfolio.models import (
    Profile, Stat, Philosophy, SkillCategory, Skill,
    CurrentlyExploring, Experience, Project, Education,
    Achievement, Certification, JourneyMilestone, Hobby,
    Value, Testimonial, BlogPost
)

class Command(BaseCommand):
    help = "Seed database with Abhinav Singh's real portfolio data without demo placeholders"

    def handle(self, *args, **options):
        self.stdout.write(self.style.NOTICE("Seeding portfolio data with authentic information..."))

        # 1. Superuser
        User = get_user_model()
        if not User.objects.filter(username="admin").exists():
            User.objects.create_superuser("admin", "admin@example.com", "admin123")
            self.stdout.write(self.style.SUCCESS("Created default superuser: username='admin', password='admin123'"))
        else:
            self.stdout.write(self.style.NOTICE("Superuser 'admin' already exists."))

        # 2. Profile
        profile, created = Profile.objects.update_or_create(
            id=1,
            defaults={
                "name": "ABHINAV SINGH",
                "roles": "Python & Django Developer | Full-Stack Developer | Problem Solver",
                "hero_greeting": "Hi, I'm Abhinav Singh 👋",
                "hero_tagline": "Python & Django Developer | Full-Stack Developer",
                "hero_intro": "Software Developer with a strong foundation in Python and Django, and hands-on experience in developing web applications. Skilled in HTML, CSS, JavaScript, Bootstrap, Flask, MySQL, and SQLite.",
                "about_title": "More Than Just Code.",
                "about_intro": "Software Developer with a strong foundation in Python and Django, and hands-on experience in developing web applications. Skilled in HTML, CSS, JavaScript, Bootstrap, Flask, MySQL, and SQLite. Familiar with data handling using NumPy and Pandas, along with GitHub and VS Code. Interested in building practical, user-friendly applications while continuously improving technical and problem-solving skills.",
                "about_journey": "Undergraduate Computer Science Engineer at United Institute of Technology (AKTU) with practical hands-on experience in Django full-stack web development, automation, and machine learning.",
                "about_motivation": "Driven by solving real-world challenges through clean software architecture, reliable backend systems, and continuous learning.",
                "location": "Prayagraj, Uttar Pradesh, India",
                "current_role": "Python & Django Full-Stack Developer",
                "availability": "Available for Full-Stack & Software Engineering Roles",
                "interests": "Full-Stack Web Architecture, Machine Learning, System Design, Problem Solving, Open Source",
                "resume_file": "resume/Abhinav_Resume.pdf",
                "resume_view_link": "https://drive.google.com/file/d/1rAC0lv-pYXRut90e3lMX8uBRM2q2GsfN/view?usp=sharing",
                "github_url": "https://github.com/Abhi2701Singh",
                "github_username": "Abhi2701Singh",
                "linkedin_url": "https://www.linkedin.com/in/abhinav-singh-303869294/",
                "email": "erabhinav2701@gmail.com",
                "phone": "",
                "meta_description": "Official portfolio of Abhinav Singh - Python & Django Full-Stack Developer, Software Developer, and Problem Solver."
            }
        )
        self.stdout.write(self.style.SUCCESS("Updated Profile with clean real data"))

        # 3. Stats
        stats_data = [
            {"label": "Projects", "value": "5+", "suffix": "", "icon": "folder-git-2", "order": 1},
            {"label": "Technologies", "value": "12+", "suffix": "", "icon": "cpu", "order": 2},
            {"label": "Hackathons", "value": "2+", "suffix": "", "icon": "zap", "order": 3},
            {"label": "Certifications", "value": "7+", "suffix": "", "icon": "award", "order": 4},
        ]
        for s in stats_data:
            Stat.objects.update_or_create(label=s["label"], defaults=s)
        self.stdout.write(self.style.SUCCESS("Seeded Stats"))

        # 4. Philosophy
        philosophy_data = [
            {
                "title": "Problem Solver",
                "description": "Approaching complex challenges by breaking them down into manageable algorithmic components and designing scalable, elegant solutions.",
                "icon": "cpu",
                "accent_color": "purple",
                "order": 1,
            },
            {
                "title": "Continuous Learner",
                "description": "Constantly exploring modern frameworks, software engineering best practices, and new technologies to stay ahead in an evolving landscape.",
                "icon": "book-open",
                "accent_color": "indigo",
                "order": 2,
            },
            {
                "title": "Builder",
                "description": "Transforming abstract requirements and ideas into functional, production-ready, and intuitive digital applications.",
                "icon": "hammer",
                "accent_color": "violet",
                "order": 3,
            },
            {
                "title": "Team Player",
                "description": "Valuing clear communication, active collaboration, constructive code reviews, and positive cross-functional synergy.",
                "icon": "users",
                "accent_color": "blue",
                "order": 4,
            },
        ]
        for p in philosophy_data:
            Philosophy.objects.update_or_create(title=p["title"], defaults=p)
        self.stdout.write(self.style.SUCCESS("Seeded Philosophy"))

        # 5. Skills & Categories
        categories_data = [
            {
                "name": "Programming Languages",
                "order": 1,
                "skills": [
                    {"name": "Python", "description": "Primary programming language", "level": "Proficient", "icon_class": "python", "order": 1},
                ]
            },
            {
                "name": "Web Technologies / Frameworks",
                "order": 2,
                "skills": [
                    {"name": "HTML", "description": "Semantic markup and accessible structure", "level": "Proficient", "icon_class": "html5", "order": 1},
                    {"name": "CSS", "description": "Modern responsive layout styling and animations", "level": "Proficient", "icon_class": "css3", "order": 2},
                    {"name": "Bootstrap", "description": "Responsive grid and UI component framework", "level": "Proficient", "icon_class": "bootstrap", "order": 3},
                    {"name": "Django", "description": "Full-stack web development framework", "level": "Proficient", "icon_class": "django", "order": 4},
                    {"name": "Flask", "description": "Lightweight microframework for APIs and web services", "level": "Familiar", "icon_class": "flask", "order": 5},
                ]
            },
            {
                "name": "Databases",
                "order": 3,
                "skills": [
                    {"name": "MySQL", "description": "Relational database design and queries", "level": "Proficient", "icon_class": "database", "order": 1},
                    {"name": "SQLite", "description": "Embedded relational database for agile development", "level": "Proficient", "icon_class": "database", "order": 2},
                ]
            },
            {
                "name": "Libraries",
                "order": 4,
                "skills": [
                    {"name": "NumPy", "description": "High-performance array computing and mathematical operations", "level": "Proficient", "icon_class": "binary", "order": 1},
                    {"name": "Pandas", "description": "Data manipulation and structured analysis", "level": "Proficient", "icon_class": "table", "order": 2},
                ]
            },
            {
                "name": "Tools",
                "order": 5,
                "skills": [
                    {"name": "GitHub", "description": "Version control, branching, and team collaboration", "level": "Proficient", "icon_class": "github", "order": 1},
                    {"name": "VS Code", "description": "Primary integrated development environment and tooling", "level": "Proficient", "icon_class": "code-2", "order": 2},
                ]
            },
            {
                "name": "AI-Assisted Development & Automation",
                "order": 6,
                "skills": [
                    {"name": "ChatGPT & Antigravity", "description": "AI-assisted coding, debugging, code analysis, and rapid feature development", "level": "Advanced", "icon_class": "bot", "order": 1},
                    {"name": "Prompt Engineering", "description": "Structured prompting for code generation, documentation, and system design", "level": "Advanced", "icon_class": "sparkles", "order": 2},
                    {"name": "Playwright & RPA", "description": "Headless browser automation and Chrome DevTools Protocol (CDP)", "level": "Proficient", "icon_class": "cpu", "order": 3},
                ]
            }
        ]

        for cat_item in categories_data:
            cat, _ = SkillCategory.objects.get_or_create(name=cat_item["name"], defaults={"order": cat_item["order"]})
            for s in cat_item["skills"]:
                Skill.objects.update_or_create(category=cat, name=s["name"], defaults=s)
        self.stdout.write(self.style.SUCCESS("Seeded Skill Categories and Skills"))

        # 6. Currently Exploring (Clean without placeholder brackets)
        CurrentlyExploring.objects.all().delete()
        exploring_data = [
            {
                "technology": "Docker & FastAPI",
                "why": "Containerizing microservices and building high-throughput asynchronous REST APIs.",
                "progress": "Active Study",
                "next_goal": "Deploy containerized Django and FastAPI applications on cloud infrastructure.",
                "order": 1
            },
            {
                "technology": "System Design & Cloud Architecture",
                "why": "Deepening knowledge of scalable distributed systems, caching strategies, and database indexing.",
                "progress": "Ongoing",
                "next_goal": "Design high-availability full-stack application blueprints.",
                "order": 2
            }
        ]
        for e in exploring_data:
            CurrentlyExploring.objects.create(**e)
        self.stdout.write(self.style.SUCCESS("Cleaned and Seeded Currently Exploring"))

        # 7. Experience
        Experience.objects.update_or_create(
            company="Softpro India Computer Technologies Pvt Ltd",
            role="Django Full Stack Developer – Summer Training",
            defaults={
                "duration": "Sep 2024 – Nov 2024",
                "location": "Lucknow, India / Hybrid",
                "description": "Intensive summer training and development program focusing on building robust full-stack web applications with Python and Django.",
                "responsibilities": (
                    "Developed and worked on Django-based web applications using Python, focusing on backend development, application functionality, and smooth integration between different components.\n"
                    "Designed and implemented responsive web pages using HTML, CSS, JavaScript, and Bootstrap, with attention to clean layouts and user-friendly interfaces.\n"
                    "Worked on improving the overall UI/UX of web applications while gaining practical experience in full-stack development, debugging, and implementing application features."
                ),
                "technologies": "Python, Django, HTML, CSS, JavaScript, Bootstrap, Flask, MySQL, SQLite",
                "achievements": "Engineered responsive Django web applications and optimized interface performance across devices.",
                "order": 1,
            }
        )
        self.stdout.write(self.style.SUCCESS("Seeded Experience"))

        # 8. Projects
        # Remove any legacy slug
        Project.objects.filter(slug="school-erp-institutional-management-platform").delete()

        Project.objects.update_or_create(
            slug="studymate-notes-sharing-website",
            defaults={
                "title": "StudyMate – Engineering Notes & Academic Resource Platform",
                "category": "django",
                "category_label": "Django Full-Stack & Academic",
                "short_description": "Full-stack academic platform built using Django & Bootstrap 5 to organize university notes and Quantum series across 4 academic years with drag-and-drop uploads and instant search.",
                "problem": "Engineering students across semesters struggled to locate organized, subject-specific university notes, previous year question papers, and Quantum series in a structured repository.",
                "idea": "Create a lightweight, highly structured web portal where students can instantly filter notes by year, semester, and subject, while authorized student contributors can upload resources.",
                "solution": "Engineered a responsive Django web platform with categorized year-wise modules, smart dependency pickers for subjects, drag-and-drop document upload workflows, and client-side instant search filtering.",
                "architecture": "Full-stack Django MVC architecture deployed on Vercel with WhiteNoise for efficient static asset streaming, SQLite database, and automated CI/CD via GitHub.",
                "technologies": "Python, Django, JavaScript, Bootstrap 5, SQLite, WhiteNoise, Vercel, Git",
                "features": (
                    "Organize university notes and Quantum series across 4 academic years\n"
                    "Interactive upload workflow with drag-and-drop file inputs and dynamic APIs for subject-chapter dependency selection\n"
                    "Enhanced Django Admin with model inlines, auto-assigned uploaders, and role-based access for fast content management\n"
                    "Real-time client search for instant note filtering\n"
                    "Deployed 24/7 on Vercel with automated GitHub CI/CD"
                ),
                "data_analyzed": (
                    "Subject & Chapter Hierarchies\n"
                    "File Type & Size Validation Records\n"
                    "Search Query Frequency & Trends"
                ),
                "implementation": "Configured dynamic Django form dependencies, drag-and-drop file inputs, real-time client search filtering, WhiteNoise static file streaming, and Vercel serverless deployment.",
                "challenges": "Managing cross-dependent foreign keys (Subject -> Chapter -> Notes) dynamically without page reloads, and handling serverless static/media asset delivery.",
                "results": "Deployed production portal serving categorized study resources, reducing resource discovery time for engineering students from minutes to seconds.",
                "learnings": "Mastered dynamic Django form dependencies, client-side real-time filtering, WhiteNoise static file optimization, and Vercel serverless deployment.",
                "live_demo_url": "https://studymate-tawny.vercel.app",
                "github_url": "https://github.com/Abhi2701singh/StudyMate",
                "is_featured": True,
                "order": 1,
            }
        )

        Project.objects.update_or_create(
            slug="edumanage-multi-school-erp",
            defaults={
                "title": "EduManage – Multi-School ERP Platform",
                "category": "django",
                "category_label": "Django / Multi-Tenant SaaS",
                "short_description": "Multi-school operations management SaaS ERP engineered with Django and PostgreSQL, enabling multiple schools to run securely on a single platform with strict tenant isolation and 5 role-based portals.",
                "problem": "Managing educational institutions involves complex logistical overhead—fragmented student records, paper attendance, slow fee reconciliation, and disconnected portals for administrators, teachers, students, and parents.",
                "idea": "Develop an all-in-one multi-tenant School ERP architecture that unifies schools, academics, attendance, examinations, homework, and fee processing under a single high-performance web platform.",
                "solution": "Built EduManage with Django and modular apps (Schools, Students, Teachers, Academics, Attendance, Fees, Examinations, Homework, Dashboard), equipped with multi-school tenancy, secure role authentication, and deployed to Cloudflare Pages.",
                "architecture": "Django Modular Architecture (10+ Specialized Domain Apps: Schools, Accounts, Students, Teachers, Academics, Attendance, Fees, Examinations, Homework, Dashboard) -> Relational Database ORM -> Multi-School RBAC Middleware -> Cloudflare Tunnel / Pages Deployment.",
                "technologies": "Python, Django, Django REST Framework, PostgreSQL, Bootstrap 5, Cloudflare",
                "features": (
                    "Multi-Tenant Architecture: Scalable SaaS ERP using Django & PostgreSQL with strict tenant-level data isolation\n"
                    "Role-Based Access Control (RBAC): 5 dedicated role portals (Super Admin, Principal, Teachers, Students, Parents) with custom session authentication\n"
                    "End-to-End Academic Modules: Automated student admissions with dynamic login credential generation (Name / DOB), attendance, timetable, exams, fees\n"
                    "RESTful APIs & Responsive UI: Built using Django REST Framework (DRF) and mobile-first Bootstrap 5 interface\n"
                    "Fee Billing, Invoicing & Digital Receipt Generation with dues tracking"
                ),
                "data_analyzed": (
                    "Multi-School Enrollment Statistics\n"
                    "Attendance Rates & Absenteeism Trends\n"
                    "Fee Collections & Outstanding Balances\n"
                    "Examination Performance & Grade Distributions"
                ),
                "implementation": "Structured 10 decoupled Django applications with clean foreign-key relationships, custom dashboard analytics, session-based role authorization, and Cloudflare Pages serverless edge tunnel integration.",
                "challenges": "Enforcing multi-school data isolation, managing cross-app model dependencies, and architecting a seamless build and tunnel pipeline for Cloudflare Pages.",
                "results": "Delivered a fully responsive, enterprise-grade multi-school platform with zero downtime, instant load times on Cloudflare Pages, and centralized management across departments.",
                "learnings": "Mastered large-scale modular Django design, enterprise multi-tenant database modeling, Cloudflare Pages deployment workflows, and building production-ready ERP portals.",
                "live_demo_url": "https://edumanage-school-erp.pages.dev",
                "github_url": "https://github.com/Abhi2701singh/school-erp",
                "is_featured": True,
                "order": 2,
            }
        )

        Project.objects.update_or_create(
            slug="omnicart-autonomous-quick-commerce-price-intelligence",
            defaults={
                "title": "OmniCart — Autonomous Quick-Commerce & Price Intelligence Engine",
                "category": "web",
                "category_label": "Full-Stack / Automation & NLP",
                "short_description": "Autonomous quick-commerce price intelligence engine that parses multilingual grocery lists, matches items via Bayesian rating algorithms, and automates dual-cart checkout across Zepto and Blinkit with 0% bill discrepancy.",
                "problem": "Quick-commerce shoppers waste substantial time manually comparing prices and product availability across competing delivery apps like Zepto and Blinkit for weekly grocery lists.",
                "idea": "Create an intelligent RPA and NLP engine that accepts unstructured grocery lists in Hindi or English, compares real-time store inventories, and automates cart creation with optimal pricing.",
                "solution": "Engineered an off-screen RPA automation pipeline using Playwright and Chrome DevTools Protocol (CDP) connected to a multilingual NLP parser and WebSocket live comparison interface.",
                "architecture": "Node.js & Express microservice orchestrating headless Playwright browsers via CDP, connected to a Python NLP parser, WebSocket price streaming, and a responsive web dashboard.",
                "technologies": "Node.js, Express.js, Playwright, Chrome DevTools Protocol (CDP), WebSockets, JavaScript, Python",
                "features": (
                    "Dual-Platform Automation: Built an off-screen RPA engine using Playwright & CDP across Zepto and Blinkit, automating product search, pack increments, and background cart additions\n"
                    "Multilingual NLP Parser: Developed a text parsing pipeline to extract items, units, and quantities from unstructured Hindi and English ration lists with automated budget detection\n"
                    "Smart Matching & Fallback: Implemented Bayesian rating algorithms with category filters to pick top-rated products, auto-switching brands when stock limits hit\n"
                    "Live Comparison & 1-Click Checkout: Integrated WebSockets to display verified side-by-side price breakdowns with 0% bill discrepancy, enabling instant 1-click cart checkout"
                ),
                "data_analyzed": (
                    "Dark-store real-time product catalogs\n"
                    "Unit and pack size conversions\n"
                    "Bayesian customer rating weights\n"
                    "Price discrepancies across vendors"
                ),
                "implementation": "Wrote automated CDP sessions driving headless Chromium instances, constructed custom NLP tokenizers for Hinglish ration lists, and pushed state deltas through persistent WebSockets.",
                "challenges": "Managing dynamic dark-store out-of-stock events and reconciling discrepancies between package weights across competing catalog vendors.",
                "results": "Achieved 0% bill discrepancy on price comparisons, reducing a 15-minute manual multi-app shopping process down to seconds.",
                "learnings": "Mastered Chrome DevTools Protocol automation, Bayesian product ranking, multilingual regex & NLP extraction, and real-time WebSocket state management.",
                "live_demo_url": "",
                "github_url": "https://github.com/Abhi2701singh",
                "is_featured": True,
                "order": 3,
            }
        )

        Project.objects.update_or_create(
            slug="3d-temple-run-relic-odyssey",
            defaults={
                "title": "3D Temple Run: Relic Odyssey",
                "category": "game",
                "category_label": "3D WebGL & Game Dev",
                "short_description": "Next-generation 3D ancient jungle endless runner game built with Three.js (WebGL) and procedural Web Audio API.",
                "problem": "High-performance 3D web games often suffer from heavy asset bundles, slow load times on mobile, sluggish controls, and external audio file lag.",
                "idea": "Build a zero-dependency, lightweight 3D endless runner running at 60 FPS in any browser with procedural audio synthesis and progressive biome shifts.",
                "solution": "Developed a complete 3D endless runner utilizing Three.js featuring 5 dynamic biomes, procedural obstacle generation, 3-lane physics, character unlocks, and real-time audio synthesis.",
                "architecture": "Three.js Render Loop -> Procedural Biome & Obstacle Generator -> Raycasting Hitbox Collision Engine -> Web Audio API Sound Synthesizer -> Touch/Keyboard Event Listeners -> LocalStorage High-Score Tracker.",
                "technologies": "JavaScript (ES6+), Three.js, WebGL, Web Audio API, HTML5 Canvas, CSS3, Cloudflare Pages",
                "features": (
                    "5 Dynamic Biomes (Emerald Jungle, Lost Temple, Crystal Cave, Lava Ruins, Sky Bridge)\n"
                    "Procedural Web Audio Engine Generating Real-Time Percussion & Synths\n"
                    "Smooth Jumping, Sliding & 3-Lane Switching Physics\n"
                    "Responsive Touch Swipe Gestures & Keyboard Controls\n"
                    "Collectible Engine with Magnetic Coins & Ruby Gems\n"
                    "Shop System with 5 Characters & 3 Companion Pets"
                ),
                "data_analyzed": (
                    "Distance Run\n"
                    "Coins Collected\n"
                    "Ruby Gems Picked\n"
                    "FPS Performance Benchmarks\n"
                    "Collision Hitbox Accuracy"
                ),
                "implementation": "Constructed procedural 3D obstacle meshes, dynamic atmospheric fog transitions, raycast collision detection, and zero-MP3 code-synthesized audio using Web Audio oscillators.",
                "challenges": "Maintaining 60 FPS frame rates on low-end mobile devices while rendering multi-light scenes, dynamic shadows, and particle effects.",
                "results": "Delivered a fluid, zero-install 3D gaming experience deployed globally on Cloudflare Pages with instantaneous initial load times.",
                "learnings": "Mastered 3D scene graphs, procedural mesh generation, WebGL rendering loops, audio synthesis, and mobile touch gesture optimization.",
                "live_demo_url": "https://3d-temple-run.pages.dev",
                "github_url": "https://github.com/Abhi2701singh/temple_run_game",
                "is_featured": True,
                "order": 4,
            }
        )

        Project.objects.update_or_create(
            slug="disaster-prediction-and-awareness-system",
            defaults={
                "title": "Disaster Prediction and Awareness System",
                "category": "aiml",
                "category_label": "AI / ML & Climate",
                "short_description": "Machine-learning based system for predicting flood and cyclone risks using historical and real-time weather data.",
                "problem": "Natural calamities such as floods and cyclones inflict immense loss on human lives and infrastructure due to delayed meteorological alerts and fragmented warning distribution.",
                "idea": "Leverage supervised machine learning models to analyze multi-variable atmospheric data, identify dangerous patterns, and generate rapid early warnings for vulnerable areas.",
                "solution": "An intelligent predictive system that inputs atmospheric parameters, calculates disaster risk probabilities, classifies incident severity, and surfaces real-time early alerts.",
                "architecture": "Meteorological Data Ingestion -> Feature Cleaning & Normalization -> Random Forest & Gradient Boosting Classifier Models -> Probability & Severity Assessment Engine -> Web-based Warning Dashboard.",
                "technologies": "Python, Random Forest, Gradient Boosting, NumPy, Pandas, Scikit-learn",
                "features": (
                    "Disaster probability prediction\n"
                    "Severity prediction\n"
                    "Weather data analysis\n"
                    "Early warning alerts"
                ),
                "data_analyzed": (
                    "Rainfall\n"
                    "Humidity\n"
                    "Temperature\n"
                    "Wind Speed\n"
                    "Pressure"
                ),
                "implementation": "Processed meteorological records with NumPy and Pandas. Implemented and benchmarked Random Forest and Gradient Boosting algorithms to optimize classification recall and prevent false negatives in danger alerts.",
                "challenges": "Handling imbalanced historical disaster event records and non-linear interactions across atmospheric conditions.",
                "results": "Delivered dependable disaster risk categorization with high sensitivity to extreme weather indicators.",
                "learnings": "Gained deep understanding of machine learning ensemble techniques, climate feature engineering, and designing responsive risk alerts.",
                "live_demo_url": "",
                "github_url": "https://github.com/Abhi2701singh/ML",
                "is_featured": True,
                "order": 5,
            }
        )
        self.stdout.write(self.style.SUCCESS("Seeded Featured Projects"))

        # 9. Education
        edu_data = [
            {
                "degree": "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
                "institution": "United Institute of Technology, Prayagraj (AKTU)",
                "period": "2022 – 2026",
                "score": "74%",
                "relevant_coursework": "Data Structures & Algorithms, Object-Oriented Programming (OOP), Database Management Systems (DBMS), Operating Systems, Computer Networks, Software Engineering, Web Technologies",
                "order": 1
            },
            {
                "degree": "Intermediate (Class XII – Science)",
                "institution": "PN National Public School (CBSE)",
                "period": "2021 – 2022",
                "score": "77%",
                "relevant_coursework": "Physics, Chemistry, Mathematics, Computer Science",
                "order": 2
            },
            {
                "degree": "High School (Class X)",
                "institution": "PN National Public School (CBSE)",
                "period": "2019 – 2020",
                "score": "65%",
                "relevant_coursework": "Mathematics, Science, Social Science, English, Hindi",
                "order": 3
            },
        ]
        for e in edu_data:
            Education.objects.update_or_create(degree=e["degree"], defaults=e)
        self.stdout.write(self.style.SUCCESS("Seeded Education"))
        self.stdout.write(self.style.SUCCESS("Seeded Education"))

        # 10. Achievements (Real achievements based on verified hackathons & training)
        Achievement.objects.all().delete()
        achievements_data = [
            {
                "title": "🏆 UHack Innovation Technologist",
                "category": "Hackathon",
                "description": "Participated in high-intensity 24-hour hackathon sprint architecting prototype solutions under tight time constraints.",
                "icon": "trophy",
                "date": "2024",
                "order": 1
            },
            {
                "title": "🥇 Hack2Skill – Google Developers / GDG",
                "category": "Competition",
                "description": "Engaged in Google Developer Groups collaborative sprint solving real-world algorithmic and software challenges.",
                "icon": "award",
                "date": "2024",
                "order": 2
            },
            {
                "title": "🚀 Softpro Full-Stack Training Completion",
                "category": "Project",
                "description": "Successfully engineered and deployed full-stack Django web applications and interactive interfaces during summer training.",
                "icon": "rocket",
                "date": "2024",
                "order": 3
            },
            {
                "title": "⭐ IBM SkillsBuild AI Honor",
                "category": "Certification",
                "description": "Achieved Grade A+ in Artificial Intelligence program covering foundational ML algorithms and data pipelines.",
                "icon": "star",
                "date": "2024",
                "order": 4
            },
        ]
        for a in achievements_data:
            Achievement.objects.create(**a)
        self.stdout.write(self.style.SUCCESS("Cleaned and Seeded Achievements"))

        # 11. Certifications
        Certification.objects.all().delete()
        certifications_data = [
            {
                "title": "Django Web Development – Self Paced",
                "organization": "GeeksforGeeks",
                "issue_date": "Dec 2024",
                "grade_or_type": "Course Completion (CEO Sandeep Jain)",
                "credential_id": "GFG-DJANGO-2024",
                "verification_url": "https://media.geeksforgeeks.org/courses/certificates/5c33e960633f6b520bbaa27a1cd28835.pdf",
                "certificate_file": "certifications/django_web_development_geeksforgeeks.pdf",
                "icon": "code-2",
                "order": 1
            },
            {
                "title": "100 Days of Interview Puzzles – Skill Up",
                "organization": "GeeksforGeeks (Nation SkillUp)",
                "issue_date": "Nov 2024",
                "grade_or_type": "Dedication & Consistency Award",
                "credential_id": "GFG-PUZZLE-100D",
                "verification_url": "",
                "certificate_file": "certifications/100_days_interview_puzzles_geeksforgeeks.pdf",
                "icon": "award",
                "order": 2
            },
            {
                "title": "U HACK 3.0 Ideathon – High Flyer",
                "organization": "Institution's Innovation Council, Technovators & IEEE UCER",
                "issue_date": "Aug 2024 – Sep 2024",
                "grade_or_type": "Certificate of Participation & Innovation",
                "credential_id": "UHK03159",
                "verification_url": "",
                "certificate_file": "certifications/uhack_3_0_participation_certificate.pdf",
                "icon": "zap",
                "order": 3
            },
            {
                "title": "Artificial Intelligence",
                "organization": "IBM SkillsBuild",
                "issue_date": "2024",
                "grade_or_type": "Grade A+",
                "credential_id": "IBM-SB-AI",
                "verification_url": "",
                "icon": "cpu",
                "order": 4
            },
            {
                "title": "Certificate of Participation",
                "organization": "Hack2Skill – Google Developers / GDG",
                "issue_date": "2024",
                "grade_or_type": "Google Developers Participation",
                "credential_id": "GDG-H2S",
                "verification_url": "",
                "icon": "terminal",
                "order": 5
            },
            {
                "title": "Django Full Stack Developer – Summer Training",
                "organization": "Softpro India Computer Technologies Pvt Ltd",
                "issue_date": "Sep 2024 – Oct 2024",
                "grade_or_type": "Summer Internship",
                "credential_id": "SP-INT-2024",
                "verification_url": "",
                "icon": "briefcase",
                "order": 6
            },
            {
                "title": "IoT Workshop",
                "organization": "IoT Technical Forum",
                "issue_date": "2023",
                "grade_or_type": "Certificate of Completion",
                "credential_id": "IOT-WS",
                "verification_url": "",
                "icon": "radio",
                "order": 7
            },
        ]
        for c in certifications_data:
            Certification.objects.create(**c)
        self.stdout.write(self.style.SUCCESS("Cleaned and Seeded Certifications"))

        # 12. Journey Milestones (Real timeline)
        JourneyMilestone.objects.all().delete()
        milestones_data = [
            {"year": "2021", "title": "Started Coding", "description": "Began exploring programming logic, algorithmic thinking, and Python fundamentals.", "icon": "terminal", "order": 1},
            {"year": "2022", "title": "Joined B.Tech in CSE", "description": "Commenced Computer Science & Engineering degree at United Institute of Technology, Prayagraj.", "icon": "code", "order": 2},
            {"year": "2023", "title": "Discovered Django & Web Architecture", "description": "Started building dynamic full-stack web applications and relational databases.", "icon": "layers", "order": 3},
            {"year": "2024", "title": "First Hackathons (UHack & GDG)", "description": "Competed in team-driven hackathon sprints building rapid, innovative prototypes.", "icon": "zap", "order": 4},
            {"year": "Sep 2024", "title": "Softpro Summer Internship", "description": "Completed intensive Django Full Stack Developer training and applied software development at Softpro India.", "icon": "briefcase", "order": 5},
            {"year": "2024", "title": "Major Projects Engineered", "description": "Architected Disaster Prediction and Awareness System with machine learning, alongside StudyMate platform.", "icon": "rocket", "order": 6},
            {"year": "2025 – 2026", "title": "Next Chapter", "description": "Advancing full-stack system architecture, scalable web technologies, and high-impact engineering solutions.", "icon": "sparkles", "order": 7},
        ]
        for m in milestones_data:
            JourneyMilestone.objects.create(**m)
        self.stdout.write(self.style.SUCCESS("Cleaned and Seeded Journey Milestones"))

        # 13. Hobbies (Real descriptions, empty ones hidden)
        Hobby.objects.all().delete()
        hobbies_data = [
            {"name": "💻 Coding", "description": "Exploring open-source repositories, building side utilities, and practicing algorithm problems.", "icon": "code", "order": 1},
            {"name": "🎮 Gaming", "description": "Strategy and immersive gaming that hones decision making and focus.", "icon": "gamepad-2", "order": 2},
            {"name": "📚 Reading", "description": "Technology articles, software engineering architectures, and self-improvement books.", "icon": "book-open", "order": 3},
            {"name": "🎵 Music", "description": "Coding playlists and ambient soundtracks that power focus.", "icon": "music", "order": 4},
            {"name": "🏏 Sports", "description": "Cricket, outdoor fitness, and active sportsmanship that foster team spirit.", "icon": "activity", "order": 5},
            {"name": "📸 Photography", "description": "", "icon": "camera", "order": 6},
            {"name": "✈️ Travel", "description": "", "icon": "plane", "order": 7},
            {"name": "🎨 Creativity", "description": "", "icon": "palette", "order": 8},
        ]
        for h in hobbies_data:
            Hobby.objects.create(**h)
        self.stdout.write(self.style.SUCCESS("Cleaned and Seeded Hobbies"))

        # 14. Values
        values_data = [
            {"title": "Learning", "description": "Always eager to absorb new concepts, master frameworks, and adapt to modern paradigms.", "icon": "book-marked", "order": 1},
            {"title": "Consistency", "description": "Showing up every day with disciplined coding habits, thoughtful iterations, and attention to detail.", "icon": "clock", "order": 2},
            {"title": "Creativity", "description": "Finding elegant, intuitive solutions to intricate engineering and user experience challenges.", "icon": "lightbulb", "order": 3},
            {"title": "Problem Solving", "description": "Tackling difficult bottlenecks by isolating root causes and architecting robust remedies.", "icon": "puzzle", "order": 4},
            {"title": "Teamwork", "description": "Believing that great software is built through open discussion, mutual respect, and shared goals.", "icon": "users", "order": 5},
            {"title": "Growth", "description": "Continuously raising personal standards and using constructive feedback to level up.", "icon": "trending-up", "order": 6},
        ]
        for v in values_data:
            Value.objects.update_or_create(title=v["title"], defaults=v)
        self.stdout.write(self.style.SUCCESS("Seeded Values"))

        # 15. Delete Dummy Testimonials (No demo testimonials)
        Testimonial.objects.filter(person_name__icontains="[").delete()
        self.stdout.write(self.style.SUCCESS("Removed dummy testimonials"))

        self.stdout.write(self.style.SUCCESS("All demo data removed and portfolio updated with authentic content!"))
