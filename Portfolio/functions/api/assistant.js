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
        if (['skill', 'technolog', 'stack', 'python', 'django', 'flask', 'database', 'mysql', 'sqlite', 'tools', 'library', 'libraries', 'ai', 'prompt', 'playwright'].some(w => query.includes(w))) {
            return new Response(JSON.stringify({
                reply: `Here are the core technologies Abhinav works with:\n\n• **Programming Languages**: Python\n• **Frameworks & Libraries**: Django, Flask, Bootstrap 5, NumPy, Pandas, Three.js\n• **Databases**: MySQL, SQLite, PostgreSQL\n• **Developer Tools**: Git, GitHub, VS Code, Cloudflare Pages, Vercel, Linux\n• **AI-Assisted Development & Automation**: ChatGPT, Antigravity, Prompt Engineering, Playwright & Chrome DevTools Protocol (CDP)\n\nAbhinav combines strong Python/Django foundations with modern AI-assisted engineering workflows.`
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // 3. Projects
        const words = query.split(/\s+/);
        if (['project', 'built', 'disaster', 'studymate', 'edumanage', 'temple run', 'omnicart', 'cart', 'application'].some(w => query.includes(w)) || words.includes('app') || words.includes('apps') || words.includes('work')) {
            return new Response(JSON.stringify({
                reply: `Abhinav has engineered notable production projects featured in his portfolio:\n\n🚀 **StudyMate – Engineering Notes & Academic Resource Platform** (Django Full-Stack):\n  - Description: Full-stack platform organizing university notes and Quantum series across 4 academic years with drag-and-drop uploads and instant client search.\n  - Tech Stack: Python, Django, JavaScript, Bootstrap 5, SQLite, WhiteNoise, Vercel, Git\n  - Live Demo: https://studymate-tawny.vercel.app\n\n🚀 **EduManage – Multi-School ERP Platform** (Django Multi-Tenant SaaS):\n  - Description: Scalable multi-school SaaS ERP with strict tenant isolation, 5 role portals (Super Admin, Principal, Teachers, Students, Parents), exams, fees, and attendance.\n  - Tech Stack: Python, Django, Django REST Framework, PostgreSQL, Bootstrap 5, Cloudflare Pages\n  - Live Demo: https://edumanage-school-erp.pages.dev\n\n🚀 **OmniCart — Autonomous Quick-Commerce & Price Intelligence Engine** (Automation & NLP):\n  - Description: Autonomous RPA engine using Playwright & CDP to parse multilingual grocery lists, match items via Bayesian ranking, and automate 1-click cart checkout across Zepto & Blinkit with 0% bill discrepancy.\n  - Tech Stack: Node.js, Express.js, Playwright, Chrome DevTools Protocol (CDP), WebSockets, JavaScript, Python\n\n🚀 **3D Temple Run: Relic Odyssey** (3D WebGL & Game Dev):\n  - Description: Next-gen 3D endless runner running at 60 FPS in browser with procedural audio synthesis and 5 dynamic biomes.\n  - Tech Stack: JavaScript (ES6+), Three.js, WebGL, Web Audio API, Cloudflare Pages\n  - Live Demo: https://3d-temple-run.pages.dev\n\n🚀 **Disaster Prediction and Awareness System** (AI/ML & Climate):\n  - Description: Machine learning risk prediction system for floods and cyclones utilizing Random Forest and Gradient Boosting.\n  - Tech Stack: Python, Random Forest, Gradient Boosting, NumPy, Pandas, Scikit-learn\n\nYou can click any project card on the page to view the full interactive Case Study!`
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // 4. Experience & Internship
        if (['experience', 'intern', 'softpro', 'job', 'career', 'training', 'work history'].some(w => query.includes(w))) {
            return new Response(JSON.stringify({
                reply: `Here is Abhinav's professional training and experience:\n\n💼 **Django Full Stack Developer – Summer Training** at **Softpro India Computer Technologies Pvt Ltd**\n  - Period: Sep 2024 – Nov 2024 (Lucknow, UP / Hybrid)\n  - Technologies: Python, Django, HTML, CSS, JavaScript, Bootstrap, Flask, MySQL, SQLite\n  - Highlights: Developed full-stack Django web applications, implemented responsive UI layouts, and enhanced user workflows and performance.`
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // 5. Education & Academic Background
        if (['education', 'college', 'degree', 'btech', 'b.tech', 'cgpa', 'percentage', 'school', 'marks', 'grade', 'united institute'].some(w => query.includes(w))) {
            return new Response(JSON.stringify({
                reply: `Here is Abhinav's verified academic background:\n\n🎓 **Bachelor of Technology (B.Tech) in Computer Science & Engineering**\n  - Institution: United Institute of Technology, Prayagraj (AKTU)\n  - Period: 2022 – 2026 | Score: 74%\n  - Coursework: Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, Software Engineering, Web Technologies\n\n🎓 **Intermediate (Class XII – Science)**\n  - Institution: PN National Public School (CBSE)\n  - Period: 2021 – 2022 | Score: 77%\n\n🎓 **High School (Class X)**\n  - Institution: PN National Public School (CBSE)\n  - Period: 2019 – 2020 | Score: 65%`
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // 6. Certifications & Achievements
        if (['certificat', 'gfg', 'geeksforgeeks', 'puzzle', 'ibm', 'google', 'hack2skill', 'uhack', 'iot', 'achievement', 'award', 'hackathon'].some(w => query.includes(w))) {
            return new Response(JSON.stringify({
                reply: `Here are Abhinav's recognized certifications and achievements:\n\n• **IBM SkillsBuild Certification in Artificial Intelligence** (Grade A+)\n• **Django Web Development – Self Paced** – GeeksforGeeks (CEO Sandeep Jain)\n• **100 Days of Interview Puzzles – Skill Up** – GeeksforGeeks (Dedication & Consistency Award)\n• **Hack2Skill – Google Developers / GDG** – Certificate of Participation\n• **U HACK 3.0 Ideathon – Innovation Technologist** – Institution's Innovation Council & IEEE UCER\n• **Django Full Stack Intern – Summer Training** – Softpro India Computer Technologies\n• **IoT Workshop** – IoT Technical Forum (Certificate of Completion)`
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
        if (['resume', 'cv', 'who are you', 'who is abhinav', 'about', 'bio', 'drive'].some(w => query.includes(w))) {
            return new Response(JSON.stringify({
                reply: `**Abhinav Singh** is a Python & Django Full-Stack Developer | Software Developer | Problem Solver.\n\nHe specializes in building scalable Django backend systems, multi-tenant architectures, and automation pipelines.\n\n📄 **Updated Resume Options**:\n• **Direct PDF Download**: Available in the Resume section on this site\n• **Google Drive Preview**: https://drive.google.com/file/d/1rAC0lv-pYXRut90e3lMX8uBRM2q2GsfN/view?usp=sharing`
            }), {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Fallback
        return new Response(JSON.stringify({
            reply: `I am Abhinav's AI Portfolio Assistant, trained strictly on his verified portfolio and latest resume.\n\nYou can ask me about:\n• **Skills & Tech Stack** (Python, Django, PostgreSQL, Playwright RPA, AI-assisted development...)\n• **Projects** (StudyMate, EduManage, OmniCart, 3D Temple Run, Disaster Prediction...)\n• **Experience** (Softpro India Training Sep–Nov 2024...)\n• **Education** (UIT Prayagraj 74%...)\n• **Certifications** (IBM AI Grade A+, GeeksforGeeks, Google GDG...)\n• **Resume & Contact Links**`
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

