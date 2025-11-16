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

// Tab Switching
const tabButtons = document.querySelectorAll('.tab-button');
const calculatorPanels = document.querySelectorAll('.calculator-panel');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');
        
        // Remove active class from all buttons and panels
        tabButtons.forEach(btn => btn.classList.remove('active'));
        calculatorPanels.forEach(panel => panel.classList.remove('active'));
        
        // Add active class to clicked button and corresponding panel
        button.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
        
        // Scroll to top of calculator section
        document.querySelector('.calculators-section').scrollIntoView({ behavior: 'smooth' });
    });
});

// HMPI Calculator
const hmpiForm = document.getElementById('hmpiForm');
const hmpiResult = document.getElementById('hmpiResult');

hmpiForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const ph = parseFloat(document.getElementById('hmpiPh').value);
    const tds = parseFloat(document.getElementById('hmpiTds').value);
    const lead = parseFloat(document.getElementById('hmpiLead').value);
    const cadmium = parseFloat(document.getElementById('hmpiCadmium').value);
    const mercury = parseFloat(document.getElementById('hmpiMercury').value);
    const arsenic = parseFloat(document.getElementById('hmpiArsenic').value);
    
    // HMPI Calculation (simplified formula)
    // HMPI = Σ(Ci/Si) × Wi where Ci = concentration, Si = standard, Wi = weight
    const standards = {
        lead: 0.01,
        cadmium: 0.003,
        mercury: 0.001,
        arsenic: 0.01
    };
    
    const weights = {
        lead: 0.25,
        cadmium: 0.25,
        mercury: 0.30,
        arsenic: 0.20
    };
    
    let hmpi = 0;
    hmpi += (lead / standards.lead) * weights.lead * 100;
    hmpi += (cadmium / standards.cadmium) * weights.cadmium * 100;
    hmpi += (mercury / standards.mercury) * weights.mercury * 100;
    hmpi += (arsenic / standards.arsenic) * weights.arsenic * 100;
    
    // pH factor
    if (ph < 6.5 || ph > 8.5) {
        hmpi *= 1.2;
    }
    
    // TDS factor
    if (tds > 500) {
        hmpi *= 1.1;
    }
    
    hmpi = Math.round(hmpi);
    
    // Display result
    hmpiResult.classList.add('active');
    animateHMPIGauge(hmpi);
    updateHMPIStatus(hmpi);
    drawHMPITrendChart();
    
    // Scroll to result
    hmpiResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

function animateHMPIGauge(score) {
    const gaugeFill = document.getElementById('hmpiGaugeFill');
    const scoreText = document.getElementById('hmpiScoreText');
    
    const circumference = 251.2;
    const maxScore = 300;
    const normalizedScore = Math.min(score, maxScore);
    const offset = circumference - (normalizedScore / maxScore) * circumference;
    
    let currentScore = 0;
    const duration = 2000;
    const increment = score / (duration / 16);
    
    const timer = setInterval(() => {
        currentScore += increment;
        if (currentScore >= score) {
            currentScore = score;
            clearInterval(timer);
        }
        
        scoreText.textContent = Math.round(currentScore);
        const currentOffset = circumference - (Math.min(currentScore, maxScore) / maxScore) * circumference;
        gaugeFill.style.strokeDashoffset = currentOffset;
    }, 16);
}

function updateHMPIStatus(score) {
    const statusText = document.getElementById('hmpiStatusText');
    const statusDetail = document.getElementById('hmpiStatusDetail');
    const riskLevel = document.getElementById('hmpiRiskLevel');
    
    let status, risk;
    
    if (score < 50) {
        status = 'Good';
        risk = 'Low';
    } else if (score < 100) {
        status = 'Moderate';
        risk = 'Medium';
    } else if (score < 200) {
        status = 'Unhealthy';
        risk = 'High';
    } else {
        status = 'Hazardous';
        risk = 'Very High';
    }
    
    statusText.textContent = status;
    statusDetail.textContent = status;
    riskLevel.textContent = risk;
}

function drawHMPITrendChart() {
    const canvas = document.getElementById('hmpiTrendChart');
    const ctx = canvas.getContext('2d');
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Dummy trend data
    const data = [120, 135, 128, 145, 156, 150, 142];
    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    const padding = 40;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;
    const maxValue = Math.max(...data) * 1.2;
    
    // Draw axes
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--border-color');
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.stroke();
    
    // Draw line
    ctx.strokeStyle = '#2D9CDB';
    ctx.lineWidth = 3;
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
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
    });
    
    // Draw labels
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-tertiary');
    ctx.font = '12px Inter';
    ctx.textAlign = 'center';
    
    labels.forEach((label, index) => {
        const x = padding + (index / (data.length - 1)) * chartWidth;
        ctx.fillText(label, x, canvas.height - padding + 20);
    });
}

