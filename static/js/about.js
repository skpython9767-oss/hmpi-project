// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

const currentTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', currentTheme);

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const theme = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        html.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    });
}

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all FAQ items
        faqItems.forEach(faq => faq.classList.remove('active'));
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.mv-card, .feature-card, .team-card, .trust-card, .partner-card, .faq-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Contact Button
document.querySelector('.contact-btn')?.addEventListener('click', () => {
    alert('Contact form will open here.\n\nYou can reach us at:\nEmail: support@hmpmonitor.gov.in\nPhone: 1800-XXX-XXXX');
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    // Close all FAQs on Escape
    if (e.key === 'Escape') {
        faqItems.forEach(faq => faq.classList.remove('active'));
    }
});

// Stats Counter Animation
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (element.textContent.includes('+')) {
            element.textContent = Math.floor(current) + '+';
        } else if (element.textContent.includes('%')) {
            element.textContent = Math.floor(current) + '%';
        } else if (element.textContent.includes('/')) {
            element.textContent = '24/7';
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            const value = entry.target.textContent.replace(/[^0-9]/g, '');
            if (value) {
                animateCounter(entry.target, parseInt(value));
                entry.target.dataset.animated = 'true';
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-value').forEach(stat => {
    statsObserver.observe(stat);
});

// Card Hover Effects
document.querySelectorAll('.mv-card, .feature-card, .team-card, .trust-card, .partner-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});

// Architecture Diagram Animation
const diagramSvg = document.querySelector('.diagram-svg');
if (diagramSvg) {
    const diagramObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate flow groups
                const flowGroups = diagramSvg.querySelectorAll('.flow-group');
                flowGroups.forEach((group, index) => {
                    setTimeout(() => {
                        group.style.opacity = '1';
                        group.style.transform = 'translateX(0)';
                    }, index * 300);
                });
            }
        });
    }, { threshold: 0.3 });
    
    // Set initial state
    const flowGroups = diagramSvg.querySelectorAll('.flow-group');
    flowGroups.forEach(group => {
        group.style.opacity = '0';
        group.style.transform = 'translateX(-20px)';
        group.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    diagramObserver.observe(diagramSvg);
}

// Print Functionality
function printPage() {
    window.print();
}

// Add keyboard shortcut for print
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        printPage();
    }
});

// Track Section Views (Analytics placeholder)
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionName = entry.target.className.split(' ')[0];
            console.log(`Section viewed: ${sectionName}`);
            // In production, this would send analytics data
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('section').forEach(section => {
    sectionObserver.observe(section);
});

// FAQ Search (if needed in future)
function searchFAQ(query) {
    const items = document.querySelectorAll('.faq-item');
    const lowerQuery = query.toLowerCase();
    
    items.forEach(item => {
        const question = item.querySelector('.faq-question span').textContent.toLowerCase();
        const answer = item.querySelector('.faq-answer p').textContent.toLowerCase();
        
        if (question.includes(lowerQuery) || answer.includes(lowerQuery)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// Scroll Progress Indicator
function updateScrollProgress() {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrolled = window.scrollY;
    const progress = (scrolled / documentHeight) * 100;
    
    // Could add a progress bar at the top if needed
    console.log(`Scroll progress: ${progress.toFixed(0)}%`);
}

window.addEventListener('scroll', updateScrollProgress);

// Back to Top Button (if needed)
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Show back to top button when scrolled down
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    // Could show/hide a back-to-top button here
    if (scrolled > 500) {
        // Button would be visible
    } else {
        // Button would be hidden
    }
});

// Copy Contact Info
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        console.log('Copied to clipboard:', text);
        // Could show a toast notification here
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// Add click handlers to contact items
document.querySelectorAll('.contact-value').forEach(item => {
    item.style.cursor = 'pointer';
    item.title = 'Click to copy';
    
    item.addEventListener('click', function() {
        copyToClipboard(this.textContent);
        
        // Visual feedback
        const originalText = this.textContent;
        this.textContent = 'Copied!';
        setTimeout(() => {
            this.textContent = originalText;
        }, 1000);
    });
});

// Initialize tooltips (if needed)
function initTooltips() {
    const elements = document.querySelectorAll('[data-tooltip]');
    elements.forEach(el => {
        el.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.dataset.tooltip;
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
        });
        
        el.addEventListener('mouseleave', function() {
            document.querySelectorAll('.tooltip').forEach(t => t.remove());
        });
    });
}

// Performance Monitoring
const perfObserver = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
        console.log(`Performance: ${entry.name} - ${entry.duration}ms`);
    }
});

if (typeof PerformanceObserver !== 'undefined') {
    perfObserver.observe({ entryTypes: ['measure', 'navigation'] });
}

// Log page load
console.log('About page initialized successfully');
console.log('Theme:', currentTheme);
console.log('FAQ items:', faqItems.length);
