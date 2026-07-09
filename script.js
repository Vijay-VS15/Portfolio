// ============================================
// VIJAY VS PORTFOLIO - CORRECTED JAVASCRIPT
// Fixed: Button handlers, alignment issues, null checks, accessibility
// Fixed: e.closest() changed to e.target.closest()
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('%c J.A.R.V.I.S Portfolio System ', 'background: linear-gradient(90deg, #00f3ff, #bc13fe); color: #000; font-size: 20px; font-weight: bold; padding: 10px; border-radius: 5px;');
    console.log('%c Welcome to Vijay VS Portfolio ', 'color: #00f3ff; font-size: 14px;');
    console.log('%c Type jarvis.help() for assistance ', 'color: #0aff0a; font-size: 12px;');

    // Initialize all systems with error handling
    try {
        initLoading();
        initCursor();
        initParticles();
        initThemeSwitcher();
        initNavigation();
        initTypingEffect();
        initCounters();
        initSkillBars();
        initPowerRings();
        initTiltCards();
        initAOS();
        initJARVIS();
        initContactForm();
        initScrollEffects();
        initHamburgerMenu();
        initProjectButtons(); // NEW: Added missing project button handlers
    } catch (error) {
        console.error('Initialization error:', error);
    }
});

// ============================================
// LOADING SCREEN - FIXED: Added null check
// ============================================

function initLoading() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (!loadingScreen) {
        console.warn('Loading screen not found');
        return;
    }

    const progressBar = document.querySelector('.loading-progress');
    let progress = 0;

    const interval = setInterval(() => {
        progress += Math.random() * 20;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);

            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }, 600);
        }

        if (progressBar) {
            progressBar.style.width = progress + '%';
        }
    }, 120);

    document.body.style.overflow = 'hidden';
}

// ============================================
// CUSTOM CURSOR - FIXED: Better touch detection
// ============================================

function initCursor() {
    // Check for touch device more reliably
    if (window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window) {
        document.body.classList.add('touch-device');
        return;
    }

    const cursorOuter = document.getElementById('cursorOuter');
    const cursorInner = document.getElementById('cursorInner');
    const cursorTrail = document.getElementById('cursorTrail');

    if (!cursorOuter || !cursorInner) {
        console.warn('Cursor elements not found');
        return;
    }

    let mouseX = 0, mouseY = 0;
    let outerX = 0, outerY = 0;
    let trailX = 0, trailY = 0;
    let isActive = true;
    let rafId = null;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        cursorInner.style.left = mouseX + 'px';
        cursorInner.style.top = mouseY + 'px';

        if (!isActive) {
            isActive = true;
            animateCursor();
        }
    });

    function animateCursor() {
        if (!isActive) return;

        outerX += (mouseX - outerX) * 0.15;
        outerY += (mouseY - outerY) * 0.15;
        trailX += (mouseX - trailX) * 0.08;
        trailY += (mouseY - trailY) * 0.08;

        cursorOuter.style.left = outerX + 'px';
        cursorOuter.style.top = outerY + 'px';

        if (cursorTrail) {
            cursorTrail.style.left = trailX + 'px';
            cursorTrail.style.top = trailY + 'px';
        }

        rafId = requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Hover effects with proper cleanup
    const interactiveElements = document.querySelectorAll('a, button, .glass-morphism, .project-card, .tech-item, .stat-card, .about-card');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOuter.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorOuter.style.borderColor = 'var(--primary)';
        });

        el.addEventListener('mouseleave', () => {
            cursorOuter.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });

    // Click effects
    document.addEventListener('mousedown', () => {
        cursorInner.style.transform = 'translate(-50%, -50%) scale(0.7)';
    });

    document.addEventListener('mouseup', () => {
        cursorInner.style.transform = 'translate(-50%, -50%) scale(1)';
    });

    // Cleanup on visibility change
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            isActive = false;
            if (rafId) cancelAnimationFrame(rafId);
        }
    });
}

// ============================================
// PARTICLE SYSTEM - FIXED: Performance optimization
// ============================================

