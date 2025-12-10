// ==========================================
// MINIMALIST BLACK & WHITE - JavaScript
// Clean & Professional Portfolio
// ==========================================

// Initialize EmailJS
(function () {
    emailjs.init("YOUR_PUBLIC_KEY");
})();

// ==========================================
// SMOOTH SCROLL & NAVIGATION
// ==========================================
class Navigation {
    constructor() {
        this.nav = document.getElementById('nav');
        this.navToggle = document.getElementById('navToggle');
        this.navLinks = document.getElementById('navLinks');
        this.links = document.querySelectorAll('.nav-link');

        this.init();
    }

    init() {
        // Scroll effects
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                this.nav.classList.add('scrolled');
            } else {
                this.nav.classList.remove('scrolled');
            }

            this.updateActiveLink();
        });

        // Smooth scroll
        this.links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    this.navLinks.classList.remove('active');
                }
            });
        });

        // Mobile toggle
        if (this.navToggle) {
            this.navToggle.addEventListener('click', () => {
                this.navLinks.classList.toggle('active');
            });
        }
    }

    updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                this.links.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
}

// ==========================================
// COUNTER ANIMATION
// ==========================================
class CounterAnimation {
    constructor() {
        this.counters = document.querySelectorAll('.stat-value');
        this.animated = new Set();

        this.setupObserver();
    }

    setupObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.animated.has(entry.target)) {
                    this.animate(entry.target);
                    this.animated.add(entry.target);
                }
            });
        }, { threshold: 0.5 });

        this.counters.forEach(counter => observer.observe(counter));
    }

    animate(element) {
        const target = parseFloat(element.getAttribute('data-count'));
        const duration = 1500;
        const startTime = performance.now();

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            const current = target * eased;
            element.textContent = target % 1 !== 0 ? current.toFixed(1) : Math.floor(current);

            if (progress < 1) requestAnimationFrame(update);
        };

        requestAnimationFrame(update);
    }
}

// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================
class ScrollReveal {
    constructor() {
        this.elements = document.querySelectorAll('.experience-item, .project-card, .skill-group');
        this.setupObserver();
    }

    setupObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        this.elements.forEach((el, i) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${i * 0.1}s`;
            observer.observe(el);
        });
    }
}

// ==========================================
// CONTACT FORM
// ==========================================
class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        if (this.form) this.init();
    }

    init() {
        this.form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const formData = new FormData(this.form);
            const data = Object.fromEntries(formData);

            if (!data.name || !data.email || !data.subject || !data.message) {
                this.notify('Please fill in all fields', 'error');
                return;
            }

            const btn = this.form.querySelector('button[type="submit"]');
            const original = btn.textContent;
            btn.textContent = 'Sending...';
            btn.disabled = true;

            try {
                // Simulate send (replace with actual EmailJS call)
                await new Promise(r => setTimeout(r, 1000));
                this.notify('Message sent successfully!', 'success');
                this.form.reset();
            } catch (error) {
                this.notify('Failed to send. Please try again.', 'error');
            }

            btn.textContent = original;
            btn.disabled = false;
        });
    }

    notify(message, type) {
        const notification = document.getElementById('notification');
        if (notification) {
            notification.textContent = message;
            notification.className = `notification ${type} show`;
            setTimeout(() => notification.classList.remove('show'), 4000);
        }
    }
}

// ==========================================
// RESUME MODAL
// ==========================================
class ResumeModal {
    constructor() {
        this.modal = document.getElementById('resumeModal');
        this.openBtn = document.getElementById('viewResumeBtn');
        this.closeBtn = document.getElementById('closeModalBtn');
        this.downloadBtn = document.getElementById('downloadResumeBtn');
        this.iframe = document.getElementById('resumeViewer');

        this.init();
    }

    init() {
        if (this.openBtn) {
            this.openBtn.addEventListener('click', () => this.open());
        }

        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => this.close());
        }

        if (this.downloadBtn) {
            this.downloadBtn.addEventListener('click', () => this.download());
        }

        if (this.modal) {
            this.modal.addEventListener('click', (e) => {
                if (e.target === this.modal) this.close();
            });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.close();
        });
    }

    open() {
        if (this.modal && this.iframe) {
            document.body.style.overflow = 'hidden';
            this.modal.classList.add('active');
            this.iframe.src = 'Harry_Zhao_Resume_2025.pdf';
        }
    }

    close() {
        if (this.modal) {
            document.body.style.overflow = '';
            this.modal.classList.remove('active');
        }
    }

    download() {
        const link = document.createElement('a');
        link.href = 'Harry_Zhao_Resume_2025.pdf';
        link.download = 'Harry_Zhao_Resume_2025.pdf';
        link.click();
    }
}

// ==========================================
// INITIALIZE
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    new Navigation();
    new CounterAnimation();
    new ScrollReveal();
    new ContactForm();
    new ResumeModal();

    console.log('✨ Minimalist Portfolio Initialized');
});
