// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Form submission handling
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Simulate form submission
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                alert('Thank you for your message! We\'ll get back to you soon.');
                this.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 2000);
        });
    }

    // CTA button interactions
    const ctaButtons = document.querySelectorAll('.btn-primary, .cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Add ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Demo button functionality
    const demoButtons = document.querySelectorAll('.btn-demo, .btn-secondary');
    demoButtons.forEach(button => {
        button.addEventListener('click', function() {
            openDemoModal();
        });
    });

    // Demo form submission
    const demoForm = document.getElementById('demoForm');
    if (demoForm) {
        demoForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleDemoSubmission();
        });
    }

    // Set minimum date to today
    const dateInput = document.getElementById('demoDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }

    // Language toggle functionality
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(button => {
        button.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            switchLanguage(lang);
            
            // Update active state
            langButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });
});

// Schedule Demo function
function scheduleDemo() {
    // Scroll to contact section
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
        const offsetTop = contactSection.offsetTop - 80; // Account for fixed navbar
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        
        // Highlight the demo button in contact section
        setTimeout(() => {
            const demoButton = document.querySelector('.btn-demo');
            if (demoButton) {
                demoButton.style.background = '#05c490';
                demoButton.style.transform = 'scale(1.05)';
                demoButton.style.boxShadow = '0 5px 15px rgba(6, 214, 160, 0.3)';
                
                // Reset after 2 seconds
                setTimeout(() => {
                    demoButton.style.background = '#06d6a0';
                    demoButton.style.transform = 'scale(1)';
                    demoButton.style.boxShadow = 'none';
                }, 2000);
            }
        }, 500);
    }
}

// Scroll to Contact function
function scrollToContact(source = 'nav') {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
        const offsetTop = contactSection.offsetTop - 80; // Account for fixed navbar
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        
        // Highlight the contact form based on source
        setTimeout(() => {
            if (source === 'hero') {
                // Highlight the contact form
                const contactForm = document.querySelector('.contact-form');
                if (contactForm) {
                    contactForm.style.border = '2px solid #8b5cf6';
                    contactForm.style.boxShadow = '0 0 20px rgba(139, 92, 246, 0.3)';
                    
                    // Reset after 3 seconds
                    setTimeout(() => {
                        contactForm.style.border = 'none';
                        contactForm.style.boxShadow = 'none';
                    }, 3000);
                }
            } else {
                // Highlight the contact section title
                const contactTitle = document.querySelector('.contact-title');
                if (contactTitle) {
                    contactTitle.style.color = '#8b5cf6';
                    contactTitle.style.transform = 'scale(1.05)';
                    
                    // Reset after 2 seconds
                    setTimeout(() => {
                        contactTitle.style.color = 'white';
                        contactTitle.style.transform = 'scale(1)';
                    }, 2000);
                }
            }
        }, 500);
    }
}

// Alternative: Quick Start Modal (for future implementation)
function showQuickStartModal() {
    // This could be implemented as a modal popup
    alert('Quick Start Modal - Coming Soon!\n\nThis will include:\n• Business type selection\n• Social media goals\n• Quick contact form\n• Immediate demo scheduling');
}

// Alternative: WhatsApp Integration
function openWhatsApp() {
    const message = encodeURIComponent("Hi! I'm interested in your AI Social Bot service. Can you tell me more about how it works?");
    const whatsappUrl = `https://wa.me/15551234567?text=${message}`;
    window.open(whatsappUrl, '_blank');
}

// Alternative: Email Integration
function openEmail() {
    const subject = encodeURIComponent("Interest in AI Social Bot Service");
    const body = encodeURIComponent("Hi,\n\nI'm interested in learning more about your AI Social Bot service. Could you please provide more information about:\n\n• Pricing\n• Features\n• Demo availability\n\nThank you!");
    const emailUrl = `mailto:contact@atlasgenai.gr?subject=${subject}&body=${body}`;
    window.open(emailUrl);
}

// Demo Modal Functions
function openDemoModal() {
    const modal = document.getElementById('demoModal');
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
}

function closeDemoModal() {
    const modal = document.getElementById('demoModal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto'; // Restore scrolling
    }
}

function handleDemoSubmission() {
    const form = document.getElementById('demoForm');
    const formData = new FormData(form);
    
    // Collect form data
    const demoData = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        businessName: formData.get('businessName'),
        industry: formData.get('industry'),
        goals: formData.get('goals'),
        preferredDate: formData.get('preferredDate'),
        preferredTime: formData.get('preferredTime'),
    platforms: formData.getAll('platforms')
    };
    
    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Scheduling...';
    submitButton.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Show success message
        alert(`Demo Scheduled Successfully!\n\nThank you ${demoData.firstName}, we've received your demo request for ${demoData.preferredDate} at ${demoData.preferredTime}.\n\nWe'll send you a confirmation email shortly with meeting details.`);
        
        // Reset form
        form.reset();
        closeDemoModal();
        
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        // In a real implementation, you would send this data to your backend
        console.log('Demo Request Data:', demoData);
    }, 2000);
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('demoModal');
    if (event.target === modal) {
        closeDemoModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeDemoModal();
        closeImageModal();
    }
});

