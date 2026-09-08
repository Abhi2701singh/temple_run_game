# Abhinav Singh - Premium Developer Portfolio (Django)

A modern, highly interactive personal portfolio website for **Abhinav Singh** (Python Full-Stack Developer | Software Developer | Problem Solver).

Built with **Django** on the backend, **Tailwind CSS**, and modern vanilla JavaScript on the frontend. Every section of the website is dynamically powered by the database and completely editable via the **Django Admin**.

---

## 🌟 Key Features

- **Full Django Admin Control**: Every piece of information (hero tagline, stats, philosophy, skills, projects, case studies, experience, education, certifications, journey, hobbies, testimonials, and blog posts) is editable through `/admin/`.
- **Pre-seeded Accurate Data**: Populated with Abhinav's real information (Disaster Prediction System, StudyMate, Softpro India Summer Training, United Institute of Technology B.Tech CSE, certifications, etc.) alongside elegant editable placeholders for future details.
- **Dark Mode by Default with Light Mode Toggle**: Smooth theme transition with `localStorage` persistence.
- **Interactive 3D Workspace Card**: Glassmorphic Python developer code card with floating tech badges and live snippet preview.
- **Dynamic Project Filtering**: Filter projects by categories (`All`, `Web Development`, `Django`, `Python`, `AI/ML`, `Other`).
- **Comprehensive Case Study Modal**: Click any project to open an in-depth case study detailing:
  - Problem
  - Concept & Idea
  - Solution
  - Architecture & System Design
  - Technology Stack
  - Implementation Highlights
  - Key Challenges Overcome
  - Results & Impact
  - What I Learned
  - Live Demo & GitHub Links
- **AI Portfolio Assistant ("Ask About Abhinav 🤖")**:
  - Interactive chat window grounded strictly in the portfolio database.
  - Answers questions about skills, projects, training, education, and contact channels.
- **Interactive Developer Terminal (Easter Egg)**:
  - Accessible via the terminal button in the navbar or by typing `~` (tilde/backtick).
  - Emulates a Unix CLI with commands: `whoami`, `skills`, `projects`, `experience`, `education`, `certifications`, `contact`, `theme`, `clear`, `cat resume`, `help`.
- **Dynamic GitHub Activity Integration**:
  - Automatically fetches real public repositories and statistics for GitHub username `Abhi2701Singh` via `/api/github/` with caching and fallback.
- **AJAX Contact Form**:
  - Inbound messages are saved directly into the database (`ContactMessage` model) with instant validation, loading state, and toast feedback.
- **Micro-Interactions**:
  - Subtle interactive particle network (HTML5 Canvas)
  - Custom desktop cursor with hover expansion
  - Smooth scroll spy & sticky blur navigation
  - Scroll progress indicator bar & back-to-top button
  - Respects `prefers-reduced-motion`

---

## 🚀 Quick Start

### 1. Automated Quickstart (Recommended)
Run the automated launcher script:
```bash
./run.sh
```

### 2. Manual Setup
If you prefer running commands manually:

```bash
# 1. Activate virtual environment
source venv/bin/activate

# 2. Install dependencies
pip install -r requirements.txt

# 3. Apply migrations
python manage.py migrate

# 4. Seed initial portfolio data (and create default admin)
python manage.py seed_portfolio

# 5. Start the development server
python manage.py runserver
```

Open your browser at:
- **Portfolio Website**: [http://127.0.0.1:8000/](http://127.0.0.1:8000/)
- **Django Admin Portal**: [http://127.0.0.1:8000/admin/](http://127.0.0.1:8000/admin/)

---

## 🔑 Default Admin Credentials

| Parameter | Value |
| :--- | :--- |
| **URL** | `http://127.0.0.1:8000/admin/` |
| **Username** | `admin` |
| **Password** | `admin123` |

*(You can change the password at any time via the Django Admin or with `python manage.py changepassword admin`)*

---

## 📁 Project Structure

```
Portfolio/
├── manage.py
├── requirements.txt
├── run.sh
├── .env
├── portfolio_core/
│   ├── settings.py         # Django settings, static & media configurations
│   ├── urls.py             # Root URL routing
│   └── wsgi.py
├── portfolio/
│   ├── models.py           # Comprehensive database schema (16 models)
│   ├── admin.py            # Custom Django Admin interfaces & inlines
│   ├── views.py            # Portfolio views, AI Assistant API, Contact API
│   ├── urls.py             # Portfolio endpoints
│   ├── context_processors.py
│   ├── tests.py            # Unit test suite (8 tests)
│   └── management/
│       └── commands/
│           └── seed_portfolio.py  # Seed command for initial content
├── static/
│   ├── css/
│   │   └── styles.css      # Dark/Light theme, glassmorphism, animations
│   └── js/
│       └── main.js         # Canvas particles, AI chat, terminal, modals, filtering
└── templates/
    ├── base.html           # HTML5 shell, navbar, AI assistant, terminal, modal
    └── portfolio/
        └── index.html      # Complete 20-section interactive portfolio
```

---

## 🧪 Running Automated Tests

Run the Django unit test suite:
```bash
source venv/bin/activate
python manage.py test portfolio
```

All 8 test cases verify:
1. Index view renders 200 OK with all sections populated
2. Empty hobbies remain hidden while active hobbies render
3. Valid contact form submissions are persisted to `ContactMessage`
4. Invalid contact submissions trigger clean validation responses
5. AI Assistant answers queries on skills, projects, experience, and education
6. GitHub integration endpoint returns clean JSON
