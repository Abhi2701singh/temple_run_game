import json
import urllib.parse
import requests
from django.shortcuts import render, get_object_or_404
from django.http import JsonResponse
from django.views.decorators.http import require_POST, require_GET
from django.views.decorators.csrf import csrf_exempt
from django.core.cache import cache
from django.core.mail import send_mail
from django.conf import settings
from .models import (
    Profile, Stat, Philosophy, SkillCategory, Skill,
    CurrentlyExploring, Experience, Project, Education,
    Achievement, Certification, JourneyMilestone, Hobby,
    Value, Testimonial, BlogPost, ContactMessage
)

def index_view(request):
    """Render the single-page portfolio with all dynamic database context."""
    profile = Profile.objects.filter(is_active=True).first() or Profile.objects.first()
    stats = Stat.objects.all()
    philosophies = Philosophy.objects.all()
    skill_categories = SkillCategory.objects.prefetch_related("skills").all()
    currently_exploring = CurrentlyExploring.objects.all()
    experiences = Experience.objects.all()
    projects = Project.objects.filter(is_featured=True)
    all_projects = Project.objects.all()
    education_list = Education.objects.all()
    achievements = Achievement.objects.all()
    certifications = Certification.objects.all()
    
    # Only show hobbies that have a non-empty description
    hobbies = [h for h in Hobby.objects.all() if h.description and h.description.strip()]
    
    values = Value.objects.all()
    testimonials = Testimonial.objects.filter(is_active=True)
    blog_posts = BlogPost.objects.filter(is_published=True)

    # Categories for filter bar
    categories = [
        {"key": "all", "label": "All"},
        {"key": "web", "label": "Web Development"},
        {"key": "django", "label": "Django"},
        {"key": "python", "label": "Python"},
        {"key": "aiml", "label": "AI/ML"},
        {"key": "game", "label": "3D & Game"},
        {"key": "other", "label": "Other"},
    ]

    context = {
        "profile": profile,
        "stats": stats,
        "philosophies": philosophies,
        "skill_categories": skill_categories,
        "currently_exploring": currently_exploring,
        "experiences": experiences,
        "projects": projects,
        "all_projects": all_projects,
        "education_list": education_list,
        "achievements": achievements,
        "certifications": certifications,
        "hobbies": hobbies,
        "values": values,
        "testimonials": testimonials,
        "blog_posts": blog_posts,
        "categories": categories,
    }
    return render(request, "portfolio/index.html", context)


@csrf_exempt
@require_POST
def contact_submit_api(request):
    """Process incoming contact inquiries via AJAX and send direct email notification."""
    try:
        if request.content_type == "application/json":
            data = json.loads(request.body.decode("utf-8"))
        else:
            data = request.POST

        name = data.get("name", "").strip()
        email = data.get("email", "").strip()
        subject = data.get("subject", "").strip()
        message = data.get("message", "").strip()

        if not name or not email or not message:
            return JsonResponse({
                "status": "error",
                "message": "Please fill in all required fields (Name, Email, Message)."
            }, status=400)

        # Basic email format check
        if "@" not in email or "." not in email:
            return JsonResponse({
                "status": "error",
                "message": "Please provide a valid email address."
            }, status=400)

        msg = ContactMessage.objects.create(
            name=name,
            email=email,
            subject=subject or "Portfolio Contact Submission",
            message=message
        )

        # Construct direct WhatsApp message URL for Abhinav (+91 6394029362)
        whatsapp_number = getattr(settings, 'CONTACT_WHATSAPP_NUMBER', '916394029362')
        whatsapp_lines = [
            "👋 Hello Abhinav, I contacted you from your portfolio website:",
            f"👤 Name: {name}",
            f"📧 Email: {email}",
        ]
        if subject:
            whatsapp_lines.append(f"📌 Subject: {subject}")
        whatsapp_lines.append(f"\n💬 Message:\n{message}")
        whatsapp_text = "\n".join(whatsapp_lines)
        whatsapp_url = f"https://api.whatsapp.com/send?phone={whatsapp_number}&text={urllib.parse.quote(whatsapp_text)}"

        # Attempt background email notification
        recipient = getattr(settings, 'CONTACT_RECIPIENT_EMAIL', 'erabhinav2701@gmail.com')
        from_email = getattr(settings, 'DEFAULT_FROM_EMAIL', 'erabhinav2701@gmail.com')
        mail_subject = f"[Portfolio Inquiry] {subject or 'New message from ' + name}"
        mail_body = (
            f"You received a new message from your portfolio contact form:\n\n"
            f"--------------------------------------------------\n"
            f"Sender Name:    {name}\n"
            f"Sender Email:   {email}\n"
            f"Subject:        {subject or 'Portfolio Contact Submission'}\n"
            f"Date / Time:    {msg.created_at.strftime('%Y-%m-%d %H:%M:%S UTC')}\n"
            f"--------------------------------------------------\n\n"
            f"Message Content:\n"
            f"{message}\n\n"
            f"--------------------------------------------------\n"
            f"View in Admin: http://127.0.0.1:8000/admin/portfolio/contactmessage/{msg.id}/change/\n"
        )

        try:
            send_mail(
                subject=mail_subject,
                message=mail_body,
                from_email=from_email,
                recipient_list=[recipient],
                fail_silently=True,
            )
        except Exception:
            pass

        return JsonResponse({
            "status": "success",
            "message": f"Thank you, {name}! Opening WhatsApp to deliver your message directly...",
            "whatsapp_url": whatsapp_url
        })

    except Exception as e:
        return JsonResponse({
            "status": "error",
            "message": "An unexpected error occurred while sending your message. Please try again or reach out directly to erabhinav2701@gmail.com."
        }, status=500)


