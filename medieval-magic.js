// Medieval Magic Effects Controller
// Adds impressive magical ambience to Ballisos website

class MedievalMagic {
    constructor() {
        this.isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
        this.init();
    }

    init() {
        this.createMagicParticles();
        this.createFireflies();
        this.createFloatingRunes();
        this.initCursorTrail();
        this.initTiltCards();
        this.initMagicReveal();
        this.createScrollProgress();
        this.initTorchEffects();
        this.initSparkleEffect();
    }

    // ===== Create Magical Floating Particles =====
    createMagicParticles() {
        const container = document.createElement('div');
        container.className = 'magic-particles-container';
        document.body.insertBefore(container, document.body.firstChild);

        const particleCount = 30;
        for (let i = 0; i < particleCount; i++) {
            this.createParticle(container, i);
        }
    }

    createParticle(container, index) {
        const particle = document.createElement('div');
        particle.className = 'magic-particle';
        
        const size = Math.random() * 6 + 4;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 20}s`;
        particle.style.animationDuration = `${15 + Math.random() * 10}s`;
        
        // Random color variations
        const hue = Math.random() > 0.7 ? 45 : 25; // Gold or orange
        particle.style.background = `radial-gradient(circle, hsl(${hue}, 100%, 60%) 0%, transparent 70%)`;
        
        container.appendChild(particle);
    }

    // ===== Create Fireflies Effect =====
    createFireflies() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        const fireflyCount = 15;
        for (let i = 0; i < fireflyCount; i++) {
            this.createFirefly(hero, i);
        }
    }

    createFirefly(container, index) {
        const firefly = document.createElement('div');
        firefly.className = 'firefly';
        
        firefly.style.left = `${Math.random() * 100}%`;
        firefly.style.top = `${Math.random() * 100}%`;
        firefly.style.animationDelay = `${Math.random() * 15}s`;
        firefly.style.animationDuration = `${10 + Math.random() * 10}s`;
        
        container.appendChild(firefly);
    }

    // ===== Create Floating Runes =====
    createFloatingRunes() {
        const runes = ['ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ', 'ᚷ', 'ᚹ', 'ᚺ', 'ᚾ', 'ᛁ', 'ᛃ', 'ᛇ', 'ᛈ', 'ᛉ', 'ᛊ', 'ᛏ', 'ᛒ', 'ᛖ', 'ᛗ', 'ᛚ', 'ᛜ', 'ᛞ', 'ᛟ'];
        const sections = document.querySelectorAll('section');
        
        sections.forEach((section, sectionIndex) => {
            const runeCount = 3;
            for (let i = 0; i < runeCount; i++) {
                this.createFloatingRune(section, runes, i, sectionIndex);
            }
        });
    }

    createFloatingRune(section, runes, index, sectionIndex) {
        const rune = document.createElement('div');
        rune.className = 'floating-rune';
        rune.textContent = runes[Math.floor(Math.random() * runes.length)];
        
        rune.style.left = `${20 + Math.random() * 60}%`;
        rune.style.top = `${20 + Math.random() * 60}%`;
        rune.style.animationDelay = `${sectionIndex * 5 + index * 2}s`;
        rune.style.fontSize = `${1.5 + Math.random() * 1.5}rem`;
        rune.style.opacity = '0.15';
        
        section.style.position = 'relative';
        section.appendChild(rune);
    }

    // ===== Magical Cursor Trail =====
    initCursorTrail() {
        if (this.isTouchDevice) return;

        let particles = [];
        let mouseX = 0;
        let mouseY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            if (Math.random() > 0.7) {
                this.createTrailParticle(mouseX, mouseY);
            }
        });
    }

    createTrailParticle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'cursor-trail';
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        
        const size = Math.random() * 6 + 4;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Random colors
        const colors = ['#ff6b35', '#ffd700', '#ff8c5a', '#d4af37'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = `radial-gradient(circle, ${color} 0%, transparent 70%)`;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }

    // ===== 3D Tilt Cards =====
    initTiltCards() {
        if (this.isTouchDevice) return;

        const cards = document.querySelectorAll('.team-card, .project-card, .stat-card');
        
        cards.forEach(card => {
            card.classList.add('tilt-card');
            
            // Add shine element
            const shine = document.createElement('div');
            shine.className = 'tilt-card-shine';
            card.appendChild(shine);
            
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                
                // Update shine position
                shine.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255, 255, 255, 0.2) 0%, transparent 50%)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            });
        });
    }

    // ===== Magic Reveal on Scroll =====
    initMagicReveal() {
        const elements = document.querySelectorAll('.about-content, .team-card, .game-content, .project-card, .feature-item');
        
        elements.forEach(el => {
            el.classList.add('magic-reveal');
        });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    
                    // Add sparkle effect on reveal
                    if (Math.random() > 0.5) {
                        this.createSparkle(entry.target);
                    }
                }
            });
        }, {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        });

        elements.forEach(el => observer.observe(el));
    }

    createSparkle(element) {
        const rect = element.getBoundingClientRect();
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = `${rect.left + Math.random() * rect.width}px`;
        sparkle.style.top = `${rect.top + Math.random() * rect.height}px`;
        sparkle.style.width = `${Math.random() * 6 + 4}px`;
        sparkle.style.height = sparkle.style.width;
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }

    // ===== Scroll Progress Bar =====
    createScrollProgress() {
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress-magic';
        progressBar.style.width = '0%';
        document.body.appendChild(progressBar);

        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = `${scrolled}%`;
        });
    }

    // ===== Torch Light Effects =====
    initTorchEffects() {
        const sections = document.querySelectorAll('section');
        
        sections.forEach((section, index) => {
            if (index % 2 === 0) {
                const torch = document.createElement('div');
                torch.className = 'torch-light';
                torch.style.left = '10%';
                torch.style.top = '20%';
                torch.style.animationDelay = `${Math.random() * 3}s`;
                section.appendChild(torch);
            }
        });
    }

    // ===== Sparkle on Click =====
    initSparkleEffect() {
        if (this.isTouchDevice) return;

        document.addEventListener('click', (e) => {
            this.createClickSparkles(e.clientX, e.clientY);
        });
    }

    createClickSparkles(x, y) {
        const sparkleCount = 8;
        const colors = ['#ff6b35', '#ffd700', '#ff8c5a', '#ffffff'];
        
        for (let i = 0; i < sparkleCount; i++) {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            
            const angle = (Math.PI * 2 * i) / sparkleCount;
            const velocity = 50 + Math.random() * 50;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;
            
            sparkle.style.left = `${x}px`;
            sparkle.style.top = `${y}px`;
            sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];
            sparkle.style.width = '6px';
            sparkle.style.height = '6px';
            sparkle.style.setProperty('--tx', `${tx}px`);
            sparkle.style.setProperty('--ty', `${ty}px`);
            
            // Add custom animation for click sparkles
            sparkle.style.animation = 'none';
            sparkle.style.transition = 'all 0.6s ease-out';
            sparkle.style.transform = 'scale(1)';
            sparkle.style.opacity = '1';
            
            document.body.appendChild(sparkle);
            
            // Animate
            requestAnimationFrame(() => {
                sparkle.style.transform = `translate(${tx}px, ${ty}px) scale(0)`;
                sparkle.style.opacity = '0';
            });
            
            setTimeout(() => {
                sparkle.remove();
            }, 600);
        }
    }
}

// ===== Ember Rain Effect =====
class EmberRain {
    constructor() {
        this.container = null;
        this.isActive = false;
        this.init();
    }

    init() {
        this.container = document.createElement('div');
        this.container.className = 'ember-rain-container';
        this.container.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 2;
            overflow: hidden;
        `;
        document.body.appendBefore(this.container, document.body.firstChild);
        
