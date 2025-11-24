// Quality Comparison Animation
document.addEventListener('DOMContentLoaded', function() {
    // Animate quality bars on page load
    const qualityBars = document.querySelectorAll('.quality-bar');
    
    const animateQualityBars = () => {
        qualityBars.forEach(bar => {
            const quality = bar.getAttribute('data-quality');
            setTimeout(() => {
                bar.style.width = quality + '%';
            }, 500);
        });
    };
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                if (entry.target.classList.contains('quality-comparison')) {
                    animateQualityBars();
                }
            }
        });
    }, observerOptions);
    
    const qualityComparison = document.querySelector('.quality-comparison');
    if (qualityComparison) {
        observer.observe(qualityComparison);
    }
    
    // Initialize quality bars at 0
    qualityBars.forEach(bar => {
        bar.style.width = '0%';
    });
    
    // Animate on initial load if already visible
    if (qualityComparison && isElementInViewport(qualityComparison)) {
        setTimeout(animateQualityBars, 500);
    }
});

// Demo Section Interactions
document.addEventListener('DOMContentLoaded', function() {
    const demoButtons = document.querySelectorAll('.demo-btn');
    const demoScreen = document.getElementById('demoScreen');
    const hologramDisplay = demoScreen.querySelector('.hologram-display');
    
    const demoScenarios = {
        meeting: {
            title: 'Virtual Meeting',
            description: 'Real-time 3D holographic meetings',
            animation: 'meeting'
        },
        presentation: {
            title: '3D Presentation',
            description: 'Immersive holographic presentations',
            animation: 'presentation'
        },
        collaboration: {
            title: 'Collaboration',
            description: 'Interactive 3D workspace collaboration',
            animation: 'collaboration'
        }
    };
    
    demoButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            demoButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const demoType = this.getAttribute('data-demo');
            changeDemoScenario(demoType);
        });
    });
    
    function changeDemoScenario(type) {
        const scenario = demoScenarios[type];
        if (!scenario) return;
        
        // Remove existing animation classes
        hologramDisplay.className = 'hologram-display';
        
        // Add new animation class
        setTimeout(() => {
            hologramDisplay.classList.add(`demo-${scenario.animation}`);
            
            // Update hologram person based on scenario
            let hologramPerson = hologramDisplay.querySelector('.hologram-person');
            if (!hologramPerson) {
                hologramPerson = document.createElement('div');
                hologramPerson.className = 'hologram-person';
                hologramDisplay.appendChild(hologramPerson);
            }
            
            // Different visual effects for different scenarios
            switch(type) {
                case 'meeting':
                    hologramPerson.style.width = '200px';
                    hologramPerson.style.height = '300px';
                    hologramPerson.style.background = 'linear-gradient(135deg, rgba(0, 245, 255, 0.3), rgba(139, 92, 246, 0.3))';
                    break;
                case 'presentation':
                    hologramPerson.style.width = '300px';
                    hologramPerson.style.height = '200px';
                    hologramPerson.style.background = 'linear-gradient(135deg, rgba(139, 92, 246, 0.4), rgba(0, 245, 255, 0.4))';
                    break;
                case 'collaboration':
                    hologramPerson.style.width = '250px';
                    hologramPerson.style.height = '250px';
                    hologramPerson.style.borderRadius = '50%';
                    hologramPerson.style.background = 'linear-gradient(135deg, rgba(0, 245, 255, 0.4), rgba(139, 92, 246, 0.4))';
                    break;
            }
        }, 100);
    }
    
    // Initialize with meeting demo
    changeDemoScenario('meeting');
});

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const headerOffset = 100;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});

// Add parallax effect to hero section
document.addEventListener('DOMContentLoaded', function() {
    const hero = document.querySelector('.hero');
    const hologramPreview = document.querySelector('.hologram-preview');
    
    if (hero && hologramPreview) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.5;
            
            if (scrolled < hero.offsetHeight) {
                hologramPreview.style.transform = `translateY(${rate}px)`;
            }
        });
    }
});

// Add interactive hover effects to feature cards
document.addEventListener('DOMContentLoaded', function() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
});

// Add particle effects on scroll
document.addEventListener('DOMContentLoaded', function() {
    const createParticle = () => {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = '2px';
        particle.style.height = '2px';
        particle.style.background = Math.random() > 0.5 ? '#00F5FF' : '#8B5CF6';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1';
        particle.style.boxShadow = `0 0 10px ${particle.style.background}`;
        
        const startX = Math.random() * window.innerWidth;
        const startY = window.innerHeight;
        const endY = -10;
        const duration = 3000 + Math.random() * 2000;
        
        particle.style.left = startX + 'px';
        particle.style.top = startY + 'px';
        
        document.body.appendChild(particle);
        
        particle.animate([
            { transform: 'translateY(0) scale(1)', opacity: 1 },
            { transform: `translateY(${endY - startY}px) scale(0)`, opacity: 0 }
        ], {
            duration: duration,
            easing: 'linear'
        }).onfinish = () => {
            particle.remove();
        };
    };
    
    // Create particles periodically
    setInterval(createParticle, 500);
});

// Utility function to check if element is in viewport
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Add glow effect to buttons on hover
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.btn-hologram, .btn-hologram-outline');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.filter = 'brightness(1.2)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.filter = 'brightness(1)';
        });
    });
});

// Watch demo button functionality
document.addEventListener('DOMContentLoaded', function() {
    const watchDemoBtn = document.querySelector('.btn-outline.btn-hologram-outline');
    
    if (watchDemoBtn && watchDemoBtn.textContent.includes('Watch Demo')) {
        watchDemoBtn.addEventListener('click', function() {
            const demoSection = document.getElementById('demo');
            if (demoSection) {
                const headerOffset = 100;
                const elementPosition = demoSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }
});

