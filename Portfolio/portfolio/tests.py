import json
from django.test import TestCase, Client
from django.urls import reverse
from django.core import mail
from portfolio.models import (
    Profile, Stat, Philosophy, SkillCategory, Skill,
    CurrentlyExploring, Experience, Project, Education,
    Achievement, Certification, JourneyMilestone, Hobby,
    Value, Testimonial, BlogPost, ContactMessage
)

class PortfolioUnitTests(TestCase):
    def setUp(self):
        self.client = Client()
        
        # Setup test profile with erabhinav2701@gmail.com
        self.profile = Profile.objects.create(
            name="ABHINAV SINGH",
            roles="Python Full-Stack Developer | Software Developer | Problem Solver",
            hero_greeting="Hi, I'm Abhinav Singh 👋",
            hero_tagline="Python Full-Stack Developer",
            email="erabhinav2701@gmail.com",
            linkedin_url="https://www.linkedin.com/in/abhinav-singh-303869294/",
            github_username="Abhi2701Singh"
        )
        
        # Setup category & skill
        self.category = SkillCategory.objects.create(name="Programming Languages", order=1)
        self.skill = Skill.objects.create(
            category=self.category,
            name="Python",
            description="Primary programming language",
            level="Proficient"
        )
        
        # Setup projects including 3D Temple Run and School ERP
        self.p1 = Project.objects.create(
            title="Disaster Prediction and Awareness System",
            slug="disaster-prediction-awareness-system",
            category="aiml",
            category_label="AI/ML",
            short_description="ML-based disaster forecasting",
            problem="Predicting floods and cyclones in advance",
            idea="Analyze weather data using ensemble learning",
            solution="Predictive model with warning alerts",
            architecture="Python ML pipeline",
            technologies="Python, Random Forest, Gradient Boosting, NumPy, Pandas",
            features="Disaster probability prediction\nSeverity prediction\nWeather data analysis\nEarly warning alerts",
            data_analyzed="Rainfall\nHumidity\nTemperature\nWind Speed\nPressure",
            is_featured=True,
            order=1
        )

        self.p2 = Project.objects.create(
            title="StudyMate – Notes Sharing Website",
            slug="studymate-notes-sharing-website",
            category="django",
            category_label="Django Full-Stack",
            short_description="Notes platform for engineering students",
            problem="Finding organized academic notes",
            idea="Peer-sharing notes portal",
            solution="Django portal for documents",
            architecture="Django MVC architecture",
            technologies="Django, HTML, CSS, Bootstrap, Database",
            features="Secure authentication\nAdmin-based content management",
            is_featured=True,
            order=2
        )

        self.p3 = Project.objects.create(
            title="3D Temple Run: Relic Odyssey",
            slug="3d-temple-run-relic-odyssey",
            category="game",
            category_label="3D WebGL & Game Dev",
            short_description="3D endless runner game in Three.js",
            problem="Lag-free 3D browser gaming",
            idea="Jungle endless runner with procedural audio",
            solution="Three.js WebGL game engine",
            architecture="Three.js render loop",
            technologies="JavaScript, Three.js, WebGL, Web Audio API",
            features="5 Dynamic Biomes\nProcedural Web Audio Engine",
            live_demo_url="https://3d-temple-run.pages.dev",
            is_featured=True,
            order=3
        )

        self.p4 = Project.objects.create(
            title="EduManage – Multi-School ERP Platform",
            slug="edumanage-multi-school-erp",
            category="django",
            category_label="Django Multi-School ERP",
            short_description="Multi-school operations management ERP",
            problem="Manual school record keeping",
            idea="Centralized multi-school ERP",
            solution="Full-stack Django ERP deployed on Cloudflare",
            architecture="Django MVT architecture",
            technologies="Django, Python, MySQL, Bootstrap",
            features="Student Information System\nDaily Attendance Tracking",
            live_demo_url="https://edumanage-school-erp.pages.dev",
            github_url="https://github.com/Abhi2701singh/school-erp",
            is_featured=True,
            order=4
        )

        # Setup experience
        self.experience = Experience.objects.create(
            company="Softpro India Computer Technologies Pvt Ltd",
            role="Django Full Stack Developer – Summer Training",
            duration="Sep 2024 – Oct 2024",
            responsibilities="Developed Django-based applications\nImproved UI/UX\nImplemented responsive web pages"
        )

        # Setup education
        self.education = Education.objects.create(
            degree="B.Tech in Computer Science & Engineering",
            institution="United Institute of Technology, Prayagraj",
            period="Sep 2022 – June 2026",
            score="CGPA: 7.4"
        )

        # Setup hobbies
        self.hobby_active = Hobby.objects.create(name="💻 Coding", description="Building utilities and solving problems")
        self.hobby_hidden = Hobby.objects.create(name="✈️ Travel", description="")

        # Setup certifications
        self.cert1 = Certification.objects.create(
            title="Django Web Development – Self Paced",
            organization="GeeksforGeeks",
            issue_date="Dec 2024",
            grade_or_type="Course Completion",
            credential_id="GFG-DJANGO-2024",
            verification_url="https://media.geeksforgeeks.org/courses/certificates/5c33e960633f6b520bbaa27a1cd28835.pdf",
            order=1
        )
        self.cert2 = Certification.objects.create(
            title="U HACK 3.0 Ideathon – High Flyer",
            organization="Institution's Innovation Council & Technovators",
            issue_date="Aug 2024 – Sep 2024",
            credential_id="UHK03159",
            order=2
        )

    def test_index_page_renders_ok(self):
        """Index page should return 200 OK, render 4 projects, and NOT include Journey section."""
        response = self.client.get(reverse("portfolio:index"))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "ABHINAV SINGH")
        self.assertContains(response, "erabhinav2701@gmail.com")
        self.assertNotContains(response, "6394029362")
        self.assertContains(response, "https://www.linkedin.com/in/abhinav-singh-303869294/")
        self.assertContains(response, "Disaster Prediction and Awareness System")
        self.assertContains(response, "StudyMate – Notes Sharing Website")
        self.assertContains(response, "3D Temple Run: Relic Odyssey")
        self.assertContains(response, "EduManage – Multi-School ERP Platform")
        self.assertContains(response, "Softpro India")
        self.assertContains(response, "United Institute of Technology")
        
        # Verify certifications rendering
        self.assertContains(response, "Django Web Development – Self Paced")
        self.assertContains(response, "GeeksforGeeks")
        self.assertContains(response, "U HACK 3.0 Ideathon")
        self.assertContains(response, "UHK03159")
        
        # Verify Journey section is removed
        self.assertNotContains(response, 'id="journey"')
        self.assertNotContains(response, 'My Coding Journey')

        # Verify empty hobby is hidden while filled hobby is rendered
        self.assertContains(response, "💻 Coding")
        self.assertNotContains(response, "✈️ Travel")

    def test_contact_form_submission_and_whatsapp_forwarding(self):
        """Valid contact form submission should create DB record and return pre-filled WhatsApp redirect URL."""
        payload = {
            "name": "Jane Recruiter",
            "email": "jane@techcorp.com",
            "subject": "Full-Stack Opportunity",
            "message": "We would love to interview you for our Python Full-Stack Developer position!"
        }
        response = self.client.post(
            reverse("portfolio:contact_api"),
            data=payload
        )
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(data["status"], "success")
        self.assertIn("Opening WhatsApp", data["message"])
        self.assertNotIn("6394029362", data["message"])
        self.assertIn("whatsapp_url", data)
        self.assertIn("916394029362", data["whatsapp_url"])
        self.assertIn("Jane%20Recruiter", data["whatsapp_url"])

        # Verify database record
        msg = ContactMessage.objects.filter(email="jane@techcorp.com").first()
        self.assertIsNotNone(msg)
        self.assertEqual(msg.name, "Jane Recruiter")
        self.assertEqual(msg.subject, "Full-Stack Opportunity")

    def test_contact_form_validation(self):
        """Invalid form submission missing required fields should return 400 error."""
        response = self.client.post(
            reverse("portfolio:contact_api"),
            data={"name": "", "email": "invalid", "message": ""}
        )
        self.assertEqual(response.status_code, 400)
        data = response.json()
        self.assertEqual(data["status"], "error")

    def test_ai_assistant_skills_query(self):
        """AI Assistant should answer questions about skills accurately."""
        response = self.client.post(
            reverse("portfolio:assistant_api"),
            data=json.dumps({"question": "What technologies does Abhinav know?"}),
            content_type="application/json"
        )
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn("Python", data["reply"])

    def test_ai_assistant_projects_query(self):
        """AI Assistant should include all 4 projects in query answers."""
        response = self.client.post(
            reverse("portfolio:assistant_api"),
            data=json.dumps({"question": "Tell me about his projects"}),
            content_type="application/json"
        )
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn("Disaster Prediction and Awareness System", data["reply"])
        self.assertIn("3D Temple Run", data["reply"])
        self.assertIn("School ERP", data["reply"])

    def test_ai_assistant_contact_query(self):
        """AI Assistant should return erabhinav2701@gmail.com and LinkedIn profile for contact queries."""
        response = self.client.post(
            reverse("portfolio:assistant_api"),
            data=json.dumps({"question": "How can I contact Abhinav?"}),
            content_type="application/json"
        )
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn("erabhinav2701@gmail.com", data["reply"])
        self.assertNotIn("6394029362", data["reply"])
        self.assertIn("WhatsApp", data["reply"])
        self.assertIn("https://www.linkedin.com/in/abhinav-singh-303869294/", data["reply"])

    def test_ai_assistant_certifications_query(self):
        """AI Assistant should list certifications including GeeksforGeeks and U HACK 3.0."""
        response = self.client.post(
            reverse("portfolio:assistant_api"),
            data=json.dumps({"question": "What certificates do you have?"}),
            content_type="application/json"
        )
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn("Django Web Development – Self Paced", data["reply"])
        self.assertIn("GeeksforGeeks", data["reply"])

    def test_github_activity_endpoint(self):
        """GitHub activity endpoint should return JSON response with username."""
        response = self.client.get(reverse("portfolio:github_api"))
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn("username", data)
        self.assertEqual(data["username"], "Abhi2701Singh")
