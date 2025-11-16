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

// Safety Tabs
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');
        
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        button.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
    });
});

// Quiz Logic
let currentQuestion = 1;
let score = 0;
const totalQuestions = 3;

const quizQuestions = document.querySelectorAll('.quiz-question');
const quizResult = document.getElementById('quizResult');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const quizRestart = document.getElementById('quizRestart');

document.querySelectorAll('.quiz-option').forEach(option => {
    option.addEventListener('click', function() {
        if (this.disabled) return;
        
        const isCorrect = this.getAttribute('data-correct') === 'true';
        const allOptions = this.parentElement.querySelectorAll('.quiz-option');
        
        allOptions.forEach(opt => {
            opt.disabled = true;
            if (opt.getAttribute('data-correct') === 'true') {
                opt.classList.add('correct');
            }
        });
        
        if (isCorrect) {
            score++;
            this.classList.add('correct');
        } else {
            this.classList.add('incorrect');
        }
        
        setTimeout(() => {
            if (currentQuestion < totalQuestions) {
                currentQuestion++;
                showQuestion(currentQuestion);
                updateProgress();
            } else {
                showResult();
            }
        }, 1500);
    });
});

function showQuestion(questionNum) {
    quizQuestions.forEach(q => q.classList.remove('active'));
    document.querySelector(`[data-question="${questionNum}"]`).classList.add('active');
}

function updateProgress() {
    const progress = (currentQuestion / totalQuestions) * 100;
    progressFill.style.width = progress + '%';
    progressText.textContent = `Question ${currentQuestion} of ${totalQuestions}`;
}

function showResult() {
    quizQuestions.forEach(q => q.classList.remove('active'));
    quizResult.classList.add('active');
    
    const resultIcon = document.getElementById('resultIcon');
    const resultTitle = document.getElementById('resultTitle');
    const resultScore = document.getElementById('resultScore');
    const resultMessage = document.getElementById('resultMessage');
    
    resultScore.textContent = `You scored ${score}/${totalQuestions}`;
    
    if (score === totalQuestions) {
        resultIcon.textContent = '🎉';
        resultTitle.textContent = 'Perfect Score!';
        resultMessage.textContent = "You're an expert on heavy metal pollution!";
        launchConfetti();
    } else if (score >= 2) {
        resultIcon.textContent = '👍';
        resultTitle.textContent = 'Great Job!';
        resultMessage.textContent = "You have a good understanding of the topic!";
    } else {
        resultIcon.textContent = '📚';
        resultTitle.textContent = 'Keep Learning!';
        resultMessage.textContent = "Review the content and try again!";
    }
    
    progressFill.style.width = '100%';
    progressText.textContent = 'Quiz Complete!';
}

quizRestart.addEventListener('click', () => {
    currentQuestion = 1;
    score = 0;
    
    quizResult.classList.remove('active');
    quizQuestions.forEach(q => {
        q.classList.remove('active');
        q.querySelectorAll('.quiz-option').forEach(opt => {
            opt.disabled = false;
            opt.classList.remove('correct', 'incorrect');
        });
    });
    
    showQuestion(1);
    updateProgress();
});

// Initialize progress
updateProgress();

