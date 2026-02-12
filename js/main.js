
document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            // Animate hamburger icon (optional enhancement)
        });
    }

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-lg', 'bg-white/95');
            navbar.classList.remove('bg-white/90');
        } else {
            navbar.classList.remove('shadow-lg', 'bg-white/95');
            navbar.classList.add('bg-white/90');
        }
    });

    // Intersection Observer for Fade-in Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
                entry.target.classList.remove('opacity-0'); // Ensure element becomes visible
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Select all elements to animate (add 'opacity-0' class in HTML to elements you want to animate)
    // For this demo, let's just animate the featured products on scroll
    const productCards = document.querySelectorAll('.group');
    productCards.forEach(card => {
        card.classList.add('opacity-0', 'transition-opacity', 'duration-1000'); // helper classes
        observer.observe(card);
    });

    // Helper function for form handling
    const handleFormSubmit = (formId, successMessage) => {
        const form = document.getElementById(formId);
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                // Simulate sending data
                const submitBtn = form.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerText;
                
                submitBtn.disabled = true;
                submitBtn.innerText = 'Sending...';

                setTimeout(() => {
                    alert(successMessage);
                    form.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerText = originalText;
                }, 1500);
            });
        }
    };

    // Handle Forms
    handleFormSubmit('contact-form', 'Thank you for your message! We will get back to you shortly.');
    handleFormSubmit('custom-order-form', 'Your custom request has been received! Our artisans will review it and contact you soon.');

});
