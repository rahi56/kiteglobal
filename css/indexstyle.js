// style/indexstyle.js

(function () {
    "use strict";

    // Navbar scroll effect – adds slight shadow when scrolled
    // In style/indexstyle.js, modify the scroll event:
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            navbar.style.background = 'rgba(255,255,255,0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
            navbar.classList.add('scrolled');
        } else {
            navbar.style.background = 'rgba(255,255,255,0.85)';
            navbar.style.boxShadow = '0 8px 32px rgba(0,20,50,0.08)';
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === "#" || href === "") return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Scroll down button from services hero
    const scrollDownBtn = document.getElementById('scrollDown');
    if (scrollDownBtn) {
        scrollDownBtn.addEventListener('click', () => {
            const grid = document.getElementById('services-grid');
            if (grid) grid.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Consultancy button scroll to contact section
    const consultBtn = document.querySelector('.btn-consultancy');
    if (consultBtn) {
        consultBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const contactSection = document.querySelector('.contact-modern');
            if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // === CAROUSEL CAPTION ANIMATION FIX ===
    const carousel = document.getElementById('mainCarousel');
    if (carousel) {
        // 1. Force animation on the initially active slide
        const activeCaption = document.querySelector('.carousel-item.active .premium-caption');
        if (activeCaption) {
            activeCaption.style.animation = 'none';
            activeCaption.offsetHeight; // reflow
            activeCaption.style.animation = 'fadeUpClassic 0.8s ease-out forwards';
        }

        // 3. Listen to slide change event and re-trigger animation
        carousel.addEventListener('slide.bs.carousel', function (event) {
            const nextSlide = event.relatedTarget;
            const caption = nextSlide.querySelector('.premium-caption');
            if (caption) {
                caption.style.animation = 'none';
                caption.offsetHeight;
                caption.style.animation = 'fadeUpClassic 0.8s ease-out forwards';
            }
        });
    }

    // Mobile navbar auto-close after link click (better UX)
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarCollapse = document.getElementById('navbarNav');
    if (navbarCollapse) {
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth < 992 && navbarCollapse.classList.contains('show')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                    if (bsCollapse) bsCollapse.hide();
                }
            });
        });
    }

})();