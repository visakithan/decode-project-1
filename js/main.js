document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('nav-toggle');
    const mainNav = document.getElementById('main-nav');
    
    if (!navToggle || !mainNav) return;

    const toggleMenu = (expand) => {
        const isExpanded = expand !== undefined ? expand : navToggle.getAttribute('aria-expanded') !== 'true';
        navToggle.setAttribute('aria-expanded', isExpanded);
        mainNav.classList.toggle('active', isExpanded);
    };

    navToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMenu();
    });

    document.addEventListener('click', (e) => {
        if (navToggle.getAttribute('aria-expanded') === 'true' && !mainNav.contains(e.target) && !navToggle.contains(e.target)) {
            toggleMenu(false);
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
            toggleMenu(false);
            navToggle.focus();
        }
    });
});
