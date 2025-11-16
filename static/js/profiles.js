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

// Role Data
const roleData = {
    government: {
        icon: '🏛️',
        title: 'Government Authority',
        description: 'Access comprehensive tools for policy-making, report verification, and national-level analytics.',
        responsibilities: [
            'Verify and approve citizen reports',
            'Monitor pollution trends across regions',
            'Implement policy decisions based on data',
            'Coordinate with other government agencies',
            'Manage compliance and enforcement'
        ],
        tools: [
            'National Analytics Dashboard',
            'Report Moderation Panel',
            'Policy Implementation Tools',
            'Inter-agency Communication System',
            'Compliance Tracking System'
        ],
        permissions: 'Full access to all reports, analytics, and moderation tools',
        metrics: [
            { value: '1,247', label: 'Total Reports' },
            { value: '89', label: 'Pending Review' },
            { value: '98%', label: 'Response Rate' }
        ]
    },
    researcher: {
        icon: '🔬',
        title: 'Researcher',
        description: 'Upload research data, access comprehensive datasets, and collaborate with the scientific community.',
        responsibilities: [
            'Conduct environmental research studies',
            'Upload and share research datasets',
            'Analyze pollution trends and patterns',
            'Publish findings and reports',
            'Collaborate with other researchers'
        ],
        tools: [
            'Research Data Upload Portal',
            'Dataset Download Center',
            'Statistical Analysis Tools',
            'Research Collaboration Platform',
            'Publication Management System'
        ],
        permissions: 'Upload data, download datasets, access research tools',
        metrics: [
            { value: '342', label: 'Datasets' },
            { value: '28', label: 'Active Studies' },
            { value: '156', label: 'Citations' }
        ]
    },
    ngo: {
        icon: '🤝',
        title: 'NGO / Activist',
        description: 'Organize community events, manage volunteers, and drive environmental awareness campaigns.',
        responsibilities: [
            'Organize cleanup drives and awareness events',
            'Recruit and manage volunteers',
            'Track donations and funding',
            'Engage with local communities',
            'Advocate for environmental policies'
        ],
        tools: [
            'Event Management System',
            'Volunteer Coordination Platform',
            'Donation Tracking Dashboard',
            'Community Engagement Tools',
            'Campaign Management System'
        ],
        permissions: 'Create events, manage volunteers, track campaigns',
        metrics: [
            { value: '156', label: 'Volunteers' },
            { value: '12', label: 'Active Events' },
            { value: '₹2.4M', label: 'Funds Raised' }
        ]
    },
    industry: {
        icon: '🏭',
        title: 'Industry',
        description: 'Submit compliance reports, track CSR initiatives, and maintain environmental audit records.',
        responsibilities: [
            'Submit regular compliance reports',
            'Monitor effluent discharge levels',
            'Implement CSR environmental programs',
            'Maintain audit documentation',
            'Respond to regulatory requirements'
        ],
        tools: [
            'Compliance Reporting Portal',
            'Effluent Monitoring Dashboard',
            'CSR Initiative Tracker',
            'Audit Management System',
            'Regulatory Communication Platform'
        ],
        permissions: 'Submit reports, track compliance, manage audits',
        metrics: [
            { value: '45', label: 'Reports Filed' },
            { value: '98%', label: 'Compliance Rate' },
            { value: '12', label: 'CSR Projects' }
        ]
    },
    student: {
        icon: '🎓',
        title: 'Student',
        description: 'Learn about environmental issues, take quizzes, and participate in educational projects.',
        responsibilities: [
            'Complete environmental learning modules',
            'Take quizzes and assessments',
            'Upload educational projects',
            'Participate in student competitions',
            'Earn certificates and badges'
        ],
        tools: [
            'Interactive Learning Modules',
            'Quiz and Assessment System',
            'Project Upload Portal',
            'Student Competition Platform',
            'Achievement Tracking Dashboard'
        ],
        permissions: 'Access learning content, take quizzes, upload projects',
        metrics: [
            { value: '24', label: 'Modules' },
            { value: '85%', label: 'Progress' },
            { value: '8', label: 'Badges Earned' }
        ]
    },
    citizen: {
        icon: '👤',
        title: 'Citizen',
        description: 'Report pollution issues, receive alerts, and track environmental conditions in your area.',
        responsibilities: [
            'Report pollution incidents',
            'Monitor local environmental conditions',
            'Receive pollution alerts',
            'Track report status',
            'Participate in community initiatives'
        ],
        tools: [
            'Pollution Reporting Form',
            'Alert Notification System',
            'Hotspot Map Viewer',
            'Report Tracking Dashboard',
            'Community Forum'
        ],
        permissions: 'Submit reports, view alerts, track submissions',
        metrics: [
            { value: '8', label: 'Reports Filed' },
            { value: '3', label: 'Active Alerts' },
            { value: '5', label: 'Verified' }
        ]
    },
    evaluator: {
        icon: '📋',
        title: 'Evaluator / Auditor',
        description: 'Evaluate system features, download demo reports, and provide comprehensive feedback.',
        responsibilities: [
            'Evaluate system functionality',
            'Test features and workflows',
            'Download demo reports',
            'Provide detailed feedback',
            'Assess compliance with standards'
        ],
        tools: [
            'System Evaluation Dashboard',
            'Feature Testing Tools',
            'Demo Report Generator',
            'Feedback Submission Portal',
            'Compliance Assessment Tools'
        ],
        permissions: 'Access all features, download reports, submit feedback',
        metrics: [
            { value: '15', label: 'Audits Done' },
            { value: '92%', label: 'System Score' },
            { value: '48', label: 'Recommendations' }
        ]
    },
    guest: {
        icon: '🌐',
        title: 'Guest / Public User',
        description: 'Browse public information, access awareness modules, and learn about environmental safety.',
        responsibilities: [
            'Browse public pollution data',
            'Read awareness articles',
            'Access safety guidelines',
            'View public statistics',
            'Learn about environmental issues'
        ],
        tools: [
            'Public Data Browser',
            'Awareness Module Library',
            'Safety Guide Repository',
            'Statistics Dashboard',
            'Educational Resources'
        ],
        permissions: 'View public data, access learning resources',
        metrics: [
            { value: '50+', label: 'Resources' },
            { value: 'Free', label: 'Access' },
            { value: '∞', label: 'Learning' }
        ]
    }
};