function initParticles() {
    const bgParticles = document.getElementById('bgParticles');
    const heroParticles = document.getElementById('heroParticles');

    // Reduce particles on mobile
    const isMobile = window.matchMedia('(pointer: coarse)').matches;
    const bgCount = isMobile ? 20 : 60;
    const heroCount = isMobile ? 10 : 25;

    if (bgParticles) createParticles(bgParticles, bgCount);
    if (heroParticles) createParticles(heroParticles, heroCount);
}

function createParticles(container, count) {
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        const size = Math.random() * 3 + 1;
        const left = Math.random() * 100;
        const delay = Math.random() * 15;
        const duration = Math.random() * 10 + 15;

        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${left}%;
            animation-delay: ${delay}s;
            animation-duration: ${duration}s;
        `;

        fragment.appendChild(particle);
    }

    container.appendChild(fragment);
}

// ============================================
// THEME SWITCHER - FIXED: Added button types, better accessibility
// ============================================

function initThemeSwitcher() {
    const themeToggle = document.getElementById('themeToggle');
    const themeOptions = document.getElementById('themeOptions');
    const themeBtns = document.querySelectorAll('.theme-btn');
    const html = document.documentElement;

    if (!themeToggle || !themeOptions) {
        console.warn('Theme switcher elements not found');
        return;
    }

    // Load saved theme
    const savedTheme = localStorage.getItem('portfolio-theme') || 'cyan';
    html.setAttribute('data-theme', savedTheme);

    themeBtns.forEach(btn => {
        if (btn.dataset.theme === savedTheme) {
            btn.classList.add('active');
        }
        // FIXED: Ensure buttons have type="button"
        if (!btn.hasAttribute('type')) {
            btn.setAttribute('type', 'button');
        }
    });

    // Toggle panel
    themeToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isActive = themeOptions.classList.toggle('active');
        themeToggle.classList.toggle('active', isActive);
        themeToggle.setAttribute('aria-expanded', isActive);
    });

    // Close on outside click - FIXED: Use e.target.closest()
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.theme-panel')) {
            themeToggle.classList.remove('active');
            themeOptions.classList.remove('active');
            themeToggle.setAttribute('aria-expanded', 'false');
        }
    });

    // Theme selection with keyboard support
    themeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const theme = btn.dataset.theme;

            themeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            html.setAttribute('data-theme', theme);
            localStorage.setItem('portfolio-theme', theme);

            themeToggle.classList.remove('active');
            themeOptions.classList.remove('active');
            themeToggle.setAttribute('aria-expanded', 'false');

            // Refresh skill bars animation
            setTimeout(() => {
                document.querySelectorAll('.skill-progress').forEach(bar => {
                    const width = bar.style.width;
                    bar.style.width = '0';
                    setTimeout(() => bar.style.width = width, 100);
                });
            }, 300);
        });

        // Keyboard accessibility
        btn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                btn.click();
            }
        });
    });

    // FIXED: Add type="button" to theme toggle
    if (!themeToggle.hasAttribute('type')) {
        themeToggle.setAttribute('type', 'button');
    }
}

// ============================================
// NAVIGATION - FIXED: Smooth scroll, better mobile handling
// ============================================

function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!navbar) {
        console.warn('Navbar not found');
        return;
    }

    let lastScroll = 0;

    window.addEventListener('scroll', throttle(() => {
        const currentScroll = window.scrollY;

        // Navbar background
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
            navbar.style.background = 'rgba(5, 5, 5, 0.95)';
        } else {
            navbar.classList.remove('scrolled');
            navbar.style.background = 'rgba(5, 5, 5, 0.7)';
        }

        // Hide/show on scroll direction (mobile)
        if (window.innerWidth <= 992) {
            if (currentScroll > lastScroll && currentScroll > 100) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
        }
        lastScroll = currentScroll;

        // Active section highlighting
        const sections = document.querySelectorAll('section[id]');
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 100 && rect.bottom >= 100) {
                const id = section.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, 100));

    // Smooth scroll for anchor links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const target = document.querySelector(targetId);

            if (target) {
                // Close mobile menu if open
                const navMenu = document.getElementById('navMenu');
                const menuToggle = document.getElementById('menuToggle');
                if (navMenu?.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    menuToggle?.classList.remove('active');
                    document.body.style.overflow = '';
                }

                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function initHamburgerMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (!menuToggle || !navMenu) {
        console.warn('Menu elements not found');
        return;
    }

    // FIXED: Add type="button"
    if (!menuToggle.hasAttribute('type')) {
        menuToggle.setAttribute('type', 'button');
    }

    menuToggle.addEventListener('click', () => {
        const isActive = menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active', isActive);
        document.body.style.overflow = isActive ? 'hidden' : '';
        menuToggle.setAttribute('aria-expanded', isActive);
    });

    // Close on link click
    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

// ============================================
// TYPING EFFECT - FIXED: Cleanup on unmount
// ============================================

function initTypingEffect() {
    const element = document.getElementById('typingText');
    if (!element) {
        console.warn('Typing element not found');
        return;
    }

    const texts = [
        'Computer Science Engineer',
        'Full Stack Developer',
        'AI & IoT Enthusiast',
        'Problem Solver',
        'Innovation Driven'
    ];

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId = null;

    function type() {
        const currentText = texts[textIndex];

        if (isDeleting) {
            element.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            element.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500;
        }

        timeoutId = setTimeout(type, typeSpeed);
    }

    type();

    // Cleanup on visibility change
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && timeoutId) {
            clearTimeout(timeoutId);
        } else if (!document.hidden) {
            type();
        }
    });
}

// ============================================
// COUNTERS - FIXED: Intersection observer options
// ============================================

function initCounters() {
    const counters = document.querySelectorAll('.stat-value[data-count]');

    if (counters.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseFloat(counter.dataset.count);
                const duration = 2000;
                const startTime = performance.now();

                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);

                    // Easing function
                    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
                    const current = target * easeOutQuart;

                    counter.textContent = current.toFixed(target % 1 === 0 ? 0 : 2);

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                }

                requestAnimationFrame(updateCounter);
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5, rootMargin: '0px' });

    counters.forEach(counter => observer.observe(counter));
}

// ============================================
// SKILL BARS - FIXED: Better animation trigger
// ============================================

function initSkillBars() {
    const skillItems = document.querySelectorAll('.skill-item');

    if (skillItems.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const item = entry.target;
                const progress = item.querySelector('.skill-progress');
                const level = item.dataset.level;

                if (progress && level) {
                    // Trigger animation after small delay
                    setTimeout(() => {
                        progress.style.width = level + '%';
                        item.classList.add('active');
                    }, 200);
                }

                observer.unobserve(item);
            }
        });
    }, { threshold: 0.3, rootMargin: '50px' });

    skillItems.forEach(item => observer.observe(item));
}

// ============================================
// POWER RINGS - FIXED: SVG animation
// ============================================

function initPowerRings() {
    const rings = document.querySelectorAll('.power-progress');

    if (rings.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const ring = entry.target;
                const percent = ring.dataset.percent;

                if (percent) {
                    const circumference = 2 * Math.PI * 45;
                    const offset = circumference - (percent / 100) * circumference;

                    setTimeout(() => {
                        ring.style.strokeDashoffset = offset;
                    }, 400);
                }

                observer.unobserve(ring);
            }
        });
    }, { threshold: 0.5 });

    rings.forEach(ring => observer.observe(ring));
}

// ============================================
// TILT CARDS - FIXED: Performance optimization
// ============================================

function initTiltCards() {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const cards = document.querySelectorAll('.tilt-card');

    cards.forEach(card => {
        let rafId = null;
        let isHovering = false;

        card.addEventListener('mousemove', (e) => {
            if (!isHovering) return;

            if (rafId) cancelAnimationFrame(rafId);

            rafId = requestAnimationFrame(() => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -8; // Reduced from -12
                const rotateY = ((x - centerX) / centerX) * 8;  // Reduced from 12

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
            });
        });

        card.addEventListener('mouseenter', () => {
            isHovering = true;
        });

        card.addEventListener('mouseleave', () => {
            isHovering = false;
            if (rafId) cancelAnimationFrame(rafId);
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });
}

// ============================================
// AOS ANIMATIONS - FIXED: Fallback implementation
// ============================================

function initAOS() {
    if (typeof AOS === 'undefined') {
        // Fallback if AOS not loaded
        const revealElements = document.querySelectorAll('[data-aos]');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        revealElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
        return;
    }

    AOS.init({
        duration: 800,
        once: true,
        offset: 100,
        easing: 'ease-out-cubic',
        disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
    });
}

// ============================================
// JARVIS CHATBOT - FIXED: Complete implementation
// ============================================

function initJARVIS() {
    const trigger = document.getElementById('jarvisTrigger');
    const panel = document.getElementById('jarvisPanel');
    const minimize = document.getElementById('jarvisMinimize');
    const messages = document.getElementById('jarvisMessages');
    const input = document.getElementById('jarvisInput');
    const send = document.getElementById('jarvisSend');
    const suggestions = document.getElementById('jarvisSuggestions');

    if (!trigger || !panel) {
        console.warn('JARVIS elements not found');
        return;
    }


    
    // FIXED: Add button types
    if (!trigger.hasAttribute('type')) trigger.setAttribute('type', 'button');
    if (minimize && !minimize.hasAttribute('type')) minimize.setAttribute('type', 'button');
    if (send && !send.hasAttribute('type')) send.setAttribute('type', 'button');

    // Knowledge base
    const knowledge = {
        greeting: [
            "Hello! I'm J.A.R.V.I.S, Vijay's AI assistant. How may I help you today?",
            "Welcome! Ask me about Vijay's skills, projects, or experience.",
            "Greetings! I'm here to provide information about Vijay's portfolio."
        ],
        about: [
            "Vijay VS is a Computer Science Engineering student at Jaya Sakthi Engineering College (2022-2026) with a CGPA of 8.59. He's passionate about web development, AI, and IoT.",
            "Vijay is a motivated CSE student from Chennai, Tamil Nadu. He specializes in full-stack development and emerging technologies.",
            "Vijay has completed internships at Think Bright ED Tech and participated in Robotics & AI workshops. He's a cash prize winner for academic excellence."
        ],
        skills: [
            "Vijay's technical skills include: Python (85%), Java (80%), C (75%), HTML/CSS (90%), JavaScript (85%), Node.js/Express (80%), and MongoDB (75%).",
            "His core competencies are: Web Development (MERN Stack), Programming (Python, Java, C), Cloud Computing (AWS), and IoT/Arduino.",
            "Vijay is also skilled in Unity development, AI/ML basics, and version control with Git/GitHub."
        ],
        projects: [
            "Vijay has built an IoT Home Automation system using Arduino, an AI Chatbot Assistant with Unity featuring voice output, and various hackathon projects.",
            "Key projects: 1) Smart Home Automation (Arduino, Sensors) 2) AI Voice Assistant (Unity, C#) 3) Multiple Hackathon innovations",
            "His projects demonstrate expertise in IoT, AI integration, and full-stack web development."
        ],
        contact: [
            "You can reach Vijay at: Email: vijayvs.co@gmail.com | Phone: +91 94442 56977 | Location: Chennai, Tamil Nadu",
            "Contact details: vijayvs.co@gmail.com | +91 94442 56977 | Available for internships and collaborations.",
            "Connect with Vijay via email or phone. He's currently seeking opportunities in web development and software engineering."
        ],
        education: [
            "Vijay is pursuing B.E Computer Science and Engineering at Jaya Sakthi Engineering College (2022-2026) with a CGPA of 8.59.",
            "He completed Higher Secondary at P.A.K Palanisamy HSS (67%, 2021-2022) and Secondary School at St Mary's Matric HSS (64%, 2019-2020).",
            "Academic achievements: Consistent cash prize winner for 3rd, 4th, and 5th semesters at Jaya Sakthi Engineering College."
        ],
        experience: [
            "Vijay completed a web development internship at Think Bright ED Tech (Jun-Jul 2024), building responsive sites with MERN stack.",
            "He attended a Robotics & AI Workshop (Sep 2024) gaining hands-on experience in ML, computer vision, and IoT applications.",
            "Certifications: AWS, Unity, IBM Skills Build (Journey to Cloud), and Think Bright ED Tech Internship."
        ],
        default: [
            "I'm not sure I understand. Try asking about Vijay's skills, projects, education, experience, or contact information.",
            "You can ask me about: 1) Vijay's background 2) Technical skills 3) Projects 4) Education 5) Experience 6) Contact info. Just ask!",
            "I'm here to help! Select a suggestion below or type your question about Vijay's portfolio."
        ]
    };

    // Toggle panel
    trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isActive = panel.classList.toggle('active');
        if (isActive) {
            setTimeout(() => input?.focus(), 400);
        }
        trigger.setAttribute('aria-expanded', isActive);
    });

    if (minimize) {
        minimize.addEventListener('click', (e) => {
            e.stopPropagation();
            panel.classList.remove('active');
            trigger.setAttribute('aria-expanded', 'false');
        });
    }

    // Close on outside click - FIXED: Use e.target.closest()
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.jarvis-widget') && panel.classList.contains('active')) {
            panel.classList.remove('active');
            trigger.setAttribute('aria-expanded', 'false');
        }
    });

    // Prevent closing when clicking inside
    panel.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    // Send message function
    function addMessage(text, isUser = false) {
        if (!messages) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${isUser ? 'user' : 'system'}`;

        const bubble = document.createElement('div');
        bubble.className = 'message-bubble';

        if (isUser) {
            bubble.innerHTML = `<p>${escapeHtml(text)}</p>`;
            messageDiv.appendChild(bubble);

            const time = document.createElement('span');
            time.className = 'message-time';
            time.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            messageDiv.appendChild(time);

            messages.appendChild(messageDiv);
            messages.scrollTop = messages.scrollHeight;
        } else {
            messageDiv.appendChild(bubble);
            messages.appendChild(messageDiv);

            const p = document.createElement('p');
            bubble.appendChild(p);

            // Typewriter effect
            let i = 0;
            function type() {
                if (i < text.length) {
                    p.textContent += text.charAt(i);
                    i++;
                    messages.scrollTop = messages.scrollHeight;
                    setTimeout(type, 20); // Slightly faster
                } else {
                    const time = document.createElement('span');
                    time.className = 'message-time';
                    time.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                    messageDiv.appendChild(time);
                }
            }
            type();
        }
    }

    function showTyping() {
        if (!messages) return;

        const typing = document.createElement('div');
        typing.className = 'message system typing-container';
        typing.id = 'typingContainer';
        typing.innerHTML = `
            <div class="message-bubble">
                <div class="typing-indicator">
                    <span></span><span></span><span></span>
                </div>
            </div>
        `;
        messages.appendChild(typing);
        messages.scrollTop = messages.scrollHeight;
    }

    function hideTyping() {
        const typing = document.getElementById('typingContainer');
        if (typing) typing.remove();
    }

    function getResponse(input) {
        const lower = input.toLowerCase().trim();

        if (/^(hi|hello|hey|greetings|good morning|good afternoon|good evening|yo|sup|howdy)/.test(lower)) {
            return random(knowledge.greeting);
        } else if (/(about|who|vijay|tell me about|who is|profile|introduce)/.test(lower)) {
            return random(knowledge.about);
        } else if (/(skill|tech|programming|code|language|stack|technology|expertise|know|can do)/.test(lower)) {
            return random(knowledge.skills);
        } else if (/(project|work|build|created|made|developed|app|website|portfolio|showcase)/.test(lower)) {
            return random(knowledge.projects);
        } else if (/(contact|email|phone|reach|call|message|hire|connect|linkedin|github)/.test(lower)) {
            return random(knowledge.contact);
        } else if (/(education|study|college|university|degree|cgpa|school|academic|qualification)/.test(lower)) {
            return random(knowledge.education);
        } else if (/(experience|intern|work|job|company|certificate|achievement|award|hackathon)/.test(lower)) {
            return random(knowledge.experience);
        } else if (/(help|what can you do|commands|options|menu|list)/.test(lower)) {
            return "I can tell you about: 1) Vijay's background 2) Technical skills 3) Projects 4) Education 5) Experience 6) Contact info. Just ask!";
        } else {
            return random(knowledge.default);
        }
    }

    function random(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function handleSend() {
        if (!input) return;

        const text = input.value.trim();
        if (!text) return;

        addMessage(text, true);
        input.value = '';

        showTyping();
        setTimeout(() => {
            hideTyping();
            const response = getResponse(text);
            addMessage(response, false);
        }, 800 + Math.random() * 500);
    }

    // Event listeners - FIXED: Added proper checks
    if (send) {
        send.addEventListener('click', handleSend);
    }

    if (input) {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleSend();
            }
        });
    }

    // Suggestion buttons - FIXED: Event delegation with e.target.closest()
    if (suggestions) {
        suggestions.addEventListener('click', (e) => {
            const btn = e.target.closest('.suggestion-btn');
            if (!btn) return;

            const query = btn.dataset.query;
            if (query) {
                addMessage(query, true);

                showTyping();
                setTimeout(() => {
                    hideTyping();
                    const response = getResponse(query);
                    addMessage(response, false);
                }, 600);
            }
        });
    }

    // Console API
    window.jarvis = {
        help: () => {
            console.log('%c J.A.R.V.I.S Commands:', 'color: #00f3ff; font-weight: bold; font-size: 14px;');
            console.log('- jarvis.about() : Learn about Vijay');
            console.log('- jarvis.skills() : View technical skills');
            console.log('- jarvis.projects() : See project details');
            console.log('- jarvis.contact() : Get contact information');
            console.log('- jarvis.education() : Education details');
            console.log('- jarvis.experience() : Work experience');
            return "J.A.R.V.I.S at your service";
        },
        about: () => console.log(random(knowledge.about)),
        skills: () => console.log(random(knowledge.skills)),
        projects: () => console.log(random(knowledge.projects)),
        contact: () => console.log(random(knowledge.contact)),
        education: () => console.log(random(knowledge.education)),
        experience: () => console.log(random(knowledge.experience)),
        open: () => panel.classList.add('active'),
        close: () => panel.classList.remove('active')
    };
}

