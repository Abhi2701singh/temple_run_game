/**
 * Cloudflare Pages Function: POST /api/assistant
 * Intelligent AI Portfolio Assistant running on Cloudflare Edge.
 */
export async function onRequestPost(context) {
    const { request } = context;

    try {
        let query = '';
        const contentType = request.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
            const body = await request.json();
            query = (body.question || '').trim().toLowerCase();
        } else {
            const formData = await request.formData();
            query = (formData.get('question') || '').trim().toLowerCase();
        }

        if (!query) {
            return new Response(JSON.stringify({
                reply: "Please ask a question about Abhinav's skills, projects, experience, or education!"
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // 1. Contact & Socials
        if (['contact', 'email', 'whatsapp', 'phone', 'number', 'reach', 'hire', 'github', 'linkedin', 'location', 'message'].some(w => query.includes(w))) {
            return new Response(JSON.stringify({
                reply: `You can connect with Abhinav directly through:\n\n• **WhatsApp**: Available via the contact form on this page (submitting directly forwards your message)\n• **Email**: erabhinav2701@gmail.com\n• **LinkedIn**: https://www.linkedin.com/in/abhinav-singh-303869294/\n• **GitHub**: https://github.com/Abhi2701Singh\n• **Location**: Prayagraj, Uttar Pradesh, India\n• **Availability**: Available for Full-Stack & Software Engineering Roles\n\nFeel free to submit the contact form to message directly on WhatsApp!`
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // 2. Technologies & Skills
        if (['skill', 'technolog', 'stack', 'python', 'django', 'flask', 'database', 'mysql', 'sqlite', 'tools', 'library', 'libraries'].some(w => query.includes(w))) {
            return new Response(JSON.stringify({
                reply: `Here are the core technologies Abhinav works with:\n\n• **Programming Languages**: Python\n• **Frameworks & Libraries**: Django, Flask, Bootstrap, Tailwind CSS, NumPy, Pandas, Scikit-learn, Three.js\n• **Databases**: MySQL, SQLite\n• **Developer Tools**: Git, GitHub, VS Code, Cloudflare Pages, Linux\n\nAbhinav is also actively exploring modern distributed tools and containerization.`
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // 3. Projects
        const words = query.split(/\s+/);
        if (['project', 'built', 'disaster', 'studymate', 'edumanage', 'temple run', 'application'].some(w => query.includes(w)) || words.includes('app') || words.includes('apps') || words.includes('work')) {
            return new Response(JSON.stringify({
                reply: `Abhinav has engineered notable projects featured in his portfolio:\n\n🚀 **Disaster Prediction and Awareness System** (AI/ML & Climate):\n  - Description: Machine-learning based system for predicting flood and cyclone risks using historical and real-time weather data.\n  - Tech Stack: Python, Random Forest, Gradient Boosting, NumPy, Pandas, Scikit-learn\n  - Key Features: Disaster probability prediction, Severity prediction, Weather data analysis\n\n🚀 **EduManage – Multi-School ERP Platform** (Django Multi-School ERP):\n  - Description: Multi-school operations management ERP deployed on Cloudflare Pages with attendance, exams, fees, and multi-tenant portals.\n  - Tech Stack: Django, Python, MySQL, Bootstrap 5, Cloudflare Pages\n  - Live Demo: https://edumanage-school-erp.pages.dev\n\n🚀 **3D Temple Run: Relic Odyssey** (3D WebGL & Game Dev):\n  - Description: Ancient jungle endless runner game built with Three.js (WebGL) and procedural Web Audio API.\n  - Tech Stack: JavaScript (ES6+), Three.js, WebGL, Web Audio API, Cloudflare Pages\n  - Live Demo: https://3d-temple-run.pages.dev\n\n🚀 **StudyMate – Notes Sharing Website** (Django Full-Stack):\n  - Description: Academic document portal for engineering students with secure authentication and admin content management.\n  - Tech Stack: Django, HTML, CSS, Bootstrap, SQLite/MySQL\n\nYou can click any project card on the page to view a comprehensive Case Study!`
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // 4. Experience & Internship
        if (['experience', 'intern', 'softpro', 'job', 'career', 'training', 'work history'].some(w => query.includes(w))) {
            return new Response(JSON.stringify({
                reply: `Here is Abhinav's professional training and experience:\n\n💼 **Django Full Stack Developer – Summer Training** at **Softpro India Computer Technologies Pvt Ltd**\n  - Period: Sep 2024 – Oct 2024 (Lucknow, UP)\n  - Technologies: Python, Django, HTML, CSS, JavaScript, Bootstrap\n  - Highlights: Developed Django-based web apps; implemented responsive layouts; improved UI/UX design.`
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // 5. Education & Academic Background
        if (['education', 'college', 'degree', 'btech', 'b.tech', 'cgpa', 'school', 'marks', 'grade', 'united institute'].some(w => query.includes(w))) {
            return new Response(JSON.stringify({
                reply: `Here is Abhinav's academic journey:\n\n🎓 **B.Tech in Computer Science & Engineering**\n  - Institution: United Institute of Technology, Prayagraj\n  - Period: Sep 2022 – June 2026 | Score: CGPA: 7.4\n  - Coursework: Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks\n\n🎓 **Intermediate (Class XII – Science)**\n  - Institution: PN National Public School (CBSE)\n  - Score: 77%\n\n🎓 **High School (Class X)**\n  - Institution: PN National Public School (CBSE)\n  - Score: 66%`
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // 6. Certifications & Achievements
        if (['certificat', 'gfg', 'geeksforgeeks', 'puzzle', 'ibm', 'google', 'hack2skill', 'uhack', 'iot', 'achievement', 'award', 'hackathon'].some(w => query.includes(w))) {
            return new Response(JSON.stringify({
                reply: `Here are Abhinav's recognized certifications and achievements:\n\n• **Django Web Development – Self Paced** – GeeksforGeeks (Course Completion, CEO Sandeep Jain)\n• **100 Days of Interview Puzzles – Skill Up** – GeeksforGeeks (Dedication & Consistency Award)\n• **U HACK 3.0 Ideathon – High Flyer** – Institution's Innovation Council & Technovators (United College of Engg / IEEE UCER, ID: UHK03159)\n• **Artificial Intelligence** – IBM SkillsBuild (Grade A+)\n• **Certificate of Participation** – Hack2Skill – Google Developers / GDG\n• **Django Full Stack Developer – Summer Training** – Softpro India Computer Technologies Pvt Ltd\n• **IoT Workshop** – IoT Technical Forum (Certificate of Completion)`
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // 7. Philosophy
        if (['philosophy', 'think', 'mindset', 'approach', 'problem solver', 'builder'].some(w => query.includes(w))) {
            return new Response(JSON.stringify({
                reply: `Abhinav's engineering philosophy centers on 4 core pillars:\n\n• **Problem Solver**: Dissecting complex technical hurdles into clean, maintainable logic.\n• **System Architect**: Designing resilient databases and efficient backend pipelines.\n• **Continuous Learner**: Eagerly embracing new frameworks, algorithms, and cloud tools.\n• **Impact Driven**: Building software that delivers authentic utility to real humans.`
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // 8. Resume / Bio
        if (['resume', 'cv', 'who are you', 'who is abhinav', 'about', 'bio'].some(w => query.includes(w))) {
            return new Response(JSON.stringify({
                reply: `**Abhinav Singh** is a Python Full-Stack Developer | Software Developer | Problem Solver.\n\nHe specializes in building scalable Django backend systems, clean database schemas, and interactive web interfaces. You can view or download his resume directly in the Resume section!`
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Fallback
        return new Response(JSON.stringify({
            reply: `I am Abhinav's AI Portfolio Assistant, trained strictly on his verified portfolio information.\n\nYou can ask me about:\n• **Skills & Tech Stack** (Python, Django, MySQL, Three.js...)\n• **Projects** (Disaster Prediction System, EduManage, 3D Temple Run, StudyMate...)\n• **Experience** (Softpro India Training...)\n• **Education & CGPA** (United Institute of Technology...)\n• **Certifications** (GeeksforGeeks Django, IBM SkillsBuild, Google GDG...)\n• **Contact details & availability**`
        }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' }
        });

    } catch (err) {
        return new Response(JSON.stringify({
            reply: "I encountered an issue processing your query. Please try asking again!"
        }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}

export async function onRequestOptions() {
    return new Response(null, {
        status: 204,
        headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type, X-Requested-With',
        }
    });
}

