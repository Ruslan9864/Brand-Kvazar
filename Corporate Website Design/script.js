// ASTRA - Strategic Brand Architecture - JavaScript

// ============================================
// Constellation Canvas Animation
// ============================================

class ConstellationCanvas {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.stars = [];
        this.mouse = { x: 0, y: 0 };
        this.animationFrame = null;
        
        this.init();
    }
    
    init() {
        this.resizeCanvas();
        this.createStars();
        this.setupEventListeners();
        this.animate();
    }
    
    resizeCanvas() {
        const dpr = window.devicePixelRatio || 1;
        this.canvas.width = this.canvas.offsetWidth * dpr;
        this.canvas.height = this.canvas.offsetHeight * dpr;
        this.ctx.scale(dpr, dpr);
        this.width = this.canvas.offsetWidth;
        this.height = this.canvas.offsetHeight;
    }
    
    createStars() {
        const starCount = 80;
        this.stars = [];
        
        for (let i = 0; i < starCount; i++) {
            this.stars.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                vx: (Math.random() - 0.5) * 0.1,
                vy: (Math.random() - 0.5) * 0.1,
                radius: Math.random() * 1.5 + 0.5,
                brightness: Math.random() * 0.5 + 0.5
            });
        }
    }
    
    setupEventListeners() {
        window.addEventListener('resize', () => {
            this.resizeCanvas();
            this.createStars();
        });
        
        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouse.x = e.clientX - rect.left;
            this.mouse.y = e.clientY - rect.top;
        });
    }
    
    animate() {
        // Semi-transparent background for trail effect
        this.ctx.fillStyle = 'rgba(10, 10, 15, 0.1)';
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        // Update and draw stars
        this.stars.forEach((star, i) => {
            // Update position
            star.x += star.vx;
            star.y += star.vy;
            
            // Wrap around edges
            if (star.x < 0) star.x = this.width;
            if (star.x > this.width) star.x = 0;
            if (star.y < 0) star.y = this.height;
            if (star.y > this.height) star.y = 0;
            
            // Draw star
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(250, 250, 250, ${star.brightness})`;
            this.ctx.fill();
            
            // Draw connections between nearby stars
            this.stars.slice(i + 1).forEach(otherStar => {
                const dx = star.x - otherStar.x;
                const dy = star.y - otherStar.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(star.x, star.y);
                    this.ctx.lineTo(otherStar.x, otherStar.y);
                    const opacity = (1 - distance / 150) * 0.15;
                    this.ctx.strokeStyle = `rgba(250, 250, 250, ${opacity})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.stroke();
                }
            });
            
            // Mouse interaction
            const dx = star.x - this.mouse.x;
            const dy = star.y - this.mouse.y;
            const mouseDistance = Math.sqrt(dx * dx + dy * dy);
            
            if (mouseDistance < 120) {
                this.ctx.beginPath();
                this.ctx.moveTo(star.x, star.y);
                this.ctx.lineTo(this.mouse.x, this.mouse.y);
                const opacity = (1 - mouseDistance / 120) * 0.3;
                this.ctx.strokeStyle = `rgba(250, 250, 250, ${opacity})`;
                this.ctx.lineWidth = 1;
                this.ctx.stroke();
            }
        });
        
        this.animationFrame = requestAnimationFrame(() => this.animate());
    }
    
    destroy() {
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
        }
    }
}

// ============================================
// Navigation
// ============================================

class Navigation {
    constructor() {
        this.nav = document.getElementById('navigation');
        this.mobileToggle = document.getElementById('mobileMenuToggle');
        this.navLinks = document.getElementById('navLinks');
        
        this.init();
    }
    
    init() {
        // Scroll handler for navigation background
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                this.nav.classList.add('scrolled');
            } else {
                this.nav.classList.remove('scrolled');
            }
        });
        
        // Mobile menu toggle
        if (this.mobileToggle) {
            this.mobileToggle.addEventListener('click', () => {
                this.toggleMobileMenu();
            });
        }
        
        // Close mobile menu when clicking nav links
        const links = this.navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                this.closeMobileMenu();
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.nav.contains(e.target) && this.navLinks.classList.contains('mobile-active')) {
                this.closeMobileMenu();
            }
        });
    }
    
    toggleMobileMenu() {
        this.mobileToggle.classList.toggle('active');
        this.navLinks.classList.toggle('mobile-active');
    }
    
    closeMobileMenu() {
        this.mobileToggle.classList.remove('active');
        this.navLinks.classList.remove('mobile-active');
    }
}

// ============================================
// Scroll Progress
// ============================================

class ScrollProgress {
    constructor() {
        this.progressBar = document.querySelector('.scroll-progress');
        this.indicatorFill = document.querySelector('.scroll-indicator-fill');
        
        this.init();
    }
    
    init() {
        window.addEventListener('scroll', () => {
            this.updateProgress();
        });
        
        // Initial update
        this.updateProgress();
    }
    
    updateProgress() {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        
        if (this.progressBar) {
            this.progressBar.style.transform = `scaleX(${scrolled / 100})`;
        }
        
        if (this.indicatorFill) {
            this.indicatorFill.style.transform = `scaleY(${scrolled / 100})`;
        }
    }
}

// ============================================
// Intersection Observer for Fade-in Animations
// ============================================

class AnimationObserver {
    constructor() {
        this.elements = document.querySelectorAll('.fade-in-up');
        this.init();
    }
    
    init() {
        const options = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, options);
        
        this.elements.forEach(element => {
            observer.observe(element);
        });
    }
}

// ============================================
// Smooth Scroll
// ============================================

class SmoothScroll {
    constructor() {
        this.init();
    }
    
    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href === '#') return;
                
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const offset = 80; // Navigation height
                    const targetPosition = target.offsetTop - offset;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// ============================================
// Initialize Everything
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Constellation Canvas
    const canvas = document.getElementById('constellationCanvas');
    if (canvas) {
        new ConstellationCanvas(canvas);
    }
    
    // Initialize Navigation
    new Navigation();
    
    // Initialize Scroll Progress
    new ScrollProgress();
    
    // Initialize Animation Observer
    new AnimationObserver();
    
    // Initialize Smooth Scroll
    new SmoothScroll();
    
    // Add initial animations to hero section
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        setTimeout(() => {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 100);
    }
});

// ============================================
// Performance Optimization
// ============================================

// Debounce function for resize events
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

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
