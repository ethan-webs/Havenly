// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Audio player functionality
    const playBtn = document.getElementById('playBtn');
    const progress = document.getElementById('progress');
    const breathCircle = document.getElementById('breathCircle');
    let isPlaying = false;
    let progressInterval;
    let breathingInterval;

    // Simulate audio playback
    playBtn.addEventListener('click', function() {
        if (!isPlaying) {
            startBreathingExercise();
        } else {
            stopBreathingExercise();
        }
    });

    function startBreathingExercise() {
        isPlaying = true;
        playBtn.innerHTML = '<span class="play-icon">⏸</span>';
        breathCircle.classList.add('breathing');
        
        // Simulate progress
        let currentProgress = 0;
        progressInterval = setInterval(() => {
            currentProgress += 0.5;
            progress.style.width = currentProgress + '%';
            
            if (currentProgress >= 100) {
                stopBreathingExercise();
            }
        }, 100);

        // Breathing animation
        breathingInterval = setInterval(() => {
            breathCircle.classList.toggle('breathing');
        }, 4000);
    }

    function stopBreathingExercise() {
        isPlaying = false;
        playBtn.innerHTML = '<span class="play-icon">▶</span>';
        breathCircle.classList.remove('breathing');
        
        if (progressInterval) {
            clearInterval(progressInterval);
        }
        if (breathingInterval) {
            clearInterval(breathingInterval);
        }
        
        // Reset progress
        progress.style.width = '0%';
    }

    // Add subtle parallax effect to floating shapes
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const shapes = document.querySelectorAll('.shape');
        
        shapes.forEach((shape, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            shape.style.transform = `translateY(${yPos}px)`;
        });
    });

    // Add fade-in animation on scroll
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

    // Observe elements for fade-in animation
    const animateElements = document.querySelectorAll('.program-card, .science-card, .testimonial-card, .pricing-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add enhanced hover effects to cards
    const cards = document.querySelectorAll('.program-card, .science-card, .testimonial-card, .pricing-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        });
    });

    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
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

    // Add typing effect to hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.borderRight = '2px solid #FFA98D';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                setTimeout(() => {
                    heroTitle.style.borderRight = 'none';
                }, 1000);
            }
        };
        
        // Start typing effect after a short delay
        setTimeout(typeWriter, 500);
    }

    // Add gentle pulse animation to CTA buttons
    const ctaButtons = document.querySelectorAll('.btn-primary');
    ctaButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 1s infinite';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.animation = 'none';
        });
    });

    // Add CSS for pulse animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);

    // Add smooth transitions to all interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .nav-link');
    interactiveElements.forEach(el => {
        el.style.transition = 'all 0.3s ease';
    });

    // Add loading animation for the page
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });

    // Add gentle background animation
    let time = 0;
    function animateBackground() {
        time += 0.01;
        const gradient = `linear-gradient(${135 + Math.sin(time) * 5}deg, 
            #E8D5F2 0%, 
            #D1E7F5 ${50 + Math.sin(time * 0.5) * 10}%, 
            #F0F8FF 100%)`;
        document.body.style.background = gradient;
        requestAnimationFrame(animateBackground);
    }
    
    // Start background animation
    animateBackground();

    // Interactive meditation visualization
    const mandalaContainer = document.querySelector('.mandala-container');
    const centerCircle = document.querySelector('.center-circle');
    const breathingDot = document.querySelector('.breathing-dot');
    
    if (mandalaContainer) {
        // Add mouse interaction to mandala
        mandalaContainer.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'transform 0.5s ease';
        });
        
        mandalaContainer.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
        
        // Add click interaction to center circle
        centerCircle.addEventListener('click', function() {
            this.style.animation = 'none';
            this.style.transform = 'scale(1.2)';
            this.style.boxShadow = '0 0 50px rgba(255, 169, 141, 0.8)';
            
            setTimeout(() => {
                this.style.animation = 'gentleFloat 4s ease-in-out infinite';
                this.style.transform = 'scale(1)';
                this.style.boxShadow = '0 0 30px rgba(255, 169, 141, 0.5)';
            }, 1000);
        });
    }

    // Add particle interaction
    const particles = document.querySelectorAll('.particle');
    particles.forEach((particle, index) => {
        particle.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(2)';
            this.style.background = 'rgba(255, 169, 141, 1)';
            this.style.transition = 'all 0.3s ease';
        });
        
        particle.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.background = 'rgba(255, 169, 141, 0.6)';
        });
    });
});
