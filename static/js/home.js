// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Check for saved theme preference or default to 'light'
const currentTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', currentTheme);

themeToggle.addEventListener('click', () => {
    const theme = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
});

// HMPI Widget Animation
function updateHMPI() {
    const hmpiValue = document.getElementById('hmpiValue');
    const hmpiStatus = document.getElementById('hmpiStatus');
    const hmpiBar = document.getElementById('hmpiBar');
    
    const value = parseInt(hmpiValue.textContent);
    const percentage = Math.min((value / 200) * 100, 100);
    
    hmpiBar.style.width = percentage + '%';
    
    if (value <= 50) {
        hmpiStatus.textContent = 'Good';
        hmpiBar.style.background = 'linear-gradient(90deg, #27AE60, #2ECC71)';
    } else if (value <= 100) {
        hmpiStatus.textContent = 'Moderate';
        hmpiBar.style.background = 'linear-gradient(90deg, #F2C94C, #F39C12)';
    } else if (value <= 200) {
        hmpiStatus.textContent = 'Unhealthy';
        hmpiBar.style.background = 'linear-gradient(90deg, #EB5757, #E74C3C)';
    } else {
        hmpiStatus.textContent = 'Hazardous';
        hmpiBar.style.background = 'linear-gradient(90deg, #8B0000, #DC143C)';
    }
}

updateHMPI();

// Sparkline Charts
function createSparkline(canvasId, data, color) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.map((_, i) => i),
            datasets: [{
                data: data,
                borderColor: color,
                backgroundColor: color + '20',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { display: false },
                y: { display: false }
            }
        }
    });
}

// Generate dummy data for sparklines
const generateData = (count, min, max) => {
    return Array.from({ length: count }, () => Math.floor(Math.random() * (max - min + 1)) + min);
};

// Initialize sparklines on card hover
document.querySelectorAll('.indicator-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        const canvas = this.querySelector('.sparkline');
        if (canvas && !canvas.dataset.initialized) {
            const type = this.dataset.type;
            const colors = {
                water: '#2D9CDB',
                soil: '#27AE60',
                air: '#F2C94C',
                health: '#EB5757',
                hotspots: '#FF6B6B',
                alerts: '#F39C12'
            };
            createSparkline(canvas.id, generateData(12, 30, 90), colors[type]);
            canvas.dataset.initialized = 'true';
        }
    });
});

// Analytics Charts
function createLineChart() {
    const ctx = document.getElementById('lineChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
            datasets: [
                {
                    label: 'Lead (Pb)',
                    data: [65, 59, 80, 81, 56, 55, 70],
                    borderColor: '#EB5757',
                    backgroundColor: 'rgba(235, 87, 87, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Mercury (Hg)',
                    data: [28, 48, 40, 19, 86, 27, 45],
                    borderColor: '#2D9CDB',
                    backgroundColor: 'rgba(45, 156, 219, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Cadmium (Cd)',
                    data: [45, 25, 35, 51, 42, 65, 50],
                    borderColor: '#27AE60',
                    backgroundColor: 'rgba(39, 174, 96, 0.1)',
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 15
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

function createPieChart() {
    const ctx = document.getElementById('pieChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Lead', 'Mercury', 'Cadmium', 'Arsenic', 'Chromium'],
            datasets: [{
                data: [30, 25, 20, 15, 10],
                backgroundColor: [
                    '#EB5757',
                    '#2D9CDB',
                    '#27AE60',
                    '#F2C94C',
                    '#9B51E0'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 15
                    }
                }
            }
        }
    });
}

function createHeatmapChart() {
    const ctx = document.getElementById('heatmapChart');
    if (!ctx) return;
    
    // Using bar chart as heatmap alternative
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad'],
            datasets: [
                {
                    label: 'Water',
                    data: [85, 72, 65, 78, 90, 68],
                    backgroundColor: '#2D9CDB'
                },
                {
                    label: 'Soil',
                    data: [70, 65, 80, 72, 68, 75],
                    backgroundColor: '#27AE60'
                },
                {
                    label: 'Air',
                    data: [95, 88, 75, 82, 92, 78],
                    backgroundColor: '#F2C94C'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 15
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Initialize charts
setTimeout(() => {
    createLineChart();
    createPieChart();
    createHeatmapChart();
}, 100);

// Carousel functionality
const carouselTrack = document.getElementById('carouselTrack');
const prevBtn = document.getElementById('carouselPrev');
const nextBtn = document.getElementById('carouselNext');

let scrollAmount = 0;

nextBtn.addEventListener('click', () => {
    const cardWidth = carouselTrack.querySelector('.awareness-card').offsetWidth + 24;
    scrollAmount += cardWidth;
    carouselTrack.scrollTo({
        left: scrollAmount,
        behavior: 'smooth'
    });
});

prevBtn.addEventListener('click', () => {
    const cardWidth = carouselTrack.querySelector('.awareness-card').offsetWidth + 24;
    scrollAmount -= cardWidth;
    if (scrollAmount < 0) scrollAmount = 0;
    carouselTrack.scrollTo({
        left: scrollAmount,
        behavior: 'smooth'
    });
});

// FAB interactions
const reportFab = document.getElementById('reportFab');
const chatFab = document.getElementById('chatFab');

reportFab.addEventListener('click', () => {
    alert('Report Issue form will open here');
});

chatFab.addEventListener('click', () => {
    alert('AI Assistant chat will open here');
});

// Smooth scroll for navigation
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

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Animate elements on scroll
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

document.querySelectorAll('.indicator-card, .chart-card, .awareness-card, .timeline-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Update time-based greeting
function updateGreeting() {
    const hour = new Date().getHours();
    const greeting = document.querySelector('.greeting');
    if (!greeting) return;
    
    let greetingText = 'Good Morning';
    if (hour >= 12 && hour < 17) {
        greetingText = 'Good Afternoon';
    } else if (hour >= 17) {
        greetingText = 'Good Evening';
    }
    
    greeting.textContent = `${greetingText}, Krishna`;
}

updateGreeting();

// Simulate real-time HMPI updates
setInterval(() => {
    const hmpiValue = document.getElementById('hmpiValue');
    const currentValue = parseInt(hmpiValue.textContent);
    const change = Math.floor(Math.random() * 10) - 5;
    const newValue = Math.max(0, Math.min(250, currentValue + change));
    hmpiValue.textContent = newValue;
    updateHMPI();
}, 30000); // Update every 30 seconds

console.log('Heavy Metal Pollution Monitoring System initialized');