@csrf_exempt
@require_POST
def ai_assistant_api(request):
    """
    Intelligent AI portfolio assistant endpoint.
    Answers user questions strictly using stored portfolio data.
    """
    try:
        data = json.loads(request.body.decode("utf-8")) if request.body else {}
        query = data.get("question", "").strip().lower()
        if not query:
            return JsonResponse({"reply": "Please ask a question about Abhinav's skills, projects, experience, or education!"})

        # Load fresh database context
        profile = Profile.objects.filter(is_active=True).first() or Profile.objects.first()
        skills = Skill.objects.select_related("category").all()
        projects = Project.objects.all()
        experiences = Experience.objects.all()
        education = Education.objects.all()
        certs = Certification.objects.all()
        philosophies = Philosophy.objects.all()

        # Query matching engine grounded on portfolio records
        # 1. Contact & Socials (prioritized so words like whatsapp don't match app)
        if any(w in query for w in ["contact", "email", "whatsapp", "phone", "number", "reach", "hire", "github", "linkedin", "location", "message"]):
            return JsonResponse({
                "reply": (
                    f"You can connect with Abhinav directly through:\n\n"
                    f"• **WhatsApp**: Available via the contact form on this page (submitting directly forwards your message)\n"
                    f"• **Email**: {profile.email}\n"
                    f"• **LinkedIn**: {profile.linkedin_url}\n"
                    f"• **GitHub**: {profile.github_url}\n"
                    f"• **Location**: {profile.location}\n"
                    f"• **Availability**: {profile.availability}\n\n"
                    f"Feel free to submit the contact form to message directly on WhatsApp!"
                )
            })

        # 2. Technologies & Skills
        if any(w in query for w in ["skill", "technolog", "stack", "python", "django", "flask", "database", "mysql", "sqlite", "tools", "library", "libraries"]):
            tech_groups = {}
            for s in skills:
                cat = s.category.name
                if cat not in tech_groups:
                    tech_groups[cat] = []
                tech_groups[cat].append(f"{s.name} ({s.description})")
            
            reply_lines = ["Here are the core technologies Abhinav works with:"]
            for cat, items in tech_groups.items():
                reply_lines.append(f"• **{cat}**: {', '.join(items)}")
            reply_lines.append("\nAbhinav is also actively exploring modern distributed tools and containerization.")
            return JsonResponse({"reply": "\n".join(reply_lines)})

        # 3. Projects
        if any(w in query for w in ["project", "built", "disaster", "studymate", "edumanage", "temple run", "application"]) or any(w in query.split() for w in ["app", "apps", "work"]):
            reply_lines = ["Abhinav has engineered notable projects featured in his portfolio:"]
            for p in projects:
                reply_lines.append(f"\n🚀 **{p.title}** ({p.category_label}):")
                reply_lines.append(f"  - **Description**: {p.short_description}")
                reply_lines.append(f"  - **Tech Stack**: {p.technologies}")
                features = p.get_features_list()
                if features:
                    reply_lines.append(f"  - **Key Features**: {', '.join(features[:3])}")
            reply_lines.append("\nYou can click any project card on the page to view a comprehensive Case Study!")
            return JsonResponse({"reply": "\n".join(reply_lines)})

        # 4. Experience & Internship
        if any(w in query for w in ["experience", "intern", "softpro", "job", "career", "training", "work history"]):
            reply_lines = ["Here is Abhinav's professional training and experience:"]
            for exp in experiences:
                reply_lines.append(f"\n💼 **{exp.role}** at **{exp.company}**")
                reply_lines.append(f"  - **Period**: {exp.duration} ({exp.location})")
                reply_lines.append(f"  - **Technologies**: {exp.technologies}")
                resp = exp.get_responsibilities_list()
                if resp:
                    reply_lines.append(f"  - **Highlights**: {'; '.join(resp)}")
            return JsonResponse({"reply": "\n".join(reply_lines)})

        # 5. Education & Academic Background
        if any(w in query for w in ["education", "college", "degree", "btech", "b.tech", "cgpa", "school", "marks", "grade", "united institute"]):
            reply_lines = ["Here is Abhinav's academic journey:"]
            for edu in education:
                reply_lines.append(f"\n🎓 **{edu.degree}**")
                reply_lines.append(f"  - **Institution**: {edu.institution}")
                reply_lines.append(f"  - **Period**: {edu.period} | **Score**: {edu.score}")
                if edu.relevant_coursework:
                    reply_lines.append(f"  - **Coursework**: {edu.relevant_coursework}")
            return JsonResponse({"reply": "\n".join(reply_lines)})

        # 6. Certifications & Achievements
        if any(w in query for w in ["certificat", "gfg", "geeksforgeeks", "puzzle", "ibm", "google", "hack2skill", "uhack", "iot", "achievement", "award", "hackathon"]):
            reply_lines = ["Here are Abhinav's recognized certifications and achievements:"]
            for c in certs:
                reply_lines.append(f"• **{c.title}** – {c.organization} ({c.grade_or_type or c.issue_date})")
            return JsonResponse({"reply": "\n".join(reply_lines)})

        # 7. Philosophy / How he thinks
        if any(w in query for w in ["philosophy", "think", "mindset", "approach", "problem solver", "builder"]):
            reply_lines = ["Abhinav's engineering philosophy centers on 4 core pillars:"]
            for p in philosophies:
                reply_lines.append(f"• **{p.title}**: {p.description}")
            return JsonResponse({"reply": "\n".join(reply_lines)})

        # 8. Resume / Bio
        if any(w in query for w in ["resume", "cv", "who are you", "who is abhinav", "about", "bio"]):
            return JsonResponse({
                "reply": (
                    f"**Abhinav Singh** is a {profile.roles}.\n\n"
                    f"He specializes in building scalable Django backend systems, clean database schemas, "
                    f"and interactive web interfaces.\n\n"
                    f"📄 **Resume Options**:\n"
                    f"• Direct PDF Download: Available in the Resume section\n"
                    f"• Google Drive Preview: {profile.resume_view_link or 'https://drive.google.com/file/d/1rAC0lv-pYXRut90e3lMX8uBRM2q2GsfN/view?usp=sharing'}"
                )
            })

        # Fallback strictly restricted to portfolio content
        return JsonResponse({
            "reply": (
                "I am Abhinav's AI Portfolio Assistant, trained strictly on his verified portfolio information.\n\n"
                "You can ask me about:\n"
                "• **Skills & Tech Stack** (Python, Django, MySQL, ML libraries...)\n"
                "• **Projects** (Disaster Prediction System, StudyMate...)\n"
                "• **Experience** (Softpro India Training...)\n"
                "• **Education & CGPA** (United Institute of Technology...)\n"
                "• **Certifications** (GeeksforGeeks Django, IBM SkillsBuild, Google GDG...)\n"
                "• **Contact details & availability**"
            )
        })

    except Exception as e:
        return JsonResponse({"reply": "I encountered an issue processing your query. Please try asking again!"}, status=500)