// Water Safety Calculator
const waterForm = document.getElementById('waterForm');
const waterResult = document.getElementById('waterResult');

const metalLimits = {
    lead: { who: 0.01, cpcb: 0.01, epa: 0.015 },
    mercury: { who: 0.001, cpcb: 0.001, epa: 0.002 },
    cadmium: { who: 0.003, cpcb: 0.003, epa: 0.005 },
    arsenic: { who: 0.01, cpcb: 0.01, epa: 0.01 },
    chromium: { who: 0.05, cpcb: 0.05, epa: 0.1 }
};

waterForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const source = document.getElementById('waterSource').value;
    const metal = document.getElementById('waterMetal').value;
    const concentration = parseFloat(document.getElementById('waterConcentration').value);
    
    const limits = metalLimits[metal];
    const isSafe = concentration <= limits.who;
    
    // Update safety indicator
    const indicator = document.getElementById('waterSafetyIndicator');
    const icon = document.getElementById('waterIndicatorIcon');
    const text = document.getElementById('waterIndicatorText');
    
    if (isSafe) {
        indicator.style.background = 'rgba(39, 174, 96, 0.1)';
        icon.textContent = '✓';
        icon.style.background = '#27AE60';
        text.textContent = 'SAFE';
        text.style.color = '#27AE60';
    } else {
        indicator.style.background = 'rgba(235, 87, 87, 0.1)';
        icon.textContent = '✗';
        icon.style.background = '#EB5757';
        text.textContent = 'UNSAFE';
        text.style.color = '#EB5757';
    }
    
    // Update limits table
    const tbody = document.getElementById('waterLimitsBody');
    tbody.innerHTML = `
        <tr>
            <td>WHO</td>
            <td>${limits.who} mg/L</td>
            <td class="${concentration <= limits.who ? 'status-pass' : 'status-fail'}">
                ${concentration <= limits.who ? 'PASS' : 'FAIL'}
            </td>
        </tr>
        <tr>
            <td>CPCB (India)</td>
            <td>${limits.cpcb} mg/L</td>
            <td class="${concentration <= limits.cpcb ? 'status-pass' : 'status-fail'}">
                ${concentration <= limits.cpcb ? 'PASS' : 'FAIL'}
            </td>
        </tr>
        <tr>
            <td>EPA (USA)</td>
            <td>${limits.epa} mg/L</td>
            <td class="${concentration <= limits.epa ? 'status-pass' : 'status-fail'}">
                ${concentration <= limits.epa ? 'PASS' : 'FAIL'}
            </td>
        </tr>
    `;
    
    // Update recommendations
    const actionsList = document.getElementById('waterActionsList');
    actionsList.innerHTML = '';
    
    const actions = isSafe ? [
        'Continue regular monitoring',
        'Maintain current water treatment practices',
        'Test water quarterly for quality assurance'
    ] : [
        'Stop using this water source immediately',
        'Install appropriate filtration system',
        'Contact local water authority',
        'Get water tested by certified laboratory',
        'Consider alternative water sources'
    ];
    
    actions.forEach(action => {
        const li = document.createElement('li');
        li.textContent = action;
        actionsList.appendChild(li);
    });
    
    waterResult.classList.add('active');
    waterResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// Health Risk Calculator
const healthForm = document.getElementById('healthForm');
const healthResult = document.getElementById('healthResult');
const healthWaterIntake = document.getElementById('healthWaterIntake');
const healthWaterValue = document.getElementById('healthWaterValue');

healthWaterIntake.addEventListener('input', function() {
    healthWaterValue.textContent = this.value + ' L';
});

healthForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const age = parseInt(document.getElementById('healthAge').value);
    const weight = parseFloat(document.getElementById('healthWeight').value);
    const waterIntake = parseFloat(document.getElementById('healthWaterIntake').value);
    const metal = document.getElementById('healthMetal').value;
    const concentration = parseFloat(document.getElementById('healthConcentration').value);
    
    // Calculate weekly exposure
    const dailyExposure = waterIntake * concentration; // mg/day
    const weeklyExposure = dailyExposure * 7; // mg/week
    const exposurePerKg = weeklyExposure / weight; // mg/kg/week
    
    // Display exposure
    document.getElementById('healthExposureValue').textContent = weeklyExposure.toFixed(4) + ' mg';
    document.getElementById('healthExposurePerKg').textContent = exposurePerKg.toFixed(4) + ' mg/kg body weight';
    
    // Calculate risk level
    const safeLimit = metalLimits[metal].who;
    const riskRatio = concentration / safeLimit;
    
    let riskLevel, riskCategory, advice, meterWidth;
    
    if (riskRatio <= 1) {
        riskLevel = 'low';
        riskCategory = 'Low Risk';
        meterWidth = 25;
        advice = 'Your exposure levels are within safe limits. Continue monitoring your water quality regularly.';
    } else if (riskRatio <= 2) {
        riskLevel = 'moderate';
        riskCategory = 'Moderate Risk';
        meterWidth = 55;
        advice = 'Your exposure is above safe limits. Consider using filtered water and consult a healthcare provider.';
    } else {
        riskLevel = 'high';
        riskCategory = 'High Risk';
        meterWidth = 85;
        advice = 'Your exposure is significantly above safe limits. Stop using this water immediately and seek medical advice.';
    }
    
    // Update meter
    const meterFill = document.getElementById('healthMeterFill');
    meterFill.style.width = meterWidth + '%';
    
    // Update risk category
    const categoryElement = document.getElementById('healthRiskCategory');
    categoryElement.textContent = riskCategory;
    categoryElement.className = 'risk-category ' + riskLevel;
    
    // Update advice
    document.getElementById('healthAdviceText').textContent = advice;
    
    healthResult.classList.add('active');
    healthResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// Industry Compliance Calculator
const industryForm = document.getElementById('industryForm');
const industryResult = document.getElementById('industryResult');

const industryLimits = {
    lead: 0.1,
    mercury: 0.01,
    cadmium: 0.2,
    chromium: 2.0,
    nickel: 3.0,
    zinc: 5.0
};

industryForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const category = document.getElementById('industryCategory').value;
    const metal = document.getElementById('industryMetal').value;
    const concentration = parseFloat(document.getElementById('industryConcentration').value);
    const volume = parseFloat(document.getElementById('industryVolume').value);
    
    const limit = industryLimits[metal];
    const isCompliant = concentration <= limit;
    const difference = concentration - limit;
    
    // Update status badge
    const statusBadge = document.getElementById('industryStatusBadge');
    statusBadge.textContent = isCompliant ? 'COMPLIANT' : 'NON-COMPLIANT';
    statusBadge.className = 'status-badge ' + (isCompliant ? '' : 'non-compliant');
    
    // Update details
    document.getElementById('industryMeasured').textContent = concentration.toFixed(2) + ' mg/L';
    document.getElementById('industryLimit').textContent = limit.toFixed(2) + ' mg/L';
    document.getElementById('industryDifference').textContent = 
        (isCompliant ? '-' : '+') + Math.abs(difference).toFixed(2) + ' mg/L';
    
    // Draw compliance chart
    drawComplianceChart(concentration, limit);
    
    industryResult.classList.add('active');
    industryResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

function drawComplianceChart(measured, limit) {
    const canvas = document.getElementById('industryComplianceChart');
    const ctx = canvas.getContext('2d');
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const padding = 40;
    const barHeight = 50;
    const maxValue = Math.max(measured, limit) * 1.3;
    const chartWidth = canvas.width - padding * 2;
    
    // Draw limit bar
    const limitWidth = (limit / maxValue) * chartWidth;
    ctx.fillStyle = '#27AE60';
    ctx.fillRect(padding, 50, limitWidth, barHeight);
    
    // Draw measured bar
    const measuredWidth = (measured / maxValue) * chartWidth;
    ctx.fillStyle = measured <= limit ? '#2D9CDB' : '#EB5757';
    ctx.fillRect(padding, 120, measuredWidth, barHeight);
    
    // Draw labels
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-primary');
    ctx.font = '14px Inter';
    ctx.textAlign = 'left';
    
    ctx.fillText('Allowed Limit', padding, 40);
    ctx.fillText('Your Measurement', padding, 110);
    
    // Draw values
    ctx.textAlign = 'right';
    ctx.fillText(limit.toFixed(2) + ' mg/L', padding + limitWidth - 10, 80);
    ctx.fillText(measured.toFixed(2) + ' mg/L', padding + measuredWidth - 10, 150);
}

// Download Report Button
document.getElementById('industryDownloadReport').addEventListener('click', function() {
    alert('Compliance report will be generated and downloaded as PDF.\n\nThis is a demo feature.');
});

// Sidebar Buttons
document.querySelector('.lab-card .sidebar-button').addEventListener('click', function() {
    alert('Lab finder feature coming soon!\n\nYou will be able to find certified testing laboratories near your location.');
});

// CTA Buttons
document.querySelectorAll('.cta-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const text = this.textContent.trim();
        console.log('CTA clicked:', text);
        alert(`${text} feature will open here.`);
    });
});

// Form Validation
document.querySelectorAll('input[type="number"]').forEach(input => {
    input.addEventListener('input', function() {
        if (this.value < 0) {
            this.value = 0;
        }
    });
});

console.log('Calculators page initialized successfully');
