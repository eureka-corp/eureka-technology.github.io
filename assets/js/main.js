/**
 * Modern Agency - Main JavaScript
 * Handles all the interactive elements of the theme
 */

document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // Navbar scroll effect and logo swap
    const navbar = document.querySelector('.navbar');
    const logoWhite = document.querySelector('.logo-white');
    const logoBlack = document.querySelector('.logo-black');
    
    // Throttle scroll event for better performance
    let isScrolling;
    window.addEventListener('scroll', function() {
        // Clear the timeout to prevent multiple executions
        window.cancelAnimationFrame(isScrolling);
        
        // Set a timeout to run after scrolling stops
        isScrolling = window.requestAnimationFrame(function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
                if (logoWhite && logoBlack) {
                    logoWhite.style.opacity = '0';
                    logoBlack.style.opacity = '1';
                }
            } else {
                navbar.classList.remove('scrolled');
                if (logoWhite && logoBlack) {
                    logoWhite.style.opacity = '1';
                    logoBlack.style.opacity = '0';
                }
            }
        });
    }, false);

    // Mobile menu functionality is handled in mobile-menu.js

    // Portfolio Filtering
    const portfolioFilter = () => {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const portfolioItems = document.querySelectorAll('.portfolio-item');
        
        // Filter portfolio items
        const filterPortfolio = (filterValue) => {
            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    // Add animation class
                    item.style.animation = 'fadeIn 0.6s ease forwards';
                } else {
                    item.style.animation = 'fadeOut 0.3s ease forwards';
                    // Hide after animation completes
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        };
        
        // Add click event to filter buttons
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all buttons
                filterBtns.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');
                // Filter portfolio items
                const filterValue = this.getAttribute('data-filter');
                filterPortfolio(filterValue);
            });
        });
        
        // Initialize with 'all' filter
        filterPortfolio('all');
    };

    // Initialize portfolio filtering when DOM is loaded
    if (document.querySelector('.portfolio-filter')) {
        portfolioFilter();
    }
    
    // Add CSS animations for portfolio items
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeOut {
            from { opacity: 1; transform: translateY(0); }
            to { opacity: 0; transform: translateY(20px); }
        }
        .portfolio-item {
            animation: fadeIn 0.6s ease forwards;
        }
    `;
    document.head.appendChild(style);

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse, {toggle: false});
                    bsCollapse.hide();
                }
            }
        });
    });

    // Back to top button
    const backToTopButton = document.querySelector('.back-to-top');
    if (backToTopButton) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        });

        backToTopButton.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Add active class to current nav item
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');
    
    function setActiveNavItem() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', setActiveNavItem);
    setActiveNavItem(); // Run once on load
    
    // Initialize tooltips and popovers
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function(popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });
    
    // Video Popup Functionality
    const videoButtons = document.querySelectorAll('.popup-video');
    
    videoButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create video container if it doesn't exist
            let videoContainer = document.querySelector('.video-popup-container');
            
            if (!videoContainer) {
                videoContainer = document.createElement('div');
                videoContainer.className = 'video-popup-container';
                videoContainer.innerHTML = `
                    <div class="video-popup-overlay"></div>
                    <div class="video-popup-content">
                        <button class="video-popup-close">&times;</button>
                        <div class="video-wrapper">
                            <iframe width="100%" height="100%" frameborder="0" allowfullscreen></iframe>
                        </div>
                    </div>
                `;
                document.body.appendChild(videoContainer);
                
                // Close on overlay click
                videoContainer.querySelector('.video-popup-overlay').addEventListener('click', closeVideoPopup);
                
                // Close on X button click
                videoContainer.querySelector('.video-popup-close').addEventListener('click', closeVideoPopup);
                
                // Close on Escape key
                document.addEventListener('keydown', function onEscKeyPress(e) {
                    if (e.key === 'Escape') {
                        closeVideoPopup();
                        document.removeEventListener('keydown', onEscKeyPress);
                    }
                });
            }
            
            // Set video source
            const videoUrl = this.getAttribute('data-video') || this.getAttribute('href');
            const videoId = getYouTubeId(videoUrl) || (videoUrl ? videoUrl.split('v=')[1] : '');
            const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&showinfo=0&autohide=1`;
            
            // Set iframe source and show popup
            const iframe = videoContainer.querySelector('iframe');
            if (iframe) {
                iframe.src = embedUrl;
                document.body.style.overflow = 'hidden';
                videoContainer.classList.add('active');
                
                // Focus on close button for better accessibility
                const closeBtn = videoContainer.querySelector('.video-popup-close');
                if (closeBtn) closeBtn.focus();
            }
        });
    });
    
    function closeVideoPopup() {
        const videoContainer = document.querySelector('.video-popup-container');
        if (videoContainer) {
            const iframe = videoContainer.querySelector('iframe');
            if (iframe) {
                // Pause video by removing src
                iframe.src = iframe.src;
            }
            videoContainer.classList.remove('active');
            document.body.style.overflow = '';
            
            // Remove the container after animation
            setTimeout(() => {
                if (videoContainer && videoContainer.parentNode) {
                    videoContainer.parentNode.removeChild(videoContainer);
                }
            }, 300);
        }
    }
    
    function getYouTubeId(url) {
        if (!url) return null;
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    }

    // Add animation on scroll
    function animateOnScroll() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.classList.add('animated');
            }
        });
    }
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Run once on load

    // Testimonial Navigation
    const testimonialNav = document.querySelectorAll('.testimonial-nav button');
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const testimonialImages = document.querySelectorAll('.testimonial-image .image-wrapper');
    
    if (testimonialNav.length > 0) {
        testimonialNav.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons and slides
                testimonialNav.forEach(btn => btn.classList.remove('active'));
                testimonialSlides.forEach(slide => slide.style.display = 'none');
                testimonialImages.forEach(img => img.style.display = 'none');
                
                // Get the testimonial number from data attribute
                const testimonialNumber = this.getAttribute('data-testimonial');
                
                // Add active class to clicked button
                this.classList.add('active');
                
                // Show corresponding testimonial content and image
                document.querySelector(`.testimonial-slide[data-testimonial="${testimonialNumber}"]`).style.display = 'block';
                document.querySelector(`.testimonial-image-${testimonialNumber}`).style.display = 'block';
                
                // Add fade-in animation
                const activeSlide = document.querySelector(`.testimonial-slide[data-testimonial="${testimonialNumber}"]`);
                const activeImage = document.querySelector(`.testimonial-image-${testimonialNumber}`);
                
                activeSlide.style.animation = 'fadeIn 0.5s ease-in-out';
                activeImage.style.animation = 'fadeIn 0.5s ease-in-out';
                
                // Remove animation after it completes
                setTimeout(() => {
                    activeSlide.style.animation = '';
                    activeImage.style.animation = '';
                }, 500);
            });
        });
        
        // Auto-rotate testimonials every 5 seconds
        let currentTestimonial = 1;
        const totalTestimonials = testimonialNav.length;
        
        setInterval(() => {
            currentTestimonial = currentTestimonial % totalTestimonials + 1;
            document.querySelector(`.testimonial-nav button[data-testimonial="${currentTestimonial}"]`).click();
        }, 5000);
    }
    
    // Form validation
    const forms = document.querySelectorAll('.needs-validation');
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });

    // Lazy loading images
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img.lazy');
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    } else {
        // Fallback for browsers that don't support lazy loading
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
        document.body.appendChild(script);
    }
});

// Preloader
window.addEventListener('load', function() {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.transition = 'opacity 0.5s ease';
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});

// Debounce function for performance
function debounce(func, wait = 20, immediate = true) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}