// ============================================
// PROJECT BUTTONS - NEW: Added missing handlers
// ============================================

function initProjectButtons() {
    // Use event delegation for project action buttons - FIXED: Use e.target.closest()
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.action-btn');
        if (!btn) return;

        // FIXED: Prevent default to avoid any form submission behavior
        e.preventDefault();
        e.stopPropagation();

        const title = btn.getAttribute('title');
        const card = btn.closest('.project-card');
        const projectTitle = card?.querySelector('h3')?.textContent?.trim() || 'Project';

        if (title === 'View Code') {
            const githubUrls = {
                'IoT Home Automation': 'https://github.com/yourusername/iot-home-automation',
                'AI Chatbot Assistant': 'https://github.com/yourusername/ai-chatbot',
                'Hackathon Project': 'https://github.com/yourusername/hackathon-project'
            };

            const url = githubUrls[projectTitle] || '#';
            if (url !== '#') {
                window.open(url, '_blank', 'noopener,noreferrer');
            } else {
                showNotification('GitHub link coming soon for: ' + projectTitle, 'info');
            }
        } else if (title === 'Live Demo') {
            const demoUrls = {
                'IoT Home Automation': 'https://your-demo-link.com/iot',
                'AI Chatbot Assistant': 'https://your-demo-link.com/chatbot',
                'Hackathon Project': 'https://your-demo-link.com/hackathon'
            };

            const url = demoUrls[projectTitle] || '#';
            if (url !== '#') {
                window.open(url, '_blank', 'noopener,noreferrer');
            } else {
                showNotification('Live demo coming soon for: ' + projectTitle, 'info');
            }
        }
    });

    // FIXED: Add type="button" to all buttons that need it
    const buttonsNeedingType = [
        { selector: '.action-btn', reason: 'Project action buttons' },
        { selector: '#themeToggle', reason: 'Theme toggle' },
        { selector: '.theme-btn', reason: 'Theme option buttons' },
        { selector: '#menuToggle', reason: 'Menu toggle' },
        { selector: '#jarvisMinimize', reason: 'JARVIS minimize' },
        { selector: '#jarvisSend', reason: 'JARVIS send button' },
        { selector: '.suggestion-btn', reason: 'JARVIS suggestion buttons' }
    ];

    buttonsNeedingType.forEach(({ selector, reason }) => {
        document.querySelectorAll(selector).forEach(btn => {
            if (!btn.hasAttribute('type')) {
                btn.setAttribute('type', 'button');
                console.log(`Fixed: Added type="button" to ${reason}`);
            }
        });
    });
}