// Confetti Animation
function launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const confetti = [];
    const confettiCount = 150;
    const colors = ['#27AE60', '#2D9CDB', '#F2C94C', '#EB5757', '#9B51E0'];
    
    for (let i = 0; i < confettiCount; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 6 + 4,
            d: Math.random() * confettiCount,
            color: colors[Math.floor(Math.random() * colors.length)],
            tilt: Math.floor(Math.random() * 10) - 10,
            tiltAngleIncremental: Math.random() * 0.07 + 0.05,
            tiltAngle: 0
        });
    }
    
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        confetti.forEach((c, i) => {
            ctx.beginPath();
            ctx.lineWidth = c.r / 2;
            ctx.strokeStyle = c.color;
            ctx.moveTo(c.x + c.tilt + c.r / 4, c.y);
            ctx.lineTo(c.x + c.tilt, c.y + c.tilt + c.r / 4);
            ctx.stroke();
            
            c.tiltAngle += c.tiltAngleIncremental;
            c.y += (Math.cos(c.d) + 3 + c.r / 2) / 2;
            c.x += Math.sin(c.d);
            c.tilt = Math.sin(c.tiltAngle - i / 3) * 15;
            
            if (c.y > canvas.height) {
                confetti[i] = {
                    x: Math.random() * canvas.width,
                    y: -20,
                    r: c.r,
                    d: c.d,
                    color: c.color,
                    tilt: c.tilt,
                    tiltAngleIncremental: c.tiltAngleIncremental,
                    tiltAngle: c.tiltAngle
                };
            }
        });
        
        requestAnimationFrame(draw);
    }
    
    draw();
    
    setTimeout(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 5000);
}

// Footprint Calculator
const calculatorForm = document.getElementById('calculatorForm');
const calculatorResult = document.getElementById('calculatorResult');
const waterInput = document.getElementById('waterInput');
const fishInput = document.getElementById('fishInput');
const environmentInput = document.getElementById('environmentInput');
const homeAgeInput = document.getElementById('homeAgeInput');

// Update range values
waterInput.addEventListener('input', function() {
    document.getElementById('waterValue').textContent = this.value + ' glasses';
});

fishInput.addEventListener('input', function() {
    document.getElementById('fishValue').textContent = this.value + ' servings';
});

homeAgeInput.addEventListener('input', function() {
    document.getElementById('homeAgeValue').textContent = this.value + ' years';
});

calculatorForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const water = parseInt(waterInput.value);
    const fish = parseInt(fishInput.value);
    const environment = environmentInput.value;
    const homeAge = parseInt(homeAgeInput.value);
    
    // Calculate risk score (0-100)
    let riskScore = 0;
    
    // Water consumption factor
    riskScore += water * 2;
    
    // Fish consumption factor
    riskScore += fish * 5;
    
    // Environment factor
    const envScores = {
        'rural': 5,
        'suburban': 15,
        'urban': 25,
        'industrial': 40
    };
    riskScore += envScores[environment];
    
    // Home age factor
    if (homeAge > 50) riskScore += 20;
    else if (homeAge > 30) riskScore += 15;
    else if (homeAge > 10) riskScore += 10;
    else riskScore += 5;
    
    // Cap at 100
    riskScore = Math.min(riskScore, 100);
    
    // Show result
    calculatorResult.classList.add('active');
    animateGauge(riskScore);
    showRecommendations(riskScore);
    
    // Scroll to result
    calculatorResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

function animateGauge(score) {
    const gaugeFill = document.getElementById('gaugeFill');
    const gaugeScore = document.getElementById('gaugeScore');
    const gaugeLabel = document.getElementById('gaugeLabel');
    
    const circumference = 251.2;
    const offset = circumference - (score / 100) * circumference;
    
    let currentScore = 0;
    const duration = 2000;
    const increment = score / (duration / 16);
    
    const timer = setInterval(() => {
        currentScore += increment;
        if (currentScore >= score) {
            currentScore = score;
            clearInterval(timer);
        }
        
        gaugeScore.textContent = Math.round(currentScore);
        const currentOffset = circumference - (currentScore / 100) * circumference;
        gaugeFill.style.strokeDashoffset = currentOffset;
    }, 16);
    
    // Set label
    if (score < 30) {
        gaugeLabel.textContent = 'Low Risk';
    } else if (score < 60) {
        gaugeLabel.textContent = 'Moderate Risk';
    } else if (score < 80) {
        gaugeLabel.textContent = 'High Risk';
    } else {
        gaugeLabel.textContent = 'Very High Risk';
    }
}

