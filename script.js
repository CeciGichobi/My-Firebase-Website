// Interactive features for the website

// Theme functionality
class ThemeManager {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.init();
    }
    
    init() {
        this.applyTheme(this.currentTheme);
        this.setupEventListeners();
    }
    
    applyTheme(theme) {
        document.body.className = theme + '-mode';
        this.updateThemeButton(theme);
        localStorage.setItem('theme', theme);
    }
    
    updateThemeButton(theme) {
        const themeBtn = document.getElementById('themeToggle');
        if (themeBtn) {
            themeBtn.innerHTML = theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode';
        }
    }
    
    setupEventListeners() {
        const themeBtn = document.getElementById('themeToggle');
        if (themeBtn) {
            themeBtn.addEventListener('click', () => {
                this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
                this.applyTheme(this.currentTheme);
            });
        }
    }
}

// Color Picker functionality
class ColorPicker {
    constructor() {
        this.setupColorPickers();
    }
    
    setupColorPickers() {
        document.querySelectorAll('.color-option').forEach(option => {
            option.addEventListener('click', (e) => {
                const color = e.target.getAttribute('data-color');
                this.changeThemeColor(color);
                this.setActiveColor(e.target);
            });
        });
    }
    
    changeThemeColor(color) {
        document.documentElement.style.setProperty('--primary-color', color);
        localStorage.setItem('themeColor', color);
    }
    
    setActiveColor(selected) {
        document.querySelectorAll('.color-option').forEach(option => {
            option.classList.remove('active');
        });
        selected.classList.add('active');
    }
}

// Form handling
class FormHandler {
    constructor() {
        this.setupForms();
    }
    
    setupForms() {
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', this.handleContactSubmit.bind(this));
        }
    }
    
    async handleContactSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message'),
            timestamp: new Date().toISOString()
        };
        
        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Show success message
        this.showMessage('Message sent successfully! Thank you for contacting us.', 'success');
        
        // Reset form
        e.target.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // In a real app, you would send data to Firebase here
        console.log('Form data:', data);
    }
    
    showMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = text;
        messageDiv.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : '#f44336'};
            color: white;
            padding: 1rem 2rem;
            border-radius: 5px;
            z-index: 1000;
            animation: slideInRight 0.3s ease;
        `;
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
}

// Counter animation
class Counter {
    constructor() {
        this.setupCounters();
    }
    
    setupCounters() {
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            this.animateCounter(counter);
        });
    }
    
    animateCounter(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current);
        }, 16);
    }
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new ThemeManager();
    new ColorPicker();
    new FormHandler();
    
    // Initialize counters if on about page
    if (document.querySelector('.counter')) {
        new Counter();
    }
    
    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe all sections for scroll animations
    document.querySelectorAll('section, .feature-card, .interactive-demo').forEach(section => {
        observer.observe(section);
    });
});

// Add CSS for messages
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    :root {
        --primary-color: #667eea;
    }
`;
document.head.appendChild(style);