// Open Role Modal
function openRoleModal(roleKey) {
    const role = roleData[roleKey];
    if (!role) return;
    
    const modal = document.getElementById('roleModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = role.title;
    
    modalBody.innerHTML = `
        <div class="modal-section">
            <div style="text-align: center; margin-bottom: 24px;">
                <div style="font-size: 64px; margin-bottom: 16px;">${role.icon}</div>
                <p style="font-size: 16px; color: var(--text-secondary);">${role.description}</p>
            </div>
        </div>
        
        <div class="modal-section">
            <h3>Key Responsibilities</h3>
            <ul>
                ${role.responsibilities.map(r => `<li>${r}</li>`).join('')}
            </ul>
        </div>
        
        <div class="modal-section">
            <h3>Available Tools</h3>
            <ul>
                ${role.tools.map(t => `<li>${t}</li>`).join('')}
            </ul>
        </div>
        
        <div class="modal-section">
            <h3>Permissions</h3>
            <p>${role.permissions}</p>
        </div>
        
        <div class="modal-section">
            <h3>Dashboard Preview</h3>
            <div class="modal-metrics">
                ${role.metrics.map(m => `
                    <div class="metric-card">
                        <span class="metric-value">${m.value}</span>
                        <span class="metric-label">${m.label}</span>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="modal-actions">
            <button class="modal-btn primary" onclick="registerRole('${roleKey}')">Register as ${role.title}</button>
            <button class="modal-btn secondary" onclick="closeRoleModal()">Close</button>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Role Modal
function closeRoleModal() {
    const modal = document.getElementById('roleModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Register Role
function registerRole(roleKey) {
    const role = roleData[roleKey];
    alert(`Registration for ${role.title} will open here.\n\nYou will be redirected to the registration form.`);
    closeRoleModal();
}

// Modal Close Button
document.getElementById('closeModal').addEventListener('click', closeRoleModal);

// Close modal on overlay click
document.querySelector('.modal-overlay').addEventListener('click', closeRoleModal);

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

// Role Card Hover Effects
const roleCards = document.querySelectorAll('.role-card');

roleCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    // Close modal on Escape
    if (e.key === 'Escape') {
        const modal = document.getElementById('roleModal');
        if (modal.classList.contains('active')) {
            closeRoleModal();
        }
        
        // Close all FAQ items
        faqItems.forEach(faq => faq.classList.remove('active'));
    }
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
document.querySelectorAll('.role-card, .faq-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Analytics Tracking (Demo)
function trackRoleClick(roleKey) {
    console.log(`Role clicked: ${roleKey}`);
    // In production, this would send analytics data
}

// Add click tracking to role cards
roleCards.forEach(card => {
    card.addEventListener('click', function() {
        const roleKey = this.getAttribute('data-role');
        trackRoleClick(roleKey);
    });
});

// Print Functionality
function printPage() {
    window.print();
}

// Export Role Comparison
function exportComparison() {
    const table = document.querySelector('.comparison-table');
    let csv = '';
    
    // Headers
    const headers = Array.from(table.querySelectorAll('thead th')).map(th => th.textContent);
    csv += headers.join(',') + '\n';
    
    // Rows
    const rows = table.querySelectorAll('tbody tr');
    rows.forEach(row => {
        const cells = Array.from(row.querySelectorAll('td')).map(td => {
            return '"' + td.textContent.trim().replace(/"/g, '""') + '"';
        });
        csv += cells.join(',') + '\n';
    });
    
    // Download
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'role_comparison.csv';
    a.click();
    window.URL.revokeObjectURL(url);
}

// Add keyboard shortcuts info
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + P for print
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        printPage();
    }
    
    // Ctrl/Cmd + E for export
    if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault();
        exportComparison();
    }
});

console.log('Profiles page initialized successfully');
console.log('Available roles:', Object.keys(roleData));
