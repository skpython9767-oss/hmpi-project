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

// Reports Data Management
let reports = JSON.parse(localStorage.getItem('reports')) || [];
let currentView = 'feed';
let currentPage = 1;
const reportsPerPage = 10;
let selectedReports = new Set();

// Initialize with sample data if empty
if (reports.length === 0) {
    reports = [
        {
            id: 'RPT-001',
            name: 'Rajesh Kumar',
            email: 'rajesh@example.com',
            location: 'Sector 15, New Delhi',
            category: 'water',
            metal: 'lead',
            description: 'High lead concentration detected in drinking water supply',
            severity: 'critical',
            status: 'new',
            date: new Date('2024-11-15T10:30:00').toISOString(),
            photo: null,
            labFile: null,
            coordinates: { x: 350, y: 180 }
        },
        {
            id: 'RPT-002',
            name: 'Priya Sharma',
            email: 'priya@example.com',
            location: 'Andheri, Mumbai',
            category: 'soil',
            metal: 'cadmium',
            description: 'Soil contamination near industrial area',
            severity: 'high',
            status: 'verified',
            date: new Date('2024-11-14T14:20:00').toISOString(),
            photo: null,
            labFile: null,
            coordinates: { x: 280, y: 320 }
        },
        {
            id: 'RPT-003',
            name: 'Amit Patel',
            email: 'amit@example.com',
            location: 'Whitefield, Bangalore',
            category: 'air',
            metal: 'mercury',
            description: 'Mercury vapor detected near factory',
            severity: 'medium',
            status: 'resolved',
            date: new Date('2024-11-13T09:15:00').toISOString(),
            photo: null,
            labFile: null,
            coordinates: { x: 420, y: 380 }
        }
    ];
    saveReports();
}

function saveReports() {
    localStorage.setItem('reports', JSON.stringify(reports));
    updateAnalytics();
    renderReports();
}

// Update Analytics
function updateAnalytics() {
    document.getElementById('totalReports').textContent = reports.length;
    document.getElementById('verifiedReports').textContent = reports.filter(r => r.status === 'verified').length;
    document.getElementById('resolvedReports').textContent = reports.filter(r => r.status === 'resolved').length;
    document.getElementById('pendingReports').textContent = reports.filter(r => r.status === 'new').length;
}

// Modal Management
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    document.body.style.overflow = '';
}

// File Report Modal
document.getElementById('fileReportBtn').addEventListener('click', () => openModal('fileReportModal'));
document.getElementById('closeFileReport').addEventListener('click', () => closeModal('fileReportModal'));
document.getElementById('cancelReport').addEventListener('click', () => closeModal('fileReportModal'));

// Upload Lab Modal
document.getElementById('uploadLabBtn').addEventListener('click', () => openModal('uploadLabModal'));
document.getElementById('closeUploadLab').addEventListener('click', () => closeModal('uploadLabModal'));

// Close modals on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', function() {
        this.parentElement.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// File Upload Preview
document.getElementById('reportPhoto').addEventListener('change', function(e) {
    const file = e.target.files[0];
    const preview = document.getElementById('photoPreview');
    
    if (file) {
        if (file.size > 5 * 1024 * 1024) {
            showToast('File size must be less than 5MB', 'error');
            this.value = '';
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
        };
        reader.readAsDataURL(file);
    }
});

document.getElementById('reportLabFile').addEventListener('change', function(e) {
    const file = e.target.files[0];
    const info = document.getElementById('labFileInfo');
    
    if (file) {
        if (file.size > 10 * 1024 * 1024) {
            showToast('File size must be less than 10MB', 'error');
            this.value = '';
            return;
        }
        
        info.textContent = `File: ${file.name} (${(file.size / 1024).toFixed(2)} KB)`;
    }
});

// Submit Report Form
document.getElementById('reportForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const newReport = {
        id: 'RPT-' + String(reports.length + 1).padStart(3, '0'),
        name: document.getElementById('reportName').value,
        email: document.getElementById('reportEmail').value,
        location: document.getElementById('reportLocation').value,
        category: document.getElementById('reportCategory').value,
        metal: document.getElementById('reportMetal').value,
        description: document.getElementById('reportDescription').value,
        severity: calculateSeverity(),
        status: 'new',
        date: new Date().toISOString(),
        photo: document.getElementById('reportPhoto').files[0]?.name || null,
        labFile: document.getElementById('reportLabFile').files[0]?.name || null,
        coordinates: { x: Math.random() * 400 + 100, y: Math.random() * 300 + 50 }
    };
    
    reports.unshift(newReport);
    saveReports();
    
    this.reset();
    document.getElementById('photoPreview').innerHTML = '';
    document.getElementById('labFileInfo').textContent = '';
    
    closeModal('fileReportModal');
    showToast('Report submitted successfully!', 'success');
});

