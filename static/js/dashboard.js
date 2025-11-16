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

// Dummy Data
const reportsData = [
    { date: '2024-11-15', location: 'New Delhi', metal: 'Lead (Pb)', level: '0.025 mg/L', status: 'investigating' },
    { date: '2024-11-15', location: 'Mumbai', metal: 'Mercury (Hg)', level: '0.008 mg/L', status: 'verified' },
    { date: '2024-11-14', location: 'Bangalore', metal: 'Cadmium (Cd)', level: '2.3 ppm', status: 'resolved' },
    { date: '2024-11-14', location: 'Chennai', metal: 'Arsenic (As)', level: '0.012 mg/L', status: 'pending' },
    { date: '2024-11-13', location: 'Kolkata', metal: 'Lead (Pb)', level: '0.018 mg/L', status: 'verified' },
    { date: '2024-11-13', location: 'Hyderabad', metal: 'Chromium (Cr)', level: '0.05 mg/L', status: 'investigating' },
    { date: '2024-11-12', location: 'Pune', metal: 'Mercury (Hg)', level: '0.006 mg/L', status: 'resolved' },
    { date: '2024-11-12', location: 'Ahmedabad', metal: 'Cadmium (Cd)', level: '1.8 ppm', status: 'verified' }
];

// Populate Reports Table
function populateReportsTable() {
    const tbody = document.getElementById('reportsTableBody');
    tbody.innerHTML = '';
    
    reportsData.forEach(report => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${report.date}</td>
            <td>${report.location}</td>
            <td>${report.metal}</td>
            <td>${report.level}</td>
            <td><span class="table-badge ${report.status}">${capitalizeFirst(report.status)}</span></td>
        `;
        tbody.appendChild(row);
    });
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

populateReportsTable();

// Chart.js - Pollution Trend Chart
function createTrendChart() {
    const ctx = document.getElementById('trendChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
            datasets: [
                {
                    label: 'Lead (Pb)',
                    data: [65, 72, 68, 81, 76, 85],
                    borderColor: '#EB5757',
                    backgroundColor: 'rgba(235, 87, 87, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Mercury (Hg)',
                    data: [45, 52, 48, 55, 58, 62],
                    borderColor: '#2D9CDB',
                    backgroundColor: 'rgba(45, 156, 219, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Cadmium (Cd)',
                    data: [35, 38, 42, 45, 48, 52],
                    borderColor: '#27AE60',
                    backgroundColor: 'rgba(39, 174, 96, 0.1)',
                    tension: 0.4,
                    fill: true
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
                        padding: 15,
                        font: { family: 'Inter' }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0, 0, 0, 0.05)' },
                    ticks: { font: { family: 'Inter' } }
                },
                x: {
                    grid: { display: false },
                    ticks: { font: { family: 'Inter' } }
                }
            }
        }
    });
}

// Chart.js - Metal Proportion Chart
function createProportionChart() {
    const ctx = document.getElementById('proportionChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Lead', 'Mercury', 'Cadmium', 'Arsenic', 'Chromium'],
            datasets: [{
                data: [32, 24, 18, 16, 10],
                backgroundColor: ['#EB5757', '#2D9CDB', '#27AE60', '#F2C94C', '#9B51E0'],
                borderWidth: 0,
                hoverOffset: 10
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
                        padding: 15,
                        font: { family: 'Inter' }
                    }
                }
            }
        }
    });
}

// Chart.js - Region Risk Comparison Chart
function createComparisonChart() {
    const ctx = document.getElementById('comparisonChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad'],
            datasets: [
                {
                    label: 'Water Quality Index',
                    data: [156, 142, 98, 112, 168, 125, 105, 138],
                    backgroundColor: '#2D9CDB',
                    borderRadius: 8
                },
                {
                    label: 'Soil Quality Index',
                    data: [145, 132, 88, 102, 158, 115, 95, 128],
                    backgroundColor: '#27AE60',
                    borderRadius: 8
                },
                {
                    label: 'Air Quality Index',
                    data: [165, 152, 108, 122, 178, 135, 115, 148],
                    backgroundColor: '#F2C94C',
                    borderRadius: 8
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
                        padding: 15,
                        font: { family: 'Inter' }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 200,
                    grid: { color: 'rgba(0, 0, 0, 0.05)' },
                    ticks: { font: { family: 'Inter' } }
                },
                x: {
                    grid: { display: false },
                    ticks: { font: { family: 'Inter' } }
                }
            }
        }
    });
}

// Initialize all charts
setTimeout(() => {
    createTrendChart();
    createProportionChart();
    createComparisonChart();
}, 100);

// Filter functionality
const applyFiltersBtn = document.getElementById('applyFilters');
const timeFilter = document.getElementById('timeFilter');
const locationFilter = document.getElementById('locationFilter');
const metalFilter = document.getElementById('metalFilter');

applyFiltersBtn.addEventListener('click', () => {
    const time = timeFilter.value;
    const location = locationFilter.value;
    const metal = metalFilter.value;
    
    console.log('Filters applied:', { time, location, metal });
    
    applyFiltersBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M14 2L6 10L2 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        Applied!
    `;
    
    setTimeout(() => {
        applyFiltersBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M14 2L6 10L2 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Apply Filters
        `;
    }, 2000);
});

// Hotspot Map Interactions
const hotspots = document.querySelectorAll('.hotspot');
const tooltip = document.createElement('div');
tooltip.className = 'hotspot-tooltip';
document.body.appendChild(tooltip);

hotspots.forEach(hotspot => {
    hotspot.addEventListener('mouseenter', function(e) {
        const location = this.getAttribute('data-location');
        const level = this.getAttribute('data-level');
        
        let status = 'Good';
        if (level > 200) status = 'Hazardous';
        else if (level > 100) status = 'Unhealthy';
        else if (level > 50) status = 'Moderate';
        
        tooltip.innerHTML = `<h4>${location}</h4><p>HMPI: ${level} - ${status}</p>`;
        tooltip.classList.add('show');
    });
    
    hotspot.addEventListener('mousemove', function(e) {
        tooltip.style.left = (e.pageX + 15) + 'px';
        tooltip.style.top = (e.pageY + 15) + 'px';
    });
    
    hotspot.addEventListener('mouseleave', function() {
        tooltip.classList.remove('show');
    });
    
    hotspot.addEventListener('click', function() {
        const location = this.getAttribute('data-location');
        alert(`Viewing detailed data for ${location}`);
    });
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

document.querySelectorAll('.summary-card, .chart-card, .alert-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Real-time data simulation
function simulateRealTimeUpdate() {
    const summaryCards = document.querySelectorAll('.summary-card .card-value');
    summaryCards.forEach(card => {
        const currentValue = parseInt(card.textContent.replace(/,/g, ''));
        if (!isNaN(currentValue)) {
            const change = Math.floor(Math.random() * 10) - 5;
            const newValue = Math.max(0, currentValue + change);
            animateValue(card, currentValue, newValue, 1000);
        }
    });
}

function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, 16);
}

setInterval(simulateRealTimeUpdate, 30000);

// Add ripple effect CSS
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    @keyframes ripple-animation {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

console.log('Dashboard initialized successfully');
