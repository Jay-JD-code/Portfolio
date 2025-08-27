document.addEventListener("DOMContentLoaded", function () {
        // GSAP Registration
        gsap.registerPlugin(ScrollTrigger);
        
        // Loading Screen with enhanced animations
        window.addEventListener('load', () => {
            gsap.timeline()
                .to('#loadingScreen', {
                    opacity: 0,
                    duration: 1,
                    ease: "power2.out"
                })
                .call(() => {
                    document.getElementById('loadingScreen').style.display = 'none';
                    initializePortfolio();
                });
        });

        // Initialize Portfolio Effects
        function initializePortfolio() {
            createParticles();
            initializeInteractiveBackground();
            setupScrollAnimations();
        }

        // Create Particle Background
        function createParticles() {
            const particleBg = document.getElementById('particleBg');
            const particleCount = 50;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 20 + 's';
                particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
                
                // Random colors
                const colors = ['#ff0080', '#0080ff', '#00ff80', '#8000ff', '#ffff00'];
                particle.style.background = colors[Math.floor(Math.random() * colors.length)];
                
                particleBg.appendChild(particle);
            }
        }

        // Interactive Background
        function initializeInteractiveBackground() {
            const interactiveBg = document.getElementById('interactiveBg');
            
            document.addEventListener('mousemove', (e) => {
                const x = (e.clientX / window.innerWidth) * 100;
                const y = (e.clientY / window.innerHeight) * 100;
                
                interactiveBg.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(255, 0, 128, 0.15) 0%, transparent 50%)`;
            });
        }

        // Custom Cursor with enhanced effects
        const cursor = document.getElementById('cursor');
        const cursorFollower = document.getElementById('cursorFollower');
        
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        function animateCursor() {
            cursorX += (mouseX - cursorX) * 0.1;
            cursorY += (mouseY - cursorY) * 0.1;
            
            gsap.set(cursor, {
                x: cursorX - 10,
                y: cursorY - 10
            });
            
            gsap.set(cursorFollower, {
                x: cursorX - 20,
                y: cursorY - 20
            });
            
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Enhanced cursor hover effects
        document.querySelectorAll('a, button, .project-card, .skill-orb, .magnetic-btn').forEach(el => {
            el.addEventListener('mouseenter', () => {
                gsap.to(cursor, { scale: 1.5, duration: 0.2 });
                gsap.to(cursorFollower, { scale: 1.5, duration: 0.2 });
            });
            
            el.addEventListener('mouseleave', () => {
                gsap.to(cursor, { scale: 1, duration: 0.2 });
                gsap.to(cursorFollower, { scale: 1, duration: 0.2 });
            });
        });

        // Smooth scrolling utility
        function scrollToSection(sectionId) {
            const target = document.getElementById(sectionId);
            if (target) {
                gsap.to(window, {
                    duration: 1.5,
                    scrollTo: target,
                    ease: "power2.inOut"
                });
            }
        }

        // Navigation smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const sectionId = this.getAttribute('href').substring(1);
                scrollToSection(sectionId);
            });
        });

        // Enhanced Hero Animations
        function setupScrollAnimations() {
            // Hero timeline
            gsap.timeline()
                .from('.glitch', {
                    y: 100,
                    opacity: 0,
                    duration: 1,
                    stagger: 0.2,
                    ease: "power2.out"
                })
                .from('.typewriter', {
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power2.out"
                }, "-=0.5")
                .from('.magnetic-btn', {
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: "power2.out"
                }, "-=0.3")
                .from('.cartoon-boy', {
                    scale: 0,
                    rotation: 360,
                    duration: 1,
                    ease: "back.out(1.7)"
                }, "-=0.5");

            // Scroll triggered animations
            gsap.utils.toArray('section').forEach(section => {
                gsap.from(section.querySelectorAll('h2, h3, p, .project-card, .skill-orb, .timeline-item'), {
                    y: 100,
                    opacity: 0,
                    duration: 1,
                    stagger: 0.1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: section,
                        start: "top 80%",
                        end: "bottom 20%",
                        toggleActions: "play none none reverse"
                    }
                });
            });

            // Skills orbs special animation
            ScrollTrigger.create({
                trigger: "#skills",
                start: "top 70%",
                onEnter: () => {
                    gsap.from('.skill-orb', {
                        scale: 0,
                        rotation: 360,
                        duration: 0.8,
                        stagger: 0.1,
                        ease: "back.out(1.7)"
                    });
                }
            });
        }

        // Enhanced Project Card Effects
        document.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                gsap.to(card, {
                    y: -10,
                    rotationX: 5,
                    rotationY: 5,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });
            
            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    y: 0,
                    rotationX: 0,
                    rotationY: 0,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });
        });

        // Magnetic Button Effect
        document.querySelectorAll('.magnetic-btn').forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                gsap.to(btn, {
                    x: x * 0.3,
                    y: y * 0.3,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });
            
            btn.addEventListener('mouseleave', () => {
                gsap.to(btn, {
                    x: 0,
                    y: 0,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });
        });

        // Project Modal Functions
        function openProjectModal(projectId) {
            const modal = document.getElementById(projectId + '-modal');
            if (modal) {
                modal.style.display = 'flex';
                gsap.fromTo(modal, 
                    { opacity: 0 },
                    { opacity: 1, duration: 0.3 }
                );
                gsap.fromTo(modal.querySelector('.project-detail-content'),
                    { scale: 0.8, y: 50 },
                    { scale: 1, y: 0, duration: 0.4, ease: "back.out(1.7)" }
                );
                document.body.style.overflow = 'hidden';
            }
        }

        function closeProjectModal(modalId) {
            const modal = document.getElementById(modalId);
            if (modal) {
                gsap.to(modal.querySelector('.project-detail-content'), {
                    scale: 0.8,
                    y: 50,
                    duration: 0.3,
                    ease: "back.in(1.7)"
                });
                gsap.to(modal, {
                    opacity: 0,
                    duration: 0.3,
                    onComplete: () => {
                        modal.style.display = 'none';
                        document.body.style.overflow = 'auto';
                    }
                });
            }
        }

        // Close modal on background click
        document.querySelectorAll('.project-detail-modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    closeProjectModal(modal.id);
                }
            });
        });

        // Back to Top Button
        const backToTop = document.getElementById('backToTop');
        
        ScrollTrigger.create({
            start: "top -300",
            end: "max",
            onUpdate: self => {
                if (self.progress > 0) {
                    gsap.to(backToTop, { opacity: 1, visibility: 'visible', duration: 0.3 });
                } else {
                    gsap.to(backToTop, { opacity: 0, visibility: 'hidden', duration: 0.3 });
                }
            }
        });
        
        backToTop.addEventListener('click', () => {
            gsap.to(window, { duration: 1.5, scrollTo: 0, ease: "power2.inOut" });
        });

        // Enhanced Contact Form
       const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const inputs = contactForm.querySelectorAll('input, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
            showError(input, 'This field is required');
        } else {
            input.classList.remove('error');
            hideError(input);
            
            // Additional validation based on input type
            if (input.type === 'email') {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value)) {
                    isValid = false;
                    input.classList.add('error');
                    showError(input, 'Please enter a valid email address');
                }
            }
            
            if (input.type === 'tel') {
                const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
                if (!phoneRegex.test(input.value.replace(/\s/g, ''))) {
                    isValid = false;
                    input.classList.add('error');
                    showError(input, 'Please enter a valid phone number');
                }
            }
        }
    });
    
    if (isValid) {
        // Form is valid, submit the data
        submitForm();
    }
});

function showError(input, message) {
    // Remove existing error message
    hideError(input);
    
    // Create error element
    const errorElement = document.createElement('span');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    
    // Insert error message after the input
    input.parentNode.insertBefore(errorElement, input.nextSibling);
}

function hideError(input) {
    const errorMessage = input.parentNode.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

function submitForm() {
    const formData = new FormData(contactForm);
    
    // Show loading state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission (replace with actual submission logic)
    fetch('/submit-contact', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showSuccessMessage('Thank you! Your message has been sent.');
            contactForm.reset();
        } else {
            showErrorMessage('Something went wrong. Please try again.');
        }
    })
    .catch(error => {
        showErrorMessage('Network error. Please check your connection and try again.');
    })
    .finally(() => {
        // Reset button state
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    });
}

function showSuccessMessage(message) {
    const messageElement = document.createElement('div');
    messageElement.className = 'success-message';
    messageElement.textContent = message;
    contactForm.insertBefore(messageElement, contactForm.firstChild);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        messageElement.remove();
    }, 5000);
}

function showErrorMessage(message) {
    const messageElement = document.createElement('div');
    messageElement.className = 'error-message-global';
    messageElement.textContent = message;
    contactForm.insertBefore(messageElement, contactForm.firstChild);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        messageElement.remove();
    }, 5000);
} 
});