function showRecommendations(score) {
    const recommendationsList = document.getElementById('recommendationsList');
    recommendationsList.innerHTML = '';
    
    const recommendations = [];
    
    if (score >= 60) {
        recommendations.push('Get your water tested for heavy metals immediately');
        recommendations.push('Install a certified water filtration system');
        recommendations.push('Consult with an environmental health specialist');
    }
    
    if (score >= 40) {
        recommendations.push('Reduce fish consumption, especially large predatory fish');
        recommendations.push('Test your home for lead paint if built before 1978');
        recommendations.push('Use air purifiers in your home');
    }
    
    if (score >= 20) {
        recommendations.push('Eat more detoxifying foods like leafy greens');
        recommendations.push('Wash all produce thoroughly before eating');
        recommendations.push('Avoid using aluminum cookware');
    }
    
    recommendations.push('Stay informed about local pollution levels');
    recommendations.push('Support environmental protection initiatives');
    
    recommendations.forEach(rec => {
        const li = document.createElement('li');
        li.textContent = rec;
        recommendationsList.appendChild(li);
    });
}

// Accordion
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        const isActive = item.classList.contains('active');
        
        // Close all accordions
        document.querySelectorAll('.accordion-item').forEach(acc => {
            acc.classList.remove('active');
        });
        
        // Open clicked accordion if it wasn't active
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add fade-in class to elements
document.querySelectorAll('.metal-card, .pathway-card, .impact-item, .ladder-item, .food-card, .action-item, .media-card, .cta-card, .event-item').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Lazy Load Media
const mediaCards = document.querySelectorAll('.media-card');

const mediaObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('loaded');
            mediaObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

mediaCards.forEach(card => {
    mediaObserver.observe(card);
});

// Body Organ Hover Effect
const organs = document.querySelectorAll('.organ');
const impactItems = document.querySelectorAll('.impact-item');

organs.forEach(organ => {
    organ.addEventListener('mouseenter', function() {
        const organClass = this.classList[1];
        impactItems.forEach(item => {
            if (item.getAttribute('data-organ') === organClass) {
                item.style.background = 'rgba(45, 156, 219, 0.1)';
            }
        });
    });
    
    organ.addEventListener('mouseleave', function() {
        impactItems.forEach(item => {
            item.style.background = '';
        });
    });
});

impactItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        const organName = this.getAttribute('data-organ');
        const organ = document.querySelector(`.organ.${organName}`);
        if (organ) {
            organ.style.opacity = '0.8';
            organ.style.transform = 'scale(1.1)';
        }
    });
    
    item.addEventListener('mouseleave', function() {
        const organName = this.getAttribute('data-organ');
        const organ = document.querySelector(`.organ.${organName}`);
        if (organ) {
            organ.style.opacity = '';
            organ.style.transform = '';
        }
    });
});

// AR Button Interactions
document.querySelectorAll('.ar-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const cardTitle = this.parentElement.querySelector('h3').textContent;
        alert(`${cardTitle} will be available soon! Stay tuned for updates.`);
    });
});

// Media Button Interactions
document.querySelectorAll('.media-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const cardTitle = this.parentElement.querySelector('h3').textContent;
        console.log(`Opening: ${cardTitle}`);
        alert(`${cardTitle} content will load here.`);
    });
});

// CTA Button Interactions
document.querySelectorAll('.cta-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const action = this.parentElement.querySelector('h3').textContent;
        console.log(`Action: ${action}`);
    });
});

// Event Registration
document.querySelectorAll('.event-register').forEach(btn => {
    btn.addEventListener('click', function() {
        const eventName = this.parentElement.querySelector('h4').textContent;
        alert(`Registration for "${eventName}" will open soon!`);
    });
});

// Keyboard Shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + / for help
    if ((e.ctrlKey || e.metaKey) && e.key === '/') {
        e.preventDefault();
        alert('Keyboard Shortcuts:\n\nCtrl+/ - Show this help\nEsc - Close modals\nSpace - Scroll down');
    }
});

console.log('Awareness page initialized successfully');
