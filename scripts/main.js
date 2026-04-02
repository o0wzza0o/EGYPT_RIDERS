document.addEventListener('DOMContentLoaded', () => {

    // Parallax Effect for Hero
    const hero = document.querySelector('.hero');
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        if (hero) {
            hero.style.backgroundPositionY = -(scrolled * 0.5) + 'px';
        }
    });

    // Intersection Observer for Fade In
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                // Don't unobserve if we want it to trigger only when "on it" (optional, but usually "appear once" is better for UX. 
                // However, user said "doesn't show unless I am on it", which could imply toggling. 
                // For a "separator", let's make it strict: add class when in view.
                entry.target.classList.add('in-view');
            } else {
                // If we want it to disappear when leaving, uncomment active-state logic
                // entry.target.classList.remove('in-view');
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        observer.observe(el);
    });

    // Specific Observer for Section Dividers/Glow
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('section-active');
            } else {
                entry.target.classList.remove('section-active');
            }
        });
    }, { threshold: 0.2, rootMargin: "-10% 0px -10% 0px" }); // Triggers when 20% visible, with some margin

    document.querySelectorAll('.section').forEach(sec => {
        sectionObserver.observe(sec);
    });
});
