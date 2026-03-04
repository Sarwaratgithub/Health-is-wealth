document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if(menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            // Ideally toggle a class for a sliding menu, for now simple toggle
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'rgba(5, 5, 5, 0.95)';
                navLinks.style.padding = '20px 0';
                navLinks.style.textAlign = 'center';
            }
        });
    }

    // Scroll Animations using Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initial load animation for hero elements
    setTimeout(() => {
        document.querySelectorAll('.hero-content .reveal-up').forEach(el => {
            el.classList.add('active');
        });
    }, 100);

    // Observe all reveal elements
    const revealElements = document.querySelectorAll('.reveal-up:not(.hero-content .reveal-up), .reveal-left, .reveal-right');
    revealElements.forEach(el => observer.observe(el));
});
