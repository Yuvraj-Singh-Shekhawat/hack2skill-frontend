// ================= COUNTDOWN TIMER =================
function startCountdown() {
    let target = new Date();
    target.setDate(target.getDate() + 16);
    target.setHours(12, 42, 51, 0);
    
    function update() {
        const now = new Date().getTime();
        const diff = target - now;
        
        if (diff <= 0) {
            const timerBtn = document.getElementById('countdownTimer');
            if (timerBtn) timerBtn.innerText = '0d 0h 0m 0s';
            return;
        }
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (86400000)) / (3600000));
        const minutes = Math.floor((diff % 3600000) / 60000);
        const seconds = Math.floor((diff % 60000) / 1000);
        
        const timerBtn = document.getElementById('countdownTimer');
        if (timerBtn) {
            timerBtn.innerText = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        }
    }
    
    update();
    setInterval(update, 1000);
}

startCountdown();

// ================= FAQ ACCORDION =================
document.querySelectorAll('.faq-item-custom').forEach(item => {
    item.addEventListener('click', () => {
        item.classList.toggle('active');
    });
});

// ================= INTERACTIVE TIMELINE SLIDER FOR SCHEDULE =================
const scheduleData = [
    { 
        title: "Registrations and Idea Submission Open", 
        desc: "Register your team and submit your innovative ideas for the hackathon", 
        date: "Thu, Jul 04, 2025",
        icon: "📝"
    },
    { 
        title: "Introductory and Problem Statement Explainer Session", 
        desc: "Attend the orientation session to understand problem statements better", 
        date: "Thu, Jul 08, 2025",
        icon: "🎤"
    },
    { 
        title: "Mentor-Mentee Connects - Begins", 
        desc: "Get connected with industry experts for guidance and mentorship", 
        date: "Thu, Jul 08, 2025",
        icon: "🤝"
    },
    { 
        title: "Mentor-Mentee Connects - Ends", 
        desc: "Final mentorship sessions before the hackathon begins", 
        date: "Tue, Jul 16, 2025",
        icon: "🏁"
    }
];

const scheduleSlider = document.getElementById('scheduleTimelineSlider');
const scheduleTitle = document.getElementById('scheduleTimelineTitle');
const scheduleDesc = document.getElementById('scheduleTimelineDesc');
const scheduleDate = document.getElementById('scheduleTimelineDate');
const scheduleCard = document.getElementById('scheduleDynamicCard');
const scheduleLabels = document.querySelectorAll('.slider-step-labels-custom span');

function updateScheduleTimeline(value) {
    const index = parseInt(value);
    if (scheduleData[index]) {
        const data = scheduleData[index];
        scheduleTitle.textContent = data.title;
        scheduleDesc.textContent = data.desc;
        scheduleDate.textContent = data.date;
        
        const iconElement = document.querySelector('.timeline-icon-custom');
        if (iconElement) {
            iconElement.textContent = data.icon;
        }
        
        scheduleLabels.forEach((label, i) => {
            if (i === index) {
                label.classList.add('active-label-custom');
            } else {
                label.classList.remove('active-label-custom');
            }
        });
        
        if (scheduleCard) {
            scheduleCard.classList.add('schedule-card-animate');
            setTimeout(() => {
                scheduleCard.classList.remove('schedule-card-animate');
            }, 300);
        }
    }
}

if (scheduleSlider) {
    scheduleSlider.addEventListener('input', (e) => {
        updateScheduleTimeline(e.target.value);
    });
    
    scheduleSlider.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            setTimeout(() => {
                updateScheduleTimeline(scheduleSlider.value);
            }, 10);
        }
    });
    
    updateScheduleTimeline(scheduleSlider.value);
}

// ================= SMOOTH SCROLL FOR NAVIGATION =================
document.querySelectorAll('nav a, .nav-btn, .apply-btn, .register-btn, .primary-btn').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// ================= KEYBOARD ACCESSIBILITY =================
if (scheduleSlider) {
    scheduleSlider.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            let newVal = parseInt(scheduleSlider.value);
            if (e.key === 'ArrowLeft' && newVal > 0) newVal--;
            if (e.key === 'ArrowRight' && newVal < 3) newVal++;
            scheduleSlider.value = newVal;
            updateScheduleTimeline(newVal);
        }
    });
}

console.log("Hack2Skill Website Loaded - Interactive Schedule Slider, Image Hover Animation, Brain Background Ready!");