        this.start();
    }

    start() {
        this.isActive = true;
        this.createEmbers();
    }

    createEmbers() {
        if (!this.isActive) return;

        const ember = document.createElement('div');
        ember.className = 'ember';
        ember.style.left = `${Math.random() * 100}%`;
        ember.style.animationDelay = '0s';
        ember.style.animationDuration = `${5 + Math.random() * 5}s`;
        
        this.container.appendChild(ember);

        setTimeout(() => {
            ember.remove();
        }, 10000);

        // Create new ember periodically
        setTimeout(() => {
            this.createEmbers();
        }, 200 + Math.random() * 500);
    }

    stop() {
        this.isActive = false;
        this.container.innerHTML = '';
    }
}

// ===== Magic Circle Effect =====
class MagicCircle {
    constructor(element) {
        this.element = element;
        this.circle = null;
        this.init();
    }

    init() {
        this.circle = document.createElement('div');
        this.circle.className = 'spell-circle';
        this.circle.style.opacity = '0';
        this.element.style.position = 'relative';
        this.element.appendChild(this.circle);

        this.element.addEventListener('mouseenter', () => {
            this.show();
        });

        this.element.addEventListener('mouseleave', () => {
            this.hide();
        });
    }

    show() {
        this.circle.style.transition = 'opacity 0.5s ease';
        this.circle.style.opacity = '0.3';
    }

    hide() {
        this.circle.style.opacity = '0';
    }
}

// ===== Initialize Everything =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize medieval magic
    const magic = new MedievalMagic();
    
    // Initialize ember rain (lighter effect)
    // const emberRain = new EmberRain();
    
    // Add magic circles to featured elements
    const featuredCards = document.querySelectorAll('.team-card.featured, .project-card.main-project');
    featuredCards.forEach(card => {
        new MagicCircle(card);
    });

    console.log('Medieval magic effects initialized! ✨');
});

// ===== Utility Functions =====

// Smooth scroll with magic effect
function magicScrollTo(target) {
    const element = document.querySelector(target);
    if (!element) return;

    // Create scroll sparkle trail
    const startY = window.scrollY;
    const targetY = element.offsetTop;
    const distance = targetY - startY;
    
    window.scrollTo({
        top: targetY,
        behavior: 'smooth'
    });

    // Add sparkle trail during scroll
    let sparkles = 0;
    const maxSparkles = 10;
    const interval = setInterval(() => {
        if (sparkles >= maxSparkles) {
            clearInterval(interval);
            return;
        }
        
        const x = Math.random() * window.innerWidth;
        const y = window.scrollY + Math.random() * window.innerHeight;
        createSparkleAt(x, y);
        sparkles++;
    }, 100);
}

function createSparkleAt(x, y) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = `${x}px`;
    sparkle.style.top = `${y}px`;
    sparkle.style.width = '4px';
    sparkle.style.height = '4px';
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 1000);
}

// Export for global access
window.MedievalMagic = MedievalMagic;
window.magicScrollTo = magicScrollTo;
