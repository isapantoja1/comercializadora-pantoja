document.addEventListener('DOMContentLoaded', () => {
    // Fade IN on scroll Setup
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const targets = document.querySelectorAll('.fade-in');
    targets.forEach(target => {
        observer.observe(target);
    });
    
    // Header shadow on scroll
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if(window.scrollY > 50) {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = 'none';
        }
    });

    // WhatsApp Modal Logic
    const waOverlay = document.getElementById('waModalOverlay');
    const waTriggers = document.querySelectorAll('.open-wa-modal');
    const waClose = document.getElementById('closeWaModal');

    if (waOverlay) {
        waTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                waOverlay.classList.add('active');
            });
        });

        waClose.addEventListener('click', () => {
            waOverlay.classList.remove('active');
        });

        waOverlay.addEventListener('click', (e) => {
            if (e.target === waOverlay) {
                waOverlay.classList.remove('active');
            }
        });
    }

    // Vehicle Navigation Logic
    const tabs = document.querySelectorAll('.tab-btn');
    const products = document.querySelectorAll('.product-card');

    if(tabs.length > 0) {
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // Remove active class from all
                tabs.forEach(t => t.classList.remove('active'));
                // Add active to clicked
                tab.classList.add('active');

                const filter = tab.getAttribute('data-filter');

                products.forEach(product => {
                    if (filter === 'all' || product.getAttribute('data-vehicle') === filter) {
                        product.style.display = 'flex';
                    } else {
                        product.style.display = 'none';
                    }
                });
            });
        });
    }
});
