// ============================================
// MODERN INTERACTIVE FEATURES
// ============================================

class ModernWeddingApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupParallax();
        this.setupScrollAnimations();
        this.setupMobileMenu();
        this.setupNavbarScroll();
        this.setupFloatingElements();
        this.setupMouseFollower();
        this.setupFullpageScroll();
    }

    // ============ PARALLAX SCROLLING ============
    setupParallax() {
        const parallaxElements = document.querySelectorAll('.parallax');

        window.addEventListener('scroll', () => {
            parallaxElements.forEach(element => {
                const scrollPosition = window.scrollY;
                const elementPosition = element.offsetTop;
                const distance = scrollPosition - elementPosition;

                element.style.backgroundPosition = `center ${distance * 0.5}px`;
                element.style.transform = `translateY(${distance * 0.3}px)`;
            });
        }, { passive: true });
    }

    // ============ SCROLL TRIGGERED ANIMATIONS ============
    setupScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const animation = entry.target.dataset.animation;
                    if (animation) {
                        entry.target.classList.add(animation);
                    } else {
                        entry.target.classList.add('slide-up');
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        });

        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observer.observe(el);
        });
    }

    // ============ MOBILE MENU TOGGLE ============
    setupMobileMenu() {
        const mobileToggle = document.getElementById('mobileToggle');
        const navMenu = document.querySelector('.nav-menu');

        if (mobileToggle) {
            mobileToggle.addEventListener('click', () => {
                mobileToggle.classList.toggle('active');
                navMenu.classList.toggle('active');
            });

            // Close menu saat link diklik
            navMenu.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    mobileToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });
        }
    }

    // ============ NAVBAR SCROLL EFFECT ============
    setupNavbarScroll() {
        const navbar = document.querySelector('.navbar');
        let lastScrollTop = 0;

        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;

            if (scrollTop > 100) {
                navbar.style.backdropFilter = 'blur(15px)';
                navbar.style.background = 'rgba(196, 30, 58, 0.95)';
            } else {
                navbar.style.backdropFilter = 'blur(10px)';
                navbar.style.background = 'rgba(196, 30, 58, 0.9)';
            }

            lastScrollTop = scrollTop;
        }, { passive: true });
    }

    // ============ FLOATING BACKGROUND ELEMENTS ============
    setupFloatingElements() {
        const floatingElements = document.querySelectorAll('.animated-bg-1, .animated-bg-2, .animated-bg-3');

        window.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;

            floatingElements.forEach((element, index) => {
                const speed = (index + 1) * 10;
                element.style.transform = `translate(${mouseX * speed}px, ${mouseY * speed}px)`;
            });
        }, { passive: true });
    }

    // ============ MOUSE FOLLOWER CURSOR ============
    setupMouseFollower() {
        const cursor = document.querySelector('.cursor');
        if (!cursor) return;

        const mouseX = { value: 0 };
        const mouseY = { value: 0 };
        let posX = 0;
        let posY = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX.value = e.clientX;
            mouseY.value = e.clientY;
        });

        function animateCursor() {
            posX += (mouseX.value - posX) * 0.1;
            posY += (mouseY.value - posY) * 0.1;

            cursor.style.left = posX + 'px';
            cursor.style.top = posY + 'px';

            requestAnimationFrame(animateCursor);
        }

        animateCursor();
    }

    // ============ FULLPAGE SCROLL EFFECT ============
    setupFullpageScroll() {
        let isScrolling = false;
        const sections = document.querySelectorAll('section');

        document.addEventListener('wheel', (e) => {
            if (isScrolling) {
                e.preventDefault();
                return;
            }

            // Smooth scrolling dengan snap
            if (Math.abs(e.deltaY) > 50) {
                isScrolling = true;
                setTimeout(() => {
                    isScrolling = false;
                }, 1000);
            }
        }, { passive: false });
    }

    // ============ TEXT REVEAL ANIMATION ============
    revealText(element) {
        const text = element.textContent;
        let index = 0;

        element.textContent = '';

        const interval = setInterval(() => {
            if (index < text.length) {
                element.textContent += text[index];
                index++;
            } else {
                clearInterval(interval);
            }
        }, 50);
    }

    // ============ COUNT UP ANIMATION ============
    countUp(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const counter = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(counter);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }

    // ============ ACTIVE LINK HIGHLIGHT ============
    setupActiveLinkHighlight() {
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('section');

        window.addEventListener('scroll', () => {
            let current = '';

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;

                if (scrollY >= sectionTop - 200) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        }, { passive: true });
    }

    // ============ SMOOTH SCROLL TO ANCHOR ============
    setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// ============ SCROLL REVEAL ============