// ============================================
// CONTACT FORM - FIXED: Better validation
// ============================================

function initContactForm() {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');

    if (!form) {
        console.warn('Contact form not found');
        return;
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = form.querySelector('button[type="submit"]');
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');

        const name = nameInput?.value.trim() || '';
        const email = emailInput?.value.trim() || '';
        const message = messageInput?.value.trim() || '';

        // Validation
        if (!name || !email || !message) {
            showStatus('Please fill in all fields.', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showStatus('Please enter a valid email address.', 'error');
            return;
        }

        if (message.length < 10) {
            showStatus('Message must be at least 10 characters long.', 'error');
            return;
        }

        // Simulate sending
        if (btn) btn.classList.add('loading');

        setTimeout(() => {
            if (btn) btn.classList.remove('loading');

            showStatus('Message transmitted successfully! 🚀', 'success');
            form.reset();

            setTimeout(() => {
                status?.classList.remove('show');
            }, 4000);
        }, 1500);
    });

    function showStatus(text, type) {
        if (!status) return;
        status.textContent = text;
        status.className = `form-status ${type} show`;
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
}

// ============================================
// SCROLL EFFECTS - FIXED: Performance
// ============================================

function initScrollEffects() {
    // Parallax for hero - only on non-touch devices
    if (!window.matchMedia('(pointer: coarse)').matches) {
        let ticking = false;

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const scrolled = window.pageYOffset;
                    const heroVisual = document.querySelector('.hero-visual');

                    if (heroVisual && scrolled < window.innerHeight) {
                        heroVisual.style.transform = `translateY(${scrolled * 0.4}px)`;
                    }
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    }

    // Reveal animations for elements without AOS
    const revealElements = document.querySelectorAll('.reveal:not([data-aos])');

    if (revealElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        revealElements.forEach(el => observer.observe(el));
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

function showNotification(message, type = 'info') {
    // Remove any existing notifications
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 25px;
        background: var(--glass-bg-solid, rgba(5,5,5,0.9));
        border: 1px solid var(--primary, #00f3ff);
        border-radius: 10px;
        color: var(--text-primary, #fff);
        font-weight: 600;
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        box-shadow: 0 0 20px var(--primary, #00f3ff);
        font-family: 'Rajdhani', sans-serif;
        max-width: 300px;
        word-wrap: break-word;
    `;

    document.body.appendChild(notification);

    // Animate in
    requestAnimationFrame(() => {
        notification.style.transform = 'translateX(0)';
    });

    // Remove after delay
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Preload images
function preloadImages() {
    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => {
        if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        }
    });
}

// Performance: Pause animations when tab hidden
document.addEventListener('visibilitychange', () => {
    const animatedElements = document.querySelectorAll('.particle, .visual-ring, .brand-ring');
    animatedElements.forEach(el => {
        el.style.animationPlayState = document.hidden ? 'paused' : 'running';
    });
});

// Handle orientation change
window.addEventListener('orientationchange', () => {
    setTimeout(() => {
        window.scrollTo(0, 0);
    }, 100);
});

// Prevent zoom on iOS double-tap
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        e.preventDefault();
    }
    lastTouchEnd = now;
}, { passive: false });

// Console error handling
window.addEventListener('error', (e) => {
    console.warn('Portfolio error:', e.message);
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initLoading,
        initCursor,
        initParticles,
        initThemeSwitcher,
        initJARVIS,
        initProjectButtons
    };
}