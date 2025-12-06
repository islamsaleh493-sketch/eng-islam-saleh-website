// ===== CONFIGURATION =====
const translations = {
    ar: {
        typing: ['أنظمة ذكية', 'أتمتة صناعية', 'حلول PLC', 'أنظمة ميكاترونكس'],
    },
    en: {
        typing: ['Smart Systems', 'Industrial Automation', 'PLC Solutions', 'Mechatronics Systems'],
    }
};

let currentLang = 'ar';
let typingIndex = 0;
let charIndex = 0;
let isDeleting = false;

// ===== LANGUAGE TOGGLE =====
function initLanguageToggle() {
    const langToggle = document.getElementById('langToggle');
    const langText = document.getElementById('langText');
    const html = document.documentElement;

    langToggle.addEventListener('click', () => {
        if (currentLang === 'ar') {
            currentLang = 'en';
            html.setAttribute('lang', 'en');
            html.setAttribute('dir', 'ltr');
            langText.textContent = 'AR';
        } else {
            currentLang = 'ar';
            html.setAttribute('lang', 'ar');
            html.setAttribute('dir', 'rtl');
            langText.textContent = 'EN';
        }

        updateContent();
        typingIndex = 0;
        charIndex = 0;
        isDeleting = false;
    });
}

// ===== UPDATE CONTENT BASED ON LANGUAGE =====
function updateContent() {
    const elements = document.querySelectorAll('[data-en]');

    elements.forEach(el => {
        if (currentLang === 'en') {
            el.textContent = el.getAttribute('data-en');
        } else {
            // Store original Arabic text in a data attribute if not already stored
            if (!el.hasAttribute('data-ar')) {
                el.setAttribute('data-ar', el.textContent);
            }
            el.textContent = el.getAttribute('data-ar');
        }
    });

    // Update form placeholders
    const inputs = document.querySelectorAll('.form-input[placeholder]');
    inputs.forEach(input => {
        if (currentLang === 'en' && input.hasAttribute('data-placeholder-en')) {
            if (!input.hasAttribute('data-placeholder-ar')) {
                input.setAttribute('data-placeholder-ar', input.getAttribute('placeholder'));
            }
            input.setAttribute('placeholder', input.getAttribute('data-placeholder-en'));
        } else if (currentLang === 'ar' && input.hasAttribute('data-placeholder-ar')) {
            input.setAttribute('placeholder', input.getAttribute('data-placeholder-ar'));
        }
    });
}

// ===== TYPING ANIMATION =====
function typeText() {
    const typingElement = document.getElementById('typingText');
    const words = translations[currentLang].typing;
    const currentWord = words[typingIndex];

    if (isDeleting) {
        typingElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        typingIndex = (typingIndex + 1) % words.length;
        typeSpeed = 500;
    }

    setTimeout(typeText, typeSpeed);
}

// ===== MOBILE MENU =====
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileMenuBtn.addEventListener('click', () => {
        nav.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
    });

    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
        });
    });
}

// ===== SCROLL REVEAL ANIMATION =====
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards
    const cards = document.querySelectorAll('.glass-card, .service-card, .project-card, .timeline-item, .testimonial-card');
    cards.forEach(card => observer.observe(card));
}

// ===== STATS COUNTER =====
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    statNumbers.forEach(stat => observer.observe(stat));
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const duration = 2000;
    const stepTime = duration / 50;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, stepTime);
}

// ===== HEADER SCROLL EFFECT =====
function initHeaderScroll() {
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(10, 22, 40, 0.95)';
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            header.style.background = 'var(--glass-bg)';
            header.style.boxShadow = 'var(--glass-shadow)';
        }
    });
}

// ===== VIDEO BACKGROUND =====
function initVideoBackground() {
    const video = document.getElementById('heroVideo');

    // Check if video element exists
    if (!video) {
        return; // Exit if no video element found
    }

    // Fallback if video doesn't load
    video.addEventListener('error', () => {
        const videoBackground = document.querySelector('.video-background');
        if (videoBackground) {
            videoBackground.style.background = 'linear-gradient(135deg, #0a1628, #1a2642)';
        }
    });
}

// ===== CONTACT FORM =====
function initContactForm() {
    const form = document.getElementById('contactForm');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(form);

        // Show success message (you can replace this with actual form submission)
        const message = currentLang === 'ar'
            ? 'شكراً لتواصلك! سأرد عليك قريباً.'
            : 'Thank you for contacting me! I will reply soon.';

        alert(message);
        form.reset();
    });
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== SPLASH SCREEN =====
function initSplashScreen() {
    const splashScreen = document.getElementById('splashScreen');
    const mainContent = document.getElementById('mainContent');

    // Hide splash and show main content after 3 seconds
    setTimeout(() => {
        splashScreen.classList.add('hidden');
        setTimeout(() => {
            mainContent.classList.add('visible');
            splashScreen.style.display = 'none';
        }, 800); // Wait for fade out animation
    }, 3000); // 3 seconds display time
}

// ===== INITIALIZE ALL FUNCTIONS =====
function init() {
    initSplashScreen();
    initLanguageToggle();
    initMobileMenu();
    initScrollReveal();
    initStatsCounter();
    initHeaderScroll();
    initVideoBackground();
    initContactForm();
    initSmoothScroll();

    // Start typing animation
    setTimeout(typeText, 500);
}

// Wait for DOM to be ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ===== PROJECT MODALS =====
function initProjectModals() {
    const projectCards = document.querySelectorAll('.project-card');

    const projectData = {
        0: {
            titleAr: 'أتمتة مزارع الدواجن',
            titleEn: 'Poultry Farm Automation',
            descAr: 'نظام تحكم بيئي متكامل يشمل: التحكم في درجة الحرارة والرطوبة، نظام تهوية أوتوماتيكي، نظام تغذية ذكي، مراقبة عن بعد عبر SCADA',
            descEn: 'Complete environmental control system including: Temperature & humidity control, automatic ventilation, smart feeding, remote SCADA monitoring',
            tech: ['PLC Siemens S7-1200', 'SCADA WinCC', 'Temperature Sensors', 'VFD للمراوح'],
            image: 'assets/poultry.png'
        },
        1: {
            titleAr: 'لوحات تحكم المصانع',
            titleEn: 'Factory Control Panels',
            descAr: 'تصميم وتركيب لوحات كنترول احترافية لمصانع الأعلاف: دوائر القدرة، حماية الموتورات، VFD، نظام إنذار',
            descEn: 'Professional control panels for feed mills: Main power circuits, motor protection, VFD control, alarm systems',
            tech: ['Classic Control', 'VFD Delta', 'Contactors', 'Circuit Breakers'],
            image: 'assets/factory.png'
        },
        2: {
            titleAr: 'صيانة الكروت الإلكترونية',
            titleEn: 'PCB Repair Services',
            descAr: 'صيانة وإصلاح البوردات الصناعية: تشخيص الأعطال، استبدال المكونات، اختبار شامل، ضمان على الصيانة',
            descEn: 'Complex industrial board repair: Fault diagnosis, component replacement, testing, warranty',
            tech: ['Electronics Diagnostics', 'Soldering', 'Oscilloscope', 'Component Testing'],
            image: 'assets/repair.png'
        }
    };

    projectCards.forEach((card, index) => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => openModal(projectData[index]));
    });

    function openModal(project) {
        const lang = document.documentElement.getAttribute('lang');
        const title = lang === 'ar' ? project.titleAr : project.titleEn;
        const desc = lang === 'ar' ? project.descAr : project.descEn;

        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content glass-card">
                <button class="modal-close">&times;</button>
                <div class="modal-image">
                    <img src="${project.image}" alt="${title}">
                </div>
                <div class="modal-body">
                    <h2>${title}</h2>
                    <p>${desc}</p>
                    <div class="modal-tech">
                        <h3>${lang === 'ar' ? 'التقنيات:' : 'Technologies:'}</h3>
                        <div class="tech-tags">
                            ${project.tech.map(tech => `<span class="tech-tag-modal">${tech}</span>`).join('')}
                        </div>
                    </div>
                    <div class="modal-actions">
                        <a href="tel:+201092699340" class="btn btn-primary">${lang === 'ar' ? '📞 اتصل' : '📞 Call'}</a>
                        <a href="https://wa.me/201092699340" class="btn btn-secondary">${lang === 'ar' ? '💬 واتساب' : '💬 WhatsApp'}</a>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        setTimeout(() => modal.classList.add('active'), 10);

        modal.querySelector('.modal-close').addEventListener('click', () => closeModal(modal));
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal(modal);
        });
    }

    function closeModal(modal) {
        modal.classList.remove('active');
        setTimeout(() => modal.remove(), 300);
    }
}

// Initialize modals
setTimeout(initProjectModals, 500);