function calculateSeverity() {
    // Simple random severity for demo
    const severities = ['low', 'medium', 'high', 'critical'];
    return severities[Math.floor(Math.random() * severities.length)];
}

// View Toggle
document.getElementById('feedViewBtn').addEventListener('click', function() {
    currentView = 'feed';
    document.getElementById('feedViewBtn').classList.add('active');
    document.getElementById('tableViewBtn').classList.remove('active');
    document.getElementById('reportsFeed').classList.add('active');
    document.getElementById('reportsTable').classList.remove('active');
});

document.getElementById('tableViewBtn').addEventListener('click', function() {
    currentView = 'table';
    document.getElementById('tableViewBtn').classList.add('active');
    document.getElementById('feedViewBtn').classList.remove('active');
    document.getElementById('reportsTable').classList.add('active');
    document.getElementById('reportsFeed').classList.remove('active');
});

// Moderation Mode
document.getElementById('moderationMode').addEventListener('change', function() {
    const panel = document.getElementById('moderationPanel');
    const body = document.body;
    
    if (this.checked) {
        panel.classList.add('active');
        body.classList.add('moderation-mode');
    } else {
        panel.classList.remove('active');
        body.classList.remove('moderation-mode');
        selectedReports.clear();
        renderReports();
    }
});

// Render Reports
function renderReports() {
    const filteredReports = getFilteredReports();
    
    if (currentView === 'feed') {
        renderFeedView(filteredReports);
    } else {
        renderTableView(filteredReports);
    }
    
    renderMapMarkers(filteredReports);
    renderCharts();
}

function getFilteredReports() {
    let filtered = [...reports];
    
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const dateFilter = document.getElementById('dateFilter').value;
    const locationFilter = document.getElementById('locationFilter').value;
    const metalFilter = document.getElementById('metalFilter').value;
    const severityFilter = document.getElementById('severityFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;
    
    if (searchTerm) {
        filtered = filtered.filter(r => 
            r.id.toLowerCase().includes(searchTerm) ||
            r.description.toLowerCase().includes(searchTerm) ||
            r.location.toLowerCase().includes(searchTerm)
        );
    }
    
    if (dateFilter !== 'all') {
        const now = new Date();
        const filterDate = new Date();
        
        if (dateFilter === 'today') {
            filterDate.setHours(0, 0, 0, 0);
        } else if (dateFilter === 'week') {
            filterDate.setDate(now.getDate() - 7);
        } else if (dateFilter === 'month') {
            filterDate.setMonth(now.getMonth() - 1);
        }
        
        filtered = filtered.filter(r => new Date(r.date) >= filterDate);
    }
    
    if (locationFilter !== 'all') {
        filtered = filtered.filter(r => r.location.toLowerCase().includes(locationFilter));
    }
    
    if (metalFilter !== 'all') {
        filtered = filtered.filter(r => r.metal === metalFilter);
    }
    
    if (severityFilter !== 'all') {
        filtered = filtered.filter(r => r.severity === severityFilter);
    }
    
    if (statusFilter !== 'all') {
        filtered = filtered.filter(r => r.status === statusFilter);
    }
    
    return filtered;
}

function renderFeedView(filteredReports) {
    const feed = document.getElementById('reportsFeed');
    feed.innerHTML = '';
    
    if (filteredReports.length === 0) {
        feed.innerHTML = '<p style="text-align: center; padding: 40px; color: var(--text-secondary);">No reports found</p>';
        return;
    }
    
    filteredReports.forEach(report => {
        const card = document.createElement('div');
        card.className = 'report-card' + (selectedReports.has(report.id) ? ' selected' : '');
        card.innerHTML = `
            <input type="checkbox" class="report-checkbox" data-id="${report.id}" ${selectedReports.has(report.id) ? 'checked' : ''}>
            <div class="report-thumbnail">
                ${report.photo ? `<img src="placeholder.jpg" alt="Report">` : '<div style="display: flex; align-items: center; justify-content: center; height: 100%; font-size: 48px;">📷</div>'}
            </div>
            <div class="report-content">
                <div class="report-header">
                    <div>
                        <div class="report-title">${report.id} - ${report.location}</div>
                        <div class="report-meta">${formatDate(report.date)} • ${report.name}</div>
                    </div>
                    <div class="report-badges">
                        <span class="badge severity-${report.severity}">${report.severity}</span>
                        <span class="badge status-${report.status}">${report.status}</span>
                    </div>
                </div>
                <div class="report-description">${report.description}</div>
                <div class="report-actions">
                    <button class="action-btn" onclick="viewReport('${report.id}')">View</button>
                    <button class="action-btn verify" onclick="verifyReport('${report.id}')">Verify</button>
                    <button class="action-btn" onclick="resolveReport('${report.id}')">Resolve</button>
                    <button class="action-btn flag" onclick="flagReport('${report.id}')">Flag</button>
                </div>
            </div>
        `;
        
        const checkbox = card.querySelector('.report-checkbox');
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                selectedReports.add(report.id);
                card.classList.add('selected');
            } else {
                selectedReports.delete(report.id);
                card.classList.remove('selected');
            }
        });
        
        feed.appendChild(card);
    });
}

