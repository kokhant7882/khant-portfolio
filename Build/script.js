document.addEventListener('DOMContentLoaded', () => {

    // --- DOM Elements ---
    const siteHeader = document.getElementById('site-header');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileNavigationDrawer = document.getElementById('mobile-navigation-drawer');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    
    // Lightbox Elements
    const projectCards = document.querySelectorAll('.project-card');
    const lightboxModal = document.getElementById('project-lightbox');
    const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
    const lightboxZoomImg = document.getElementById('lightbox-zoom-img');
    const lightboxTitleText = document.getElementById('lightbox-title-text');
    const lightboxDescText = document.getElementById('lightbox-desc-text');
    
    // Scroll Button
    const heroScrollBtn = document.getElementById('hero-scroll-btn');

    // --- Header Shrink Effect on Scroll ---
    const handleHeaderScroll = () => {
        if (window.scrollY > 50) {
            siteHeader.classList.add('shrink');
        } else {
            siteHeader.classList.remove('shrink');
        }
    };
    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll(); // Call once initially

    // --- Mobile Menu Toggle ---
    const toggleMobileMenu = () => {
        const isOpen = mobileNavigationDrawer.classList.contains('open');
        if (isOpen) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    };

    const openMobileMenu = () => {
        mobileNavigationDrawer.classList.add('open');
        mobileMenuToggle.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock scrolling
    };

    const closeMobileMenu = () => {
        mobileNavigationDrawer.classList.remove('open');
        mobileMenuToggle.classList.remove('active');
        document.body.style.overflow = ''; // Unlock scrolling
    };

    mobileMenuToggle.addEventListener('click', toggleMobileMenu);

    // Close mobile menu when a link is clicked
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    // --- Scrollspy: Highlight Active Nav Link ---
    const scrollspyOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the active view area
        threshold: 0
    };

    const scrollspyCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                
                // Desktop navbar
                navLinks.forEach(link => {
                    const href = link.getAttribute('href').substring(1);
                    if (href === sectionId) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });

                // Mobile drawer active status
                mobileNavLinks.forEach(link => {
                    const href = link.getAttribute('href').substring(1);
                    if (href === sectionId) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    };

    const scrollspyObserver = new IntersectionObserver(scrollspyCallback, scrollspyOptions);
    sections.forEach(section => scrollspyObserver.observe(section));


    // --- High-Performance Scroll-Triggered Reveal Animations (60fps) ---
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Unobserve since we only want to animate once for performance
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserverOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px', // Reveal slightly before the element enters viewport
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealObserverOptions);
    
    // Select elements to reveal
    const revealElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-child');
    revealElements.forEach(el => revealObserver.observe(el));


    // --- Lightbox Modal Functionality ---
    const openLightbox = (card) => {
        const title = card.getAttribute('data-title');
        const desc = card.getAttribute('data-desc');
        const imgEl = card.querySelector('.project-img');
        const imgSrc = imgEl.getAttribute('src');
        const imgAlt = imgEl.getAttribute('alt');

        // Set Lightbox Content
        lightboxZoomImg.setAttribute('src', imgSrc);
        lightboxZoomImg.setAttribute('alt', imgAlt);
        lightboxTitleText.textContent = title;
        lightboxDescText.textContent = desc;

        // Open Modal
        lightboxModal.classList.add('open');
        lightboxModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Stop scrolling
    };

    const closeLightbox = () => {
        lightboxModal.classList.remove('open');
        lightboxModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Resume scrolling
        
        // Clear src after fade transition completes to avoid flickering next time
        setTimeout(() => {
            if (!lightboxModal.classList.contains('open')) {
                lightboxZoomImg.setAttribute('src', '');
            }
        }, 400);
    };

    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            openLightbox(card);
        });
    });

    lightboxCloseBtn.addEventListener('click', closeLightbox);
    
    // Close on background click
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            closeLightbox();
        }
    });

    // Close on Escape key press
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightboxModal.classList.contains('open')) {
            closeLightbox();
        }
    });

    // --- Hero Scroll Button ---
    if (heroScrollBtn) {
        heroScrollBtn.addEventListener('click', () => {
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
                aboutSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // --- Dynamic Package Selection & Contact Autofill ---
    const serviceButtons = document.querySelectorAll('[data-package]');
    const telegramLink = document.getElementById('contact-link-telegram');
    const emailLink = document.getElementById('contact-link-email');
    
    if (telegramLink && emailLink) {
        const originalTelegramHref = telegramLink.getAttribute('href');
        const originalEmailHref = emailLink.getAttribute('href');
        
        serviceButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                
                const packageKey = btn.getAttribute('data-package');
                let packageName = '';
                let packagePrice = '';
                
                if (packageKey === 'starter') {
                    packageName = 'Starter Pack';
                    packagePrice = '30,000 MMK';
                } else if (packageKey === 'pro') {
                    packageName = 'Pro Elite Pack';
                    packagePrice = '55,000 MMK';
                } else if (packageKey === 'legendary') {
                    packageName = 'Legendary Pack';
                    packagePrice = '300,000 MMK';
                }
                
                // Prefill Telegram link
                const tgText = encodeURIComponent(`Hi Khant! I'm interested in ordering your ${packageName} (${packagePrice}).`);
                telegramLink.setAttribute('href', `${originalTelegramHref}?text=${tgText}`);
                telegramLink.classList.add('pulse-highlight');
                
                // Prefill Email link
                const emailSubject = encodeURIComponent(`Order Inquiry: ${packageName}`);
                const emailBody = encodeURIComponent(`Hi Khant,\n\nI saw your portfolio and would like to order the ${packageName} (${packagePrice}). Please let me know the next steps.`);
                emailLink.setAttribute('href', `${originalEmailHref}?subject=${emailSubject}&body=${emailBody}`);
                emailLink.classList.add('pulse-highlight');
                
                // Scroll to contact section
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                }
                
                // Clear highlights after 6 seconds
                setTimeout(() => {
                    telegramLink.classList.remove('pulse-highlight');
                    emailLink.classList.remove('pulse-highlight');
                }, 6000);
            });
        });
    }
});