// Ensure Cancel buttons close the demo modal even if inline handlers fail
document.addEventListener('DOMContentLoaded', function() {
    try {
        const cancelButtons = document.querySelectorAll('.modal-cancel');
        cancelButtons.forEach(btn => {
            btn.addEventListener('click', function(e) {
                // prevent default in case button is inside a form
                e.preventDefault();
                if (typeof closeDemoModal === 'function') closeDemoModal();
            });
        });
    } catch (err) {
        // fail silently - this is a defensive measure
        console.warn('Modal cancel listener setup failed', err);
    }
});

// Image Modal Functions
function openImageModal(imageSrc, imageAlt) {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    
    modalImage.src = imageSrc;
    modalImage.alt = imageAlt;
    modalCaption.textContent = imageAlt;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeImageModal() {
    const modal = document.getElementById('imageModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Close image modal when clicking outside the image
document.getElementById('imageModal').addEventListener('click', function(event) {
    if (event.target === this) {
        closeImageModal();
    }
});

// Language switching function
function switchLanguage(lang) {
    const elements = document.querySelectorAll('[data-en][data-el]');
    
    elements.forEach(element => {
        if (lang === 'el') {
            element.textContent = element.getAttribute('data-el');
        } else {
            element.textContent = element.getAttribute('data-en');
        }
    });
    
    // Handle placeholder translations
    const inputs = document.querySelectorAll('input[data-en-placeholder][data-el-placeholder], textarea[data-en-placeholder][data-el-placeholder]');
    inputs.forEach(input => {
        if (lang === 'el') {
            input.placeholder = input.getAttribute('data-el-placeholder');
        } else {
            input.placeholder = input.getAttribute('data-en-placeholder');
        }
    });
    
    // Handle select option translations
    const selectOptions = document.querySelectorAll('option[data-en][data-el]');
    selectOptions.forEach(option => {
        if (lang === 'el') {
            option.textContent = option.getAttribute('data-el');
        } else {
            option.textContent = option.getAttribute('data-en');
        }
    });
    
    // Handle checkbox label translations
    const checkboxLabels = document.querySelectorAll('.checkbox-label span[data-en][data-el]');
    checkboxLabels.forEach(label => {
        if (lang === 'el') {
            label.textContent = label.getAttribute('data-el');
        } else {
            label.textContent = label.getAttribute('data-en');
        }
    });
    
    // Store language preference
    localStorage.setItem('preferred-language', lang);
    
    // Update document language
    document.documentElement.lang = lang;
}

// Load saved language preference
document.addEventListener('DOMContentLoaded', function() {
    const savedLang = localStorage.getItem('preferred-language') || 'en';
    switchLanguage(savedLang);
    
    // Update active button
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === savedLang) {
            btn.classList.add('active');
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
const animatedElements = document.querySelectorAll('.feature-card, .step, .hero-content, .hero-visual');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Parallax effect for hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual) {
        heroVisual.style.transform = `translateY(${scrolled * 0.1}px)`;
    }
});

// Mobile menu toggle (if needed for future mobile navigation)
const createMobileMenu = () => {
    const navContainer = document.querySelector('.nav-container');
    const navMenu = document.querySelector('.nav-menu');
    
    if (window.innerWidth <= 768 && !document.querySelector('.mobile-menu-toggle')) {
        const mobileToggle = document.createElement('button');
        mobileToggle.className = 'mobile-menu-toggle';
        mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
        mobileToggle.style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            display: block;
        `;
        
        navContainer.appendChild(mobileToggle);
        
        mobileToggle.addEventListener('click', () => {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        });
    }
};

// Initialize mobile menu
createMobileMenu();
window.addEventListener('resize', createMobileMenu);

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .btn-primary, .cta-button, .btn-demo {
        position: relative;
        overflow: hidden;
    }
    
    @media (max-width: 768px) {
        .nav-menu {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(10, 10, 10, 0.98);
            flex-direction: column;
            padding: 1rem;
            border-top: 1px solid #333;
        }
        
        .nav-menu.show {
            display: flex;
        }
    }
`;
document.head.appendChild(style);

// Utility functions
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

// Support email prompt function
function promptSupportEmail(event) {
    event.preventDefault();
    const email = prompt('Please enter your email address for support:');
    if (email && email.trim()) {
        // Create mailto link and open it
        window.location.href = `mailto:contact@atlasgenai.gr?subject=Support Request&body=Email: ${encodeURIComponent(email)}%0A%0APlease describe your issue below:%0A`;
    }
}

// Performance optimization: Throttle scroll events
const throttledScrollHandler = debounce(() => {
    // Handle scroll events here if needed
}, 16);

window.addEventListener('scroll', throttledScrollHandler);
