/**
 * Abhinav Singh - Portfolio Interactive JavaScript
 * Premium developer aesthetic with rich micro-interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // ==========================================
    // 1. Theme Management (Dark Default + Light)
    // ==========================================
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const htmlEl = document.documentElement;

    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    if (savedTheme === 'light') {
        htmlEl.classList.remove('dark');
        htmlEl.classList.add('light');
    } else {
        htmlEl.classList.add('dark');
        htmlEl.classList.remove('light');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const isDark = htmlEl.classList.contains('dark');
            if (isDark) {
                htmlEl.classList.remove('dark');
                htmlEl.classList.add('light');
                localStorage.setItem('portfolio-theme', 'light');
            } else {
                htmlEl.classList.remove('light');
                htmlEl.classList.add('dark');
                localStorage.setItem('portfolio-theme', 'dark');
            }
            if (window.lucide) window.lucide.createIcons();
        });
    }

    // ==========================================
    // 2. Scroll Progress & Sticky Blur Navbar
    // ==========================================
    const progressBar = document.getElementById('scroll-progress-bar');
    const navbar = document.getElementById('main-navbar');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        if (progressBar) {
            progressBar.style.width = `${scrollPercent}%`;
        }

        if (navbar) {
            if (scrollTop > 30) {
                navbar.classList.add('scrolled-nav');
                navbar.classList.remove('py-4');
                navbar.classList.add('py-2.5');
            } else {
                navbar.classList.remove('scrolled-nav');
                navbar.classList.remove('py-2.5');
                navbar.classList.add('py-4');
            }
        }

        if (backToTopBtn) {
            if (scrollTop > 400) {
                backToTopBtn.classList.remove('opacity-0', 'pointer-events-none');
                backToTopBtn.classList.add('opacity-100', 'pointer-events-auto');
            } else {
                backToTopBtn.classList.add('opacity-0', 'pointer-events-none');
                backToTopBtn.classList.remove('opacity-100', 'pointer-events-auto');
            }
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==========================================
    // 3. Mobile Navigation Drawer
    // ==========================================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const hamburgerIcon = document.getElementById('hamburger-icon');
    const closeIcon = document.getElementById('close-icon');

    if (mobileMenuBtn && mobileDrawer) {
        mobileMenuBtn.addEventListener('click', () => {
            const isHidden = mobileDrawer.classList.contains('hidden');
            if (isHidden) {
                mobileDrawer.classList.remove('hidden');
                if (hamburgerIcon) hamburgerIcon.classList.add('hidden');
                if (closeIcon) closeIcon.classList.remove('hidden');
            } else {
                mobileDrawer.classList.add('hidden');
                if (hamburgerIcon) hamburgerIcon.classList.remove('hidden');
                if (closeIcon) closeIcon.classList.add('hidden');
            }
        });

        // Close on nav link click
        document.querySelectorAll('.mobile-nav-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileDrawer.classList.add('hidden');
                if (hamburgerIcon) hamburgerIcon.classList.remove('hidden');
                if (closeIcon) closeIcon.classList.add('hidden');
            });
        });
    }

    // ==========================================
    // 4. Custom Desktop Mouse Cursor Follower
    // ==========================================
    const cursorDot = document.getElementById('cursor-dot');
    const cursorRing = document.getElementById('cursor-ring');

    if (cursorDot && cursorRing && window.matchMedia('(pointer: fine)').matches) {
        let mouseX = 0, mouseY = 0;
        let ringX = 0, ringY = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.opacity = '1';
            cursorRing.style.opacity = '1';
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        });

        const updateRing = () => {
            ringX += (mouseX - ringX) * 0.2;
            ringY += (mouseY - ringY) * 0.2;
            cursorRing.style.left = `${ringX}px`;
            cursorRing.style.top = `${ringY}px`;
            requestAnimationFrame(updateRing);
        };
        requestAnimationFrame(updateRing);

        document.querySelectorAll('a, button, input, textarea, .skill-card, .project-item').forEach(interactiveEl => {
            interactiveEl.addEventListener('mouseenter', () => {
                cursorRing.style.transform = 'translate(-50%, -50%) scale(1.6)';
                cursorRing.style.borderColor = 'rgba(168, 85, 247, 0.8)';
            });
            interactiveEl.addEventListener('mouseleave', () => {
                cursorRing.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorRing.style.borderColor = 'rgba(139, 92, 246, 0.4)';
            });
        });
    }

    // ==========================================
    // 5. Lightweight Canvas Particle Network
    // ==========================================
    const canvas = document.getElementById('bg-particles');
    if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        const particleCount = Math.min(Math.floor(width / 35), 45);
        const particles = [];

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                radius: Math.random() * 1.5 + 0.8,
            });
        }

        const animateParticles = () => {
            ctx.clearRect(0, 0, width, height);
            const isDark = document.documentElement.classList.contains('dark');
            const dotColor = isDark ? 'rgba(168, 85, 247, 0.4)' : 'rgba(99, 102, 241, 0.3)';
            const lineColor = isDark ? 'rgba(139, 92, 246, 0.08)' : 'rgba(99, 102, 241, 0.05)';

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = dotColor;
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                    if (dist < 110) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = lineColor;
                        ctx.lineWidth = 0.6;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateParticles);
        };
        requestAnimationFrame(animateParticles);
    }

    // ==========================================
    // 6. Project Filtering System
    // ==========================================
    const filterButtons = document.querySelectorAll('.project-filter-btn');
    const projectCards = document.querySelectorAll('.project-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Button visual state
            filterButtons.forEach(b => {
                b.classList.remove('bg-purple-600', 'text-white', 'shadow-md', 'shadow-purple-600/30');
                b.classList.add('bg-[#0c1017]', 'text-slate-400', 'border', 'border-white/5');
            });
            btn.classList.add('bg-purple-600', 'text-white', 'shadow-md', 'shadow-purple-600/30');
            btn.classList.remove('bg-[#0c1017]', 'text-slate-400', 'border', 'border-white/5');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCat = card.getAttribute('data-category');
                if (filter === 'all' || cardCat === filter) {
                    card.style.display = 'flex';
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // ==========================================
    // 7. Case Study Deep Modal System
    // ==========================================
    const caseStudyModal = document.getElementById('case-study-modal');
    const closeCaseStudyBtn = document.getElementById('case-study-close');
    const closeCaseStudyBottom = document.getElementById('modal-close-bottom');
    const projectsDataEl = document.getElementById('projects-data');
    let projectsData = [];

    if (projectsDataEl) {
        try {
            projectsData = JSON.parse(projectsDataEl.textContent);
        } catch (e) {
            console.error('Failed to parse projects data', e);
        }
    }

    const openCaseStudy = (slug) => {
        const project = projectsData.find(p => p.slug === slug);
        if (!project) return;

        document.getElementById('modal-project-title').textContent = project.title;
        document.getElementById('modal-category-badge').textContent = project.category_label || project.category;
        document.getElementById('modal-desc-banner').textContent = project.short_description;
        document.getElementById('modal-problem').textContent = project.problem;
        document.getElementById('modal-idea').textContent = project.idea;
        document.getElementById('modal-solution').textContent = project.solution;
        document.getElementById('modal-architecture').textContent = project.architecture;
        document.getElementById('modal-implementation').textContent = project.implementation;
        document.getElementById('modal-challenges').textContent = project.challenges;
        document.getElementById('modal-results').textContent = project.results;
        document.getElementById('modal-learnings').textContent = project.learnings;

        // Tech stack pills
        const techContainer = document.getElementById('modal-tech-stack');
        techContainer.innerHTML = '';
        if (project.technologies) {
            project.technologies.split(',').forEach(tech => {
                const span = document.createElement('span');
                span.className = 'text-[11px] font-mono px-2.5 py-1 rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/20';
                span.textContent = tech.trim();
                techContainer.appendChild(span);
            });
        }

        // Key Features list
        const featuresContainer = document.getElementById('modal-features-list');
        featuresContainer.innerHTML = '';
        if (project.features && project.features.length) {
            project.features.forEach(f => {
                const li = document.createElement('li');
                li.className = 'flex items-center space-x-2 text-slate-300';
                li.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-purple-400"></span><span>${f}</span>`;
                featuresContainer.appendChild(li);
            });
        }

        // Data Analyzed (if applicable)
        const dataContainer = document.getElementById('modal-data-analyzed');
        const dataWrapper = document.getElementById('modal-data-analyzed-container');
        if (project.data_analyzed && project.data_analyzed.length) {
            dataContainer.innerHTML = '';
            project.data_analyzed.forEach(d => {
                const pill = document.createElement('span');
                pill.className = 'text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20';
                pill.textContent = d;
                dataContainer.appendChild(pill);
            });
            dataWrapper.classList.remove('hidden');
        } else {
            dataWrapper.classList.add('hidden');
        }

        // Action Buttons
        const demoBtn = document.getElementById('modal-demo-btn');
        const githubBtn = document.getElementById('modal-github-btn');

        if (project.live_demo_url) {
            demoBtn.href = project.live_demo_url;
            demoBtn.classList.remove('hidden');
        } else {
            demoBtn.href = '#';
            demoBtn.classList.add('opacity-50', 'pointer-events-none');
            demoBtn.innerHTML = `<span>Demo: Coming Soon</span>`;
        }

        if (project.github_url) {
            githubBtn.href = project.github_url;
            githubBtn.classList.remove('hidden');
        } else {
            githubBtn.href = '#';
            githubBtn.classList.add('opacity-50', 'pointer-events-none');
            githubBtn.innerHTML = `<span>Repo: Coming Soon</span>`;
        }

        caseStudyModal.classList.remove('hidden');
        caseStudyModal.classList.add('flex');
        document.body.style.overflow = 'hidden';

        if (window.lucide) window.lucide.createIcons();
    };

    const closeCaseStudy = () => {
        if (!caseStudyModal) return;
        caseStudyModal.classList.add('hidden');
        caseStudyModal.classList.remove('flex');
        document.body.style.overflow = '';
    };

    document.querySelectorAll('.open-case-study-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const slug = btn.getAttribute('data-project-slug');
            openCaseStudy(slug);
        });
    });

    if (closeCaseStudyBtn) closeCaseStudyBtn.addEventListener('click', closeCaseStudy);
    if (closeCaseStudyBottom) closeCaseStudyBottom.addEventListener('click', closeCaseStudy);
    if (caseStudyModal) {
        caseStudyModal.addEventListener('click', (e) => {
            if (e.target === caseStudyModal) closeCaseStudy();
        });
    }

    // ==========================================
    // 8. AI Portfolio Assistant ("Ask About Abhinav 🤖")
    // ==========================================
    const aiToggleBtn = document.getElementById('ai-assistant-toggle');
    const aiChatWindow = document.getElementById('ai-chat-window');
    const aiChatClose = document.getElementById('ai-chat-close');
    const aiChatForm = document.getElementById('ai-chat-form');
    const aiChatInput = document.getElementById('ai-chat-input');
    const aiChatMessages = document.getElementById('ai-chat-messages');

    const toggleAIChat = () => {
        const isOpen = !aiChatWindow.classList.contains('pointer-events-none');
        if (isOpen) {
            aiChatWindow.classList.add('pointer-events-none', 'scale-95', 'opacity-0');
        } else {
            aiChatWindow.classList.remove('pointer-events-none', 'scale-95', 'opacity-0');
            aiChatInput.focus();
        }
    };

    if (aiToggleBtn) aiToggleBtn.addEventListener('click', toggleAIChat);
    if (aiChatClose) aiChatClose.addEventListener('click', toggleAIChat);

    const appendChatMessage = (sender, text) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = sender === 'user' ? 'flex items-start justify-end space-x-2' : 'flex items-start space-x-2';

        if (sender === 'user') {
            msgDiv.innerHTML = `
                <div class="bg-purple-600 text-white p-3 rounded-2xl rounded-tr-sm leading-relaxed max-w-[85%] text-xs shadow-md">
                    ${text}
                </div>
                <div class="w-6 h-6 rounded-full bg-purple-500/20 text-purple-300 flex items-center justify-center text-[10px] flex-shrink-0">
                    You
                </div>
            `;
        } else {
            const formatted = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
            msgDiv.innerHTML = `
                <div class="w-6 h-6 rounded-full bg-purple-600/30 flex items-center justify-center text-xs text-purple-300 flex-shrink-0">🤖</div>
                <div class="bg-[#141a24] border border-white/5 p-3 rounded-2xl rounded-tl-sm text-slate-300 leading-relaxed max-w-[85%] text-xs">
                    ${formatted}
                </div>
            `;
        }

        aiChatMessages.appendChild(msgDiv);
        aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
    };

    const sendAIQuery = async (queryText) => {
        if (!queryText.trim()) return;
        appendChatMessage('user', queryText);
        aiChatInput.value = '';

        // Add typing indicator
        const typingId = 'typing-' + Date.now();
        const typingDiv = document.createElement('div');
        typingDiv.id = typingId;
        typingDiv.className = 'flex items-start space-x-2';
        typingDiv.innerHTML = `
            <div class="w-6 h-6 rounded-full bg-purple-600/30 flex items-center justify-center text-xs text-purple-300 flex-shrink-0">🤖</div>
            <div class="bg-[#141a24] border border-white/5 px-4 py-2.5 rounded-2xl rounded-tl-sm text-slate-400 text-xs font-mono">
                Searching portfolio records...
            </div>
        `;
        aiChatMessages.appendChild(typingDiv);
        aiChatMessages.scrollTop = aiChatMessages.scrollHeight;

        try {
            const csrfToken = document.querySelector('[name=csrfmiddlewaretoken]')?.value || '';
            const res = await fetch('/api/assistant', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': csrfToken,
                },
                body: JSON.stringify({ question: queryText })
            });
            const data = await res.json();
            const el = document.getElementById(typingId);
            if (el) el.remove();
            appendChatMessage('bot', data.reply || "No reply available.");
        } catch (e) {
            const el = document.getElementById(typingId);
            if (el) el.remove();
            appendChatMessage('bot', "Could not reach portfolio assistant server. Please check your network connection.");
        }
    };

    if (aiChatForm) {
        aiChatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            sendAIQuery(aiChatInput.value);
        });
    }

    // Quick chip buttons inside initial AI bubble
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('ai-quick-btn')) {
            sendAIQuery(e.target.textContent);
        }
    });

    // ==========================================
    // 9. Interactive Developer Terminal (Easter Egg)
    // ==========================================
    const terminalModal = document.getElementById('terminal-modal');
    const terminalTrigger = document.getElementById('terminal-trigger-btn');
    const terminalClose = document.getElementById('terminal-modal-close');
    const terminalCloseDot = document.getElementById('terminal-close-dot');
    const terminalForm = document.getElementById('terminal-form');
    const terminalInput = document.getElementById('terminal-input');
    const terminalOutput = document.getElementById('terminal-output');

    const toggleTerminal = () => {
        const isHidden = terminalModal.classList.contains('hidden');
        if (isHidden) {
            terminalModal.classList.remove('hidden');
            terminalModal.classList.add('flex');
            terminalInput.focus();
        } else {
            terminalModal.classList.add('hidden');
            terminalModal.classList.remove('flex');
        }
    };

    if (terminalTrigger) terminalTrigger.addEventListener('click', toggleTerminal);
    if (terminalClose) terminalClose.addEventListener('click', toggleTerminal);
    if (terminalCloseDot) terminalCloseDot.addEventListener('click', toggleTerminal);

    // Press `~` to toggle terminal
    window.addEventListener('keydown', (e) => {
        if (e.key === '`' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
            e.preventDefault();
            toggleTerminal();
        } else if (e.key === 'Escape') {
            if (!terminalModal.classList.contains('hidden')) toggleTerminal();
            closeCaseStudy();
        }
    });

    const printTerminal = (command, output) => {
        const entry = document.createElement('div');
        entry.className = 'space-y-1';
        entry.innerHTML = `
            <div class="text-slate-400"><span class="text-emerald-400 font-bold">$</span> ${command}</div>
            <div class="text-slate-200 leading-relaxed">${output}</div>
        `;
        terminalOutput.appendChild(entry);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    };

    if (terminalForm) {
        terminalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const cmd = terminalInput.value.trim().toLowerCase();
            terminalInput.value = '';
            if (!cmd) return;

            switch (cmd) {
                case 'help':
                    printTerminal(cmd, `
                        Available commands:<br>
                        • <span class="text-purple-300">whoami</span> - Display developer profile<br>
                        • <span class="text-purple-300">skills</span> - List primary programming languages & frameworks<br>
                        • <span class="text-purple-300">projects</span> - View featured projects<br>
                        • <span class="text-purple-300">experience</span> - View training & work history<br>
                        • <span class="text-purple-300">education</span> - Academic background & degrees<br>
                        • <span class="text-purple-300">certifications</span> - Credentials and workshops<br>
                        • <span class="text-purple-300">contact</span> - Display email, LinkedIn, and GitHub<br>
                        • <span class="text-purple-300">cat resume</span> - Print resume summary<br>
                        • <span class="text-purple-300">theme</span> - Toggle light/dark theme<br>
                        • <span class="text-purple-300">clear</span> - Clear terminal window<br>
                        • <span class="text-purple-300">exit</span> - Close terminal
                    `);
                    break;
                case 'whoami':
                    printTerminal(cmd, `
                        <strong>Abhinav Singh</strong><br>
                        Role: Python Full-Stack Developer | Software Developer | Problem Solver<br>
                        Location: Uttar Pradesh, India<br>
                        Status: Open to software engineering & full-stack opportunities
                    `);
                    break;
                case 'skills':
                    printTerminal(cmd, `
                        • <strong>Languages</strong>: Python<br>
                        • <strong>Web & Frameworks</strong>: Django, Flask, HTML, CSS, Bootstrap<br>
                        • <strong>Databases</strong>: MySQL, SQLite<br>
                        • <strong>Libraries</strong>: NumPy, Pandas, Scikit-learn<br>
                        • <strong>Tools</strong>: Git, GitHub, VS Code
                    `);
                    break;
                case 'projects':
                    printTerminal(cmd, `
                        1. <strong>Disaster Prediction and Awareness System</strong> (Python, ML, Random Forest, Gradient Boosting)<br>
                        2. <strong>StudyMate – Notes Sharing Website</strong> (Django, Python, Bootstrap, Database)<br>
                        3. <strong>3D Temple Run: Relic Odyssey</strong> (Three.js, WebGL, Web Audio API, 3D Runner Game)<br>
                        4. <strong>School ERP – Institutional Management Platform</strong> (Django Full-Stack, Python, MySQL/SQLite)
                    `);
                    break;
                case 'experience':
                    printTerminal(cmd, `
                        • <strong>Django Full Stack Developer – Summer Training</strong><br>
                          Softpro India Computer Technologies Pvt Ltd (Sep 2024 – Oct 2024)<br>
                          Highlights: Developed Django apps, improved UI/UX, responsive layouts.
                    `);
                    break;
                case 'education':
                    printTerminal(cmd, `
                        • B.Tech in CSE: United Institute of Technology, Prayagraj (2022–2026, CGPA: 7.4)<br>
                        • Class XII: PN National Public School (77%)<br>
                        • Class X: PN National Public School (66%)
                    `);
                    break;
                case 'certifications':
                    printTerminal(cmd, `
                        • <strong>Django Web Development – Self Paced</strong>: GeeksforGeeks (Completed)<br>
                        • <strong>100 Days of Interview Puzzles</strong>: GeeksforGeeks SkillUp<br>
                        • <strong>U HACK 3.0 Ideathon</strong>: High Flyer (United College of Engg / IEEE UCER, ID: UHK03159)<br>
                        • <strong>Artificial Intelligence</strong>: IBM SkillsBuild (Grade A+)<br>
                        • <strong>Google Developers / GDG</strong>: Hack2Skill Participation<br>
                        • <strong>Django Full Stack Developer</strong>: Softpro India Summer Internship<br>
                        • <strong>IoT Workshop</strong>: Certificate of Completion
                    `);
                    break;
                case 'contact':
                    printTerminal(cmd, `
                        • GitHub: https://github.com/Abhi2701Singh<br>
                        • LinkedIn: https://www.linkedin.com/in/abhinav-singh-303869294/<br>
                        • Email: erabhinav2701@gmail.com<br>
                        • WhatsApp: Message directly via the contact form at #contact
                    `);
                    break;
                case 'cat resume':
                    printTerminal(cmd, `
                        [RESUME PREVIEW - ABHINAV SINGH]<br>
                        Full-Stack Developer skilled in Python, Django architecture, and Machine Learning.<br>
                        Scroll to the #resume section to download the full PDF.
                    `);
                    break;
                case 'theme':
                    if (themeToggleBtn) themeToggleBtn.click();
                    printTerminal(cmd, `Theme toggled to ${document.documentElement.classList.contains('dark') ? 'Dark' : 'Light'} mode.`);
                    break;
                case 'clear':
                    terminalOutput.innerHTML = '';
                    break;
                case 'exit':
                    toggleTerminal();
                    break;
                default:
                    printTerminal(cmd, `<span class="text-rose-400">zsh: command not found: ${cmd}</span>. Type <span class="text-emerald-400">help</span> for valid commands.`);
                    break;
            }
        });
    }

    // ==========================================
    // 10. Dynamic GitHub API Integration
    // ==========================================
    const fetchGitHubData = async () => {
        try {
            const res = await fetch('/api/github');
            const data = await res.json();

            if (data.avatar_url) {
                const avatarImg = document.getElementById('github-avatar');
                if (avatarImg) avatarImg.src = data.avatar_url;
            }

            const reposCount = document.getElementById('github-repos-count');
            if (reposCount && data.public_repos !== undefined) {
                reposCount.textContent = data.public_repos;
            }

            const followersCount = document.getElementById('github-followers-count');
            if (followersCount && data.followers !== undefined) {
                followersCount.textContent = data.followers;
            }

            const bioEl = document.getElementById('github-bio');
            if (bioEl && data.bio) {
                bioEl.textContent = data.bio;
            }

            // Populate Repositories
            const reposList = document.getElementById('github-repos-list');
            if (reposList && data.repos && data.repos.length) {
                reposList.innerHTML = '';
                data.repos.forEach(repo => {
                    const div = document.createElement('div');
                    div.className = 'p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 transition-colors flex flex-col justify-between';
                    div.innerHTML = `
                        <div class="space-y-1">
                            <div class="flex items-center justify-between">
                                <a href="${repo.html_url}" target="_blank" class="font-bold text-white hover:text-purple-400 text-xs font-mono flex items-center space-x-1">
                                    <span>${repo.name}</span>
                                    <i data-lucide="external-link" class="w-3 h-3"></i>
                                </a>
                                <span class="text-[10px] font-mono text-purple-400 bg-purple-500/10 px-1.5 py-0.5 rounded">${repo.language}</span>
                            </div>
                            <p class="text-[11px] text-slate-400 line-clamp-2">${repo.description || 'Public repository'}</p>
                        </div>
                        <div class="pt-2 mt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-500">
                            <span>⭐ ${repo.stargazers_count || 0}</span>
                            <span>Updated ${repo.updated_at || 'Recently'}</span>
                        </div>
                    `;
                    reposList.appendChild(div);
                });
                if (window.lucide) window.lucide.createIcons();
            }
        } catch (e) {
            console.error('Failed to load GitHub activity', e);
        }
    };
    fetchGitHubData();

    // ==========================================
    // 11. AJAX Contact Form Submission
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const contactFeedback = document.getElementById('contact-feedback');
    const contactSubmitBtn = document.getElementById('contact-submit-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(contactForm);
            const originalBtnContent = contactSubmitBtn.innerHTML;

            contactSubmitBtn.disabled = true;
            contactSubmitBtn.innerHTML = `<span>Sending Message...</span>`;

            try {
                const res = await fetch('/api/contact', {
                    method: 'POST',
                    body: formData,
                });
                const data = await res.json();

                contactFeedback.classList.remove('hidden');
                if (data.status === 'success') {
                    contactFeedback.className = 'mb-6 p-4 rounded-xl text-xs font-mono bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 space-y-2';
                    contactFeedback.innerHTML = `
                        <div class="flex items-center space-x-2 font-semibold">
                            <span>✅ ${data.message}</span>
                        </div>
                        ${data.whatsapp_url ? `
                        <div class="pt-1">
                            <a href="${data.whatsapp_url}" target="_blank" class="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-xs font-medium transition-colors">
                                <span>Click here to open WhatsApp</span>
                                <span>&rarr;</span>
                            </a>
                        </div>` : ''}
                    `;
                    if (data.whatsapp_url) {
                        window.open(data.whatsapp_url, '_blank');
                    }
                    contactForm.reset();
                } else {
                    contactFeedback.className = 'mb-6 p-4 rounded-xl text-xs font-mono bg-rose-500/10 border border-rose-500/30 text-rose-300';
                    contactFeedback.textContent = data.message;
                }
            } catch (err) {
                contactFeedback.classList.remove('hidden');
                contactFeedback.className = 'mb-6 p-4 rounded-xl text-xs font-mono bg-rose-500/10 border border-rose-500/30 text-rose-300';
                contactFeedback.textContent = "Network error. Please try again or reach out directly via email (erabhinav2701@gmail.com).";
            } finally {
                contactSubmitBtn.disabled = false;
                contactSubmitBtn.innerHTML = originalBtnContent;
                if (window.lucide) window.lucide.createIcons();
            }
        });
    }
});