function renderTableView(filteredReports) {
    const tbody = document.getElementById('reportsTableBody');
    tbody.innerHTML = '';
    
    const start = (currentPage - 1) * reportsPerPage;
    const end = start + reportsPerPage;
    const pageReports = filteredReports.slice(start, end);
    
    pageReports.forEach(report => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><input type="checkbox" data-id="${report.id}" ${selectedReports.has(report.id) ? 'checked' : ''}></td>
            <td>${report.id}</td>
            <td>${formatDate(report.date)}</td>
            <td>${report.location}</td>
            <td>${report.metal}</td>
            <td>-</td>
            <td><span class="badge severity-${report.severity}">${report.severity}</span></td>
            <td><span class="badge status-${report.status}">${report.status}</span></td>
            <td>
                <button class="action-btn" onclick="viewReport('${report.id}')">View</button>
            </td>
        `;
        
        const checkbox = row.querySelector('input[type="checkbox"]');
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                selectedReports.add(report.id);
            } else {
                selectedReports.delete(report.id);
            }
        });
        
        tbody.appendChild(row);
    });
    
    renderPagination(filteredReports.length);
}

function renderPagination(totalReports) {
    const pagination = document.getElementById('pagination');
    const totalPages = Math.ceil(totalReports / reportsPerPage);
    
    pagination.innerHTML = '';
    
    const prevBtn = document.createElement('button');
    prevBtn.className = 'page-btn';
    prevBtn.textContent = '‹';
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = () => {
        if (currentPage > 1) {
            currentPage--;
            renderReports();
        }
    };
    pagination.appendChild(prevBtn);
    
    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = 'page-btn' + (i === currentPage ? ' active' : '');
        pageBtn.textContent = i;
        pageBtn.onclick = () => {
            currentPage = i;
            renderReports();
        };
        pagination.appendChild(pageBtn);
    }
    
    const nextBtn = document.createElement('button');
    nextBtn.className = 'page-btn';
    nextBtn.textContent = '›';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = () => {
        if (currentPage < totalPages) {
            currentPage++;
            renderReports();
        }
    };
    pagination.appendChild(nextBtn);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours} hours ago`;
    if (hours < 48) return 'Yesterday';
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// Report Actions
function viewReport(id) {
    const report = reports.find(r => r.id === id);
    if (!report) return;
    
    const content = document.getElementById('reportDetailContent');
    content.innerHTML = `
        <div style="padding: 24px;">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 24px;">
                <div>
                    <h3 style="font-size: 14px; color: var(--text-tertiary); margin-bottom: 8px;">Report ID</h3>
                    <p style="font-size: 18px; font-weight: 600;">${report.id}</p>
                </div>
                <div>
                    <h3 style="font-size: 14px; color: var(--text-tertiary); margin-bottom: 8px;">Status</h3>
                    <span class="badge status-${report.status}">${report.status}</span>
                </div>
                <div>
                    <h3 style="font-size: 14px; color: var(--text-tertiary); margin-bottom: 8px;">Location</h3>
                    <p style="font-size: 16px;">${report.location}</p>
                </div>
                <div>
                    <h3 style="font-size: 14px; color: var(--text-tertiary); margin-bottom: 8px;">Date</h3>
                    <p style="font-size: 16px;">${formatDate(report.date)}</p>
                </div>
            </div>
            
            <div style="margin-bottom: 24px;">
                <h3 style="font-size: 14px; color: var(--text-tertiary); margin-bottom: 8px;">Description</h3>
                <p style="font-size: 16px; line-height: 1.6;">${report.description}</p>
            </div>
            
            <div style="margin-bottom: 24px;">
                <h3 style="font-size: 14px; color: var(--text-tertiary); margin-bottom: 8px;">Reporter</h3>
                <p style="font-size: 16px;">${report.name} (${report.email})</p>
            </div>
            
            <div style="display: flex; gap: 12px;">
                <button class="btn-primary" onclick="verifyReport('${report.id}'); closeModal('reportDetailModal')">Verify Report</button>
                <button class="btn-secondary" onclick="downloadReport('${report.id}')">Download PDF</button>
                <button class="btn-secondary" onclick="generateQR('${report.id}')">Generate QR</button>
            </div>
        </div>
    `;
    
    openModal('reportDetailModal');
}

function verifyReport(id) {
    const report = reports.find(r => r.id === id);
    if (report) {
        report.status = 'verified';
        saveReports();
        showToast('Report verified successfully', 'success');
    }
}

function resolveReport(id) {
    const report = reports.find(r => r.id === id);
    if (report) {
        report.status = 'resolved';
        saveReports();
        showToast('Report marked as resolved', 'success');
    }
}

function flagReport(id) {
    const report = reports.find(r => r.id === id);
    if (report) {
        report.status = 'flagged';
        saveReports();
        showToast('Report flagged for review', 'info');
    }
}

function downloadReport(id) {
    showToast('Generating PDF report...', 'info');
    setTimeout(() => {
        showToast('Report downloaded successfully', 'success');
    }, 1000);
}

function generateQR(id) {
    showToast('QR code generated', 'success');
}

document.getElementById('closeReportDetail').addEventListener('click', () => closeModal('reportDetailModal'));

// Bulk Actions
document.getElementById('bulkVerify').addEventListener('click', () => {
    if (selectedReports.size === 0) {
        showToast('No reports selected', 'error');
        return;
    }
    
    selectedReports.forEach(id => {
        const report = reports.find(r => r.id === id);
        if (report) report.status = 'verified';
    });
    
    selectedReports.clear();
    saveReports();
    showToast(`${selectedReports.size} reports verified`, 'success');
});

document.getElementById('bulkResolve').addEventListener('click', () => {
    if (selectedReports.size === 0) {
        showToast('No reports selected', 'error');
        return;
    }
    
    selectedReports.forEach(id => {
        const report = reports.find(r => r.id === id);
        if (report) report.status = 'resolved';
    });
    
    selectedReports.clear();
    saveReports();
    showToast(`Reports resolved`, 'success');
});

document.getElementById('bulkFlag').addEventListener('click', () => {
    if (selectedReports.size === 0) {
        showToast('No reports selected', 'error');
        return;
    }
    
    selectedReports.forEach(id => {
        const report = reports.find(r => r.id === id);
        if (report) report.status = 'flagged';
    });
    
    selectedReports.clear();
    saveReports();
    showToast(`Reports flagged`, 'info');
});

document.getElementById('bulkExport').addEventListener('click', () => {
    if (selectedReports.size === 0) {
        showToast('No reports selected', 'error');
        return;
    }
    
    exportToCSV(Array.from(selectedReports).map(id => reports.find(r => r.id === id)));
});

// Filters
document.getElementById('applyFilters').addEventListener('click', () => {
    currentPage = 1;
    renderReports();
    showToast('Filters applied', 'info');
});

document.getElementById('clearFilters').addEventListener('click', () => {
    document.getElementById('searchInput').value = '';
    document.getElementById('dateFilter').value = 'all';
    document.getElementById('locationFilter').value = 'all';
    document.getElementById('metalFilter').value = 'all';
    document.getElementById('severityFilter').value = 'all';
    document.getElementById('statusFilter').value = 'all';
    currentPage = 1;
    renderReports();
    showToast('Filters cleared', 'info');
});

// Export Functions
document.getElementById('exportCSV').addEventListener('click', () => {
    exportToCSV(getFilteredReports());
});

document.getElementById('exportPDF').addEventListener('click', () => {
    showToast('Generating PDF export...', 'info');
    setTimeout(() => {
        window.print();
    }, 500);
});

function exportToCSV(data) {
    const headers = ['ID', 'Date', 'Location', 'Category', 'Metal', 'Severity', 'Status', 'Description'];
    const rows = data.map(r => [
        r.id,
        new Date(r.date).toLocaleDateString(),
        r.location,
        r.category,
        r.metal,
        r.severity,
        r.status,
        r.description
    ]);
    
    let csv = headers.join(',') + '\n';
    rows.forEach(row => {
        csv += row.map(cell => `"${cell}"`).join(',') + '\n';
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reports_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    showToast('CSV exported successfully', 'success');
}

// Map Markers
function renderMapMarkers(filteredReports) {
    const markersGroup = document.getElementById('mapMarkers');
    markersGroup.innerHTML = '';
    
    filteredReports.forEach(report => {
        if (report.coordinates) {
            const marker = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            marker.setAttribute('class', 'map-marker');
            marker.setAttribute('cx', report.coordinates.x);
            marker.setAttribute('cy', report.coordinates.y);
            marker.setAttribute('r', '8');
            marker.setAttribute('fill', getSeverityColor(report.severity));
            marker.setAttribute('stroke', 'white');
            marker.setAttribute('stroke-width', '2');
            
            marker.addEventListener('mouseenter', function(e) {
                showMapTooltip(e, report);
            });
            
            marker.addEventListener('mouseleave', function() {
                hideMapTooltip();
            });
            
            marker.addEventListener('click', function() {
                viewReport(report.id);
            });
            
            markersGroup.appendChild(marker);
        }
    });
}

function getSeverityColor(severity) {
    const colors = {
        low: '#27AE60',
        medium: '#F2C94C',
        high: '#F2994A',
        critical: '#EB5757'
    };
    return colors[severity] || '#2D9CDB';
}

let mapTooltip = null;

function showMapTooltip(e, report) {
    if (!mapTooltip) {
        mapTooltip = document.createElement('div');
        mapTooltip.style.cssText = `
            position: fixed;
            background: var(--bg-secondary);
            border: 1px solid var(--border-color);
            border-radius: 8px;
            padding: 12px;
            box-shadow: var(--shadow-md);
            z-index: 1000;
            pointer-events: none;
        `;
        document.body.appendChild(mapTooltip);
    }
    
    mapTooltip.innerHTML = `
        <div style="font-size: 12px; font-weight: 600; margin-bottom: 4px;">${report.id}</div>
        <div style="font-size: 11px; color: var(--text-secondary);">${report.location}</div>
        <div style="font-size: 11px; margin-top: 4px;">
            <span class="badge severity-${report.severity}">${report.severity}</span>
        </div>
    `;
    
    mapTooltip.style.left = e.pageX + 10 + 'px';
    mapTooltip.style.top = e.pageY + 10 + 'px';
    mapTooltip.style.display = 'block';
}

function hideMapTooltip() {
    if (mapTooltip) {
        mapTooltip.style.display = 'none';
    }
}

// Charts
function renderCharts() {
    renderMetalChart();
    renderTimeChart();
    renderSeverityChart();
}

function renderMetalChart() {
    const canvas = document.getElementById('metalChart');
    const ctx = canvas.getContext('2d');
    
    const metalCounts = {};
    reports.forEach(r => {
        metalCounts[r.metal] = (metalCounts[r.metal] || 0) + 1;
    });
    
    const metals = Object.keys(metalCounts);
    const counts = Object.values(metalCounts);
    const colors = ['#EB5757', '#2D9CDB', '#27AE60', '#F2C94C', '#9B51E0'];
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let total = counts.reduce((a, b) => a + b, 0);
    let currentAngle = -Math.PI / 2;
    
    metals.forEach((metal, i) => {
        const sliceAngle = (counts[i] / total) * 2 * Math.PI;
        
        ctx.beginPath();
        ctx.arc(150, 100, 80, currentAngle, currentAngle + sliceAngle);
        ctx.lineTo(150, 100);
        ctx.fillStyle = colors[i % colors.length];
        ctx.fill();
        
        currentAngle += sliceAngle;
    });
    
    // Legend
    ctx.font = '11px Inter';
    ctx.textAlign = 'left';
    metals.forEach((metal, i) => {
        ctx.fillStyle = colors[i % colors.length];
        ctx.fillRect(10, 10 + i * 20, 12, 12);
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-primary');
        ctx.fillText(metal + ': ' + counts[i], 28, 20 + i * 20);
    });
}

function renderTimeChart() {
    const canvas = document.getElementById('timeChart');
    const ctx = canvas.getContext('2d');
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Simple line chart with dummy data
    const data = [5, 8, 12, 15, 18, 22, 25];
    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    const padding = 30;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;
    const maxValue = Math.max(...data) * 1.2;
    
    // Draw line
    ctx.strokeStyle = '#2D9CDB';
    ctx.lineWidth = 2;
    ctx.beginPath();
    
    data.forEach((value, index) => {
        const x = padding + (index / (data.length - 1)) * chartWidth;
        const y = canvas.height - padding - (value / maxValue) * chartHeight;
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    
    ctx.stroke();
    
    // Draw points
    ctx.fillStyle = '#2D9CDB';
    data.forEach((value, index) => {
        const x = padding + (index / (data.length - 1)) * chartWidth;
        const y = canvas.height - padding - (value / maxValue) * chartHeight;
        
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
    });
}

function renderSeverityChart() {
    const canvas = document.getElementById('severityChart');
    const ctx = canvas.getContext('2d');
    
    const severityCounts = {
        low: reports.filter(r => r.severity === 'low').length,
        medium: reports.filter(r => r.severity === 'medium').length,
        high: reports.filter(r => r.severity === 'high').length,
        critical: reports.filter(r => r.severity === 'critical').length
    };
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const severities = Object.keys(severityCounts);
    const counts = Object.values(severityCounts);
    const colors = ['#27AE60', '#F2C94C', '#F2994A', '#EB5757'];
    
    const barWidth = 50;
    const spacing = 20;
    const maxValue = Math.max(...counts) * 1.2;
    const chartHeight = canvas.height - 40;
    
    severities.forEach((severity, i) => {
        const x = 30 + i * (barWidth + spacing);
        const barHeight = (counts[i] / maxValue) * chartHeight;
        const y = canvas.height - 20 - barHeight;
        
        ctx.fillStyle = colors[i];
        ctx.fillRect(x, y, barWidth, barHeight);
        
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-primary');
        ctx.font = '11px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(severity, x + barWidth / 2, canvas.height - 5);
        ctx.fillText(counts[i], x + barWidth / 2, y - 5);
    });
}

// Toast Notifications
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '✓',
        error: '✗',
        info: 'ℹ'
    };
    
    toast.innerHTML = `
        <div class="toast-icon">${icons[type] || 'ℹ'}</div>
        <div class="toast-message">${message}</div>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'toastSlideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Lab File Upload
document.getElementById('labFileInput').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    const preview = document.getElementById('csvPreview');
    preview.classList.add('active');
    preview.innerHTML = '<p style="padding: 20px; text-align: center;">Parsing CSV file...</p>';
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const text = e.target.result;
        const lines = text.split('\n').slice(0, 5);
        
        preview.innerHTML = `
            <h4 style="margin-bottom: 12px;">Preview (first 5 rows)</h4>
            <pre style="background: var(--bg-primary); padding: 16px; border-radius: 8px; overflow-x: auto; font-size: 12px;">${lines.join('\n')}</pre>
            <button class="btn-primary" style="margin-top: 16px;" onclick="processLabFile()">Process File</button>
        `;
    };
    reader.readAsText(file);
});

function processLabFile() {
    showToast('Lab report processed successfully', 'success');
    closeModal('uploadLabModal');
}

document.getElementById('downloadTemplate').addEventListener('click', () => {
    const template = 'Sample ID,Location,Metal,Concentration (mg/L),Date\nSMP-001,Delhi,Lead,0.015,2024-11-15\nSMP-002,Mumbai,Mercury,0.002,2024-11-15';
    const blob = new Blob([template], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lab_report_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);
});

// Select All
document.getElementById('selectAll').addEventListener('change', function() {
    const checkboxes = document.querySelectorAll('.reports-table tbody input[type="checkbox"]');
    checkboxes.forEach(cb => {
        cb.checked = this.checked;
        const id = cb.getAttribute('data-id');
        if (this.checked) {
            selectedReports.add(id);
        } else {
            selectedReports.delete(id);
        }
    });
});

// Initialize
updateAnalytics();
renderReports();

console.log('Reports page initialized successfully');