class ScrollReveal {
    constructor() {
        this.observerConfig = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        
        this.setupObserver();
    }

    setupObserver() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.reveal(entry.target);
                }
            });
        }, this.observerConfig);

        document.querySelectorAll('.animate-on-scroll, .story-item, .acara-card, .hadiah-item').forEach(el => {
            this.observer.observe(el);
        });
    }

    reveal(element) {
        element.classList.add('revealed');
        element.style.animation = 'slideUp 0.8s ease-out forwards';
        this.observer.unobserve(element);
    }
}

// ============ PARALLAX BACKGROUND ============
class ParallaxBackground {
    constructor() {
        this.setupAnimatedBg();
    }

    setupAnimatedBg() {
        const animatedBgs = document.querySelectorAll('.animated-bg-1, .animated-bg-2, .animated-bg-3');

        window.addEventListener('scroll', () => {
            animatedBgs.forEach((bg, index) => {
                const speed = 1 + (index * 0.1);
                bg.style.transform = `translateY(${window.scrollY * speed * 0.1}px)`;
            });
        }, { passive: true });
    }
}

// ============ POPUP NOTIFICATION ============
class Notification {
    static show(message, type = 'info', duration = 3000) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 10);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, duration);
    }
}

// ============ LAZY LOADING IMAGES ============
class LazyLoadImages {
    constructor() {
        this.setupLazyLoad();
    }

    setupLazyLoad() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            observer.observe(img);
        });
    }
}

// ============ CUSTOM CURSOR ============
class CustomCursor {
    constructor() {
        this.initCursor();
    }

    initCursor() {
        const cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        document.body.appendChild(cursor);

        let mouseX = 0;
        let mouseY = 0;
        let cursorX = 0;
        let cursorY = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        const animate = () => {
            cursorX += (mouseX - cursorX) * 0.2;
            cursorY += (mouseY - cursorY) * 0.2;

            cursor.style.left = cursorX + 'px';
            cursor.style.top = cursorY + 'px';

            requestAnimationFrame(animate);
        };

        animate();

        // Hover effect
        document.querySelectorAll('a, button').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('active');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('active');
            });
        });
    }
}

// ============ INIT APP ============
document.addEventListener('DOMContentLoaded', () => {
    // Initialize modern features
    const app = new ModernWeddingApp();
    const scrollReveal = new ScrollReveal();
    const parallaxBg = new ParallaxBackground();
    const lazyLoad = new LazyLoadImages();
    const customCursor = new CustomCursor();

    // Setup additional features
    app.setupActiveLinkHighlight();
    app.setupSmoothScroll();

    console.log('%c🎊 Modern Wedding Invitation Loaded 🎊', 
        'color: #c41e3a; font-size: 20px; font-weight: bold;');
});

// ============ PAGE VISIBILITY CHANGES ============
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('Tab adalah background - animasi di-pause');
    } else {
        console.log('Tab kembali aktif - animasi di-resume');
    }
});

// ============ RESIZE HANDLER ============
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        console.log('Window resized:', window.innerWidth, 'x', window.innerHeight);
    }, 250);
});