@require_GET
def github_activity_api(request):
    """
    Fetches real public GitHub profile data for Abhi2701Singh.
    Caches response for 1 hour to handle GitHub rate limits cleanly.
    """
    username = "Abhi2701Singh"
    cache_key = f"github_stats_{username}"
    cached_data = cache.get(cache_key)

    if cached_data:
        return JsonResponse(cached_data)

    try:
        headers = {"User-Agent": "Django-Portfolio-AbhinavSingh"}
        user_resp = requests.get(f"https://api.github.com/users/{username}", headers=headers, timeout=4)
        repos_resp = requests.get(f"https://api.github.com/users/{username}/repos?sort=updated&per_page=6", headers=headers, timeout=4)

        if user_resp.status_code == 200:
            user_data = user_resp.json()
            repos_data = repos_resp.json() if repos_resp.status_code == 200 else []

            clean_repos = []
            for r in repos_data:
                clean_repos.append({
                    "name": r.get("name"),
                    "description": r.get("description") or "No description provided.",
                    "html_url": r.get("html_url"),
                    "language": r.get("language") or "Python",
                    "stargazers_count": r.get("stargazers_count", 0),
                    "forks_count": r.get("forks_count", 0),
                    "updated_at": r.get("updated_at", "")[:10]
                })

            result = {
                "status": "success",
                "username": username,
                "avatar_url": user_data.get("avatar_url"),
                "html_url": user_data.get("html_url"),
                "public_repos": user_data.get("public_repos", 0),
                "followers": user_data.get("followers", 0),
                "following": user_data.get("following", 0),
                "bio": user_data.get("bio") or "Python Full-Stack Developer",
                "repos": clean_repos
            }
            cache.set(cache_key, result, timeout=3600)
            return JsonResponse(result)

    except Exception:
        pass

    # Graceful fallback without fabricating statistics
    fallback_data = {
        "status": "fallback",
        "username": username,
        "avatar_url": "https://github.com/identicons/Abhi2701Singh.png",
        "html_url": f"https://github.com/{username}",
        "public_repos": "Public Repositories Available",
        "followers": "Followers on GitHub",
        "following": "Active on GitHub",
        "bio": "Python Full-Stack Developer & Problem Solver",
        "repos": [
            {
                "name": "temple_run_game",
                "description": "Python / Pygame interactive project",
                "html_url": f"https://github.com/{username}",
                "language": "Python",
                "stargazers_count": 0,
                "forks_count": 0,
                "updated_at": "Active"
            }
        ]
    }
    return JsonResponse(fallback_data)
