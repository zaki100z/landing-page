window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenu.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });
    
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
        });
    });
    function setupScroll() {
        const leftButton = document.querySelector('.scroll-button.left');
        const rightButton = document.querySelector('.scroll-button.right');
        const testimonialsGrid = document.querySelector('.testimonials-grid');
        const testimonialCards = document.querySelectorAll('.testimonial-card');
        const testimonialsWrapper = document.querySelector('.testimonials-wrapper');

        if (window.innerWidth > 992) { 
            const cardWidth = testimonialCards[0].offsetWidth;
            const gap = 15; 
            const visibleCards = 3; 
            const totalVisibleWidth = (cardWidth + gap) * visibleCards - gap; 
            const scrollDistance = cardWidth + gap; 

            testimonialsWrapper.style.width = `${totalVisibleWidth}px`;
            testimonialsWrapper.style.margin = '0 auto';

            leftButton.replaceWith(leftButton.cloneNode(true));
            rightButton.replaceWith(rightButton.cloneNode(true));
            const newLeftButton = document.querySelector('.scroll-button.left');
            const newRightButton = document.querySelector('.scroll-button.right');

            newLeftButton.addEventListener('click', function() {
                testimonialsGrid.scrollLeft -= scrollDistance;
                if (testimonialsGrid.scrollLeft < 0) testimonialsGrid.scrollLeft = 0;
            });

            newRightButton.addEventListener('click', function() {
                testimonialsGrid.scrollLeft += scrollDistance;
                const maxScroll = testimonialsGrid.scrollWidth - testimonialsGrid.clientWidth;
                if (testimonialsGrid.scrollLeft > maxScroll) testimonialsGrid.scrollLeft = maxScroll;
            });
        } else {
            testimonialsWrapper.style.width = '100%';
            testimonialsWrapper.style.margin = '0';
        }
    }

    setupScroll();
    window.addEventListener('resize', debounce(setupScroll, 250));

    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
});