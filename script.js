// Calendar data containing your detailed schedule
const calendarData = [
    {
        date: '2026-02-12',
        dayName: 'Thursday',
        title: 'Day 1 – Thursday, Feb 12 (Lawyer & iSchool Start)',
        goal: 'Lawyer meeting, start iSchool modules, begin Python prep',
        events: [
            { time: '05:11 AM', activity: 'Fajr (Pray if awake, otherwise sleep)', type: 'prayer' },
            { time: '08:00 AM', activity: 'Wake up. Cold water on face', type: 'routine' },
            { time: '08:15 AM', activity: 'Minoxidil & Derma Roller (Do this first)', type: 'routine' },
            { time: '08:30 AM – 09:00 AM', activity: 'Light Breakfast & Coffee', type: 'break' },
            { time: '09:00 AM – 09:30 AM', activity: 'Travel to Court', type: 'prep' },
            { time: '10:00 AM – 12:00 PM', activity: 'Lawyer Meeting @ Court', type: 'meeting' },
            { time: '12:09 PM', activity: 'Dhuhr Prayer (Pray immediately)', type: 'prayer' },
            { time: '12:30 PM – 01:30 PM', activity: 'Lunch & Travel home', type: 'break' },
            { time: '01:30 PM – 03:17 PM', activity: 'iSchool Module 1. (Watch at 1.5x speed)', type: 'study' },
            { time: '03:17 PM', activity: 'Asr Prayer', type: 'prayer' },
            { time: '03:30 PM – 05:40 PM', activity: 'iSchool Module 2', type: 'study' },
            { time: '05:40 PM', activity: 'Maghrib Prayer', type: 'prayer' },
            { time: '06:00 PM – 06:30 PM', activity: '30-min Walk/Cardio (Essential for energy)', type: 'exercise' },
            { time: '06:59 PM', activity: 'Isha Prayer', type: 'prayer' },
            { time: '07:15 PM – 09:15 PM', activity: 'Python Prep: Review Basics (Lists, Tuples, Dictionaries, Loops)', type: 'study' },
            { time: '09:30 PM – 11:30 PM', activity: 'Hangout (Short session)', type: 'social' },
            { time: '12:00 AM', activity: 'SLEEP. (Target: 8 hours)', type: 'sleep' }
        ]
    },
    {
        date: '2026-02-13',
        dayName: 'Friday',
        title: 'Day 2 – Friday, Feb 13 (Jumu\'ah & Python & Careers)',
        goal: 'Attend Jumu\'ah, continue Python prep, work on careers page',
        events: [
            { time: '08:30 AM', activity: 'Wake up. Minoxidil', type: 'routine' },
            { time: '09:00 AM – 10:00 AM', activity: '30-min Walk + Breakfast', type: 'exercise' },
            { time: '10:00 AM – 11:30 AM', activity: 'iSchool Module 3', type: 'study' },
            { time: '11:30 AM – 01:00 PM', activity: 'Jumu\'ah Prayer', type: 'prayer' },
            { time: '01:30 PM – 03:17 PM', activity: 'Python Full Stack: Flask/Django Basics & REST API concepts (GET, POST, JSON)', type: 'study' },
            { time: '03:17 PM', activity: 'Asr Prayer', type: 'prayer' },
            { time: '03:30 PM – 05:40 PM', activity: 'Sportology: Careers Page (Day 1/2). Design the DB schema and Frontend Layout', type: 'work' },
            { time: '05:40 PM', activity: 'Maghrib Prayer', type: 'prayer' },
            { time: '07:00 PM – 09:00 PM', activity: 'Python Prep: Review SQL (SELECT, JOIN) & OOP concepts', type: 'study' },
            { time: '09:00 PM – 12:00 AM', activity: 'Hangout (Moderate session)', type: 'social' },
            { time: '12:30 AM', activity: 'SLEEP', type: 'sleep' }
        ]
    },
    {
        date: '2026-02-14',
        dayName: 'Saturday',
        title: 'Day 3 – Saturday, Feb 14 (DEADLINE: iSchool 1-4)',
        goal: 'Complete iSchool modules 1-4 assessments, finish careers page',
        events: [
            { time: '09:00 AM', activity: 'Wake up. Minoxidil', type: 'routine' },
            { time: '09:30 AM – 12:09 PM', activity: 'iSchool Module 4', type: 'study' },
            { time: '12:09 PM', activity: 'Dhuhr Prayer', type: 'prayer' },
            { time: '12:30 PM – 03:17 PM', activity: 'RECORDING MARATHON: Record Assessments for Modules 1, 2, & 3', type: 'study' },
            { time: '03:17 PM', activity: 'Asr Prayer', type: 'prayer' },
            { time: '03:30 PM – 05:00 PM', activity: 'Record Assessment for Module 4', type: 'study' },
            { time: '05:00 PM – 05:40 PM', activity: 'SUBMIT ALL ASSESSMENTS. (Goal 1 Achieved)', type: 'study' },
            { time: '05:40 PM', activity: 'Maghrib Prayer', type: 'prayer' },
            { time: '06:00 PM – 06:30 PM', activity: 'Walk/Cardio', type: 'exercise' },
            { time: '06:59 PM', activity: 'Isha Prayer', type: 'prayer' },
            { time: '07:15 PM – 10:00 PM', activity: 'Sportology: Careers Page (Day 2/2). Finish the logic/API', type: 'work' },
            { time: '10:00 PM – 12:00 AM', activity: 'Relax', type: 'break' },
            { time: '12:00 AM', activity: 'SLEEP. (Must sleep early to prep for Monday Interview rhythm)', type: 'sleep' }
        ]
    },
    {
        date: '2026-02-15',
        dayName: 'Sunday',
        title: 'Day 4 – Sunday, Feb 15 (Interview Prep - NO HANGOUT)',
        goal: 'Prepare for interview, practice talking out loud, solve coding challenges',
        events: [
            { time: '08:30 AM', activity: 'Wake up. Minoxidil', type: 'routine' },
            { time: '09:00 AM – 12:09 PM', activity: 'Mock Interview: Practice talking out loud. "Tell me about yourself", "Explain a difficult bug you fixed."', type: 'study' },
            { time: '12:09 PM', activity: 'Dhuhr Prayer', type: 'prayer' },
            { time: '12:30 PM – 03:17 PM', activity: 'Python Code Challenges: Solve 2-3 LeetCode Medium problems', type: 'study' },
            { time: '03:17 PM', activity: 'Asr Prayer', type: 'prayer' },
            { time: '03:30 PM – 05:40 PM', activity: 'System Design: Review how to design a simple scalable web app (Load balancer -> App Server -> DB)', type: 'study' },
            { time: '05:40 PM', activity: 'Maghrib Prayer', type: 'prayer' },
            { time: '06:00 PM – 06:30 PM', activity: 'Walk/Cardio', type: 'exercise' },
            { time: '06:59 PM', activity: 'Isha Prayer', type: 'prayer' },
            { time: '07:15 PM – 10:00 PM', activity: 'Review CV & Company Info', type: 'prep' },
            { time: '10:30 PM', activity: 'SLEEP. (Target: 9 hours. You need a fresh brain)', type: 'sleep' }
        ]
    },
    {
        date: '2026-02-16',
        dayName: 'Monday',
        title: 'Day 5 – Monday, Feb 16 (INTERVIEW DAY & THE SWITCH)',
        goal: 'Attend Q-Pros interview, complete iSchool module 5, transition to night owl schedule',
        events: [
            { time: '08:00 AM', activity: 'Wake up. Cold Shower. Coffee. Minoxidil', type: 'routine' },
            { time: '09:00 AM', activity: 'Setup Laptop/Camera/Mic check', type: 'prep' },
            { time: '10:00 AM – 11:30 AM', activity: 'Q-Pros Interview (Python Full Stack). (Goal 4 Achieved)', type: 'meeting' },
            { time: '12:09 PM', activity: 'Dhuhr Prayer', type: 'prayer' },
            { time: '12:30 PM – 04:00 PM', activity: 'THE CRASH: Sleep/Nap. You will be exhausted', type: 'break' },
            { time: '04:00 PM', activity: 'Wake up. Asr Prayer (Delayed slightly if you overslept, try to wake up for it)', type: 'prayer' },
            { time: '04:30 PM – 06:30 PM', activity: 'iSchool Module 5', type: 'study' },
            { time: '06:59 PM', activity: 'Isha Prayer', type: 'prayer' },
            { time: '07:30 PM – 12:00 AM', activity: 'Free time', type: 'break' },
            { time: '12:00 AM – 04:00 AM', activity: 'Hangout. (Welcome back to the Night Owl schedule)', type: 'social' },
            { time: '05:11 AM', activity: 'Fajr Prayer', type: 'prayer' },
            { time: '05:30 AM', activity: 'Sleep', type: 'sleep' }
        ]
    },
    {
        date: '2026-02-17',
        dayName: 'Tuesday',
        title: 'Day 6 – Tuesday, Feb 17 (iSchool 6 & Dashboard)',
        goal: 'Complete iSchool module 6, start dashboard development',
        events: [
            { time: '12:00 PM', activity: 'Wake up. Minoxidil', type: 'routine' },
            { time: '12:09 PM', activity: 'Dhuhr Prayer', type: 'prayer' },
            { time: '12:30 PM – 01:00 PM', activity: 'Walk/Cardio (Get sunlight immediately)', type: 'exercise' },
            { time: '01:00 PM – 03:17 PM', activity: 'iSchool Module 6', type: 'study' },
            { time: '03:17 PM', activity: 'Asr Prayer', type: 'prayer' },
            { time: '03:30 PM – 05:40 PM', activity: 'Sportology: Dashboard (Day 1/3). Setup Layout/Sidebar/Routing', type: 'work' },
            { time: '05:40 PM', activity: 'Maghrib Prayer', type: 'prayer' },
            { time: '07:00 PM – 10:00 PM', activity: 'Sportology: Dashboard. Work on Auth/Protection', type: 'work' },
            { time: '12:00 AM – 05:00 AM', activity: 'Hangout', type: 'social' },
            { time: '05:11 AM', activity: 'Fajr Prayer -> Sleep', type: 'prayer' }
        ]
    },
    {
        date: '2026-02-18',
        dayName: 'Wednesday',
        title: 'Day 7 – Wednesday, Feb 18 (DEADLINE: iSchool 5-6)',
        goal: 'Submit iSchool modules 5-6 assessments, continue dashboard development',
        events: [
            { time: '12:00 PM', activity: 'Wake up. Minoxidil', type: 'routine' },
            { time: '12:09 PM', activity: 'Dhuhr Prayer', type: 'prayer' },
            { time: '12:30 PM – 03:00 PM', activity: 'Record & Submit Assessments for Modules 5 & 6. (Goal 2 Achieved)', type: 'study' },
            { time: '03:17 PM', activity: 'Asr Prayer', type: 'prayer' },
            { time: '03:30 PM – 05:40 PM', activity: 'Sportology: Dashboard (Day 2/3). Charts & Data Integration', type: 'work' },
            { time: '05:40 PM', activity: 'Maghrib Prayer', type: 'prayer' },
            { time: '07:00 PM – 10:00 PM', activity: 'Sportology: Dashboard Polish', type: 'work' },
            { time: '12:00 AM – 05:00 AM', activity: 'Hangout', type: 'social' },
            { time: '05:11 AM', activity: 'Fajr Prayer -> Sleep', type: 'prayer' }
        ]
    },
    {
        date: '2026-02-19',
        dayName: 'Thursday',
        title: 'Day 8 – Thursday, Feb 19 (SERVER DAY)',
        goal: 'Setup Contabo server and domain, deploy current build',
        events: [
            { time: '12:00 PM', activity: 'Wake up. Minoxidil', type: 'routine' },
            { time: '12:09 PM', activity: 'Dhuhr Prayer', type: 'prayer' },
            { time: '12:30 PM – 03:17 PM', activity: 'Sportology: Setup Contabo Server. Purchase VPS, install OS, Secure SSH', type: 'work' },
            { time: '03:17 PM', activity: 'Asr Prayer', type: 'prayer' },
            { time: '03:30 PM – 05:40 PM', activity: 'Sportology: Setup Domain. Configure DNS records (A records, CNAME). Install SSL (Certbot)', type: 'work' },
            { time: '05:40 PM', activity: 'Maghrib Prayer', type: 'prayer' },
            { time: '07:00 PM – 10:00 PM', activity: 'Sportology: Deploy the current build (Careers + Dashboard) to test the server', type: 'work' },
            { time: '12:00 AM – 05:00 AM', activity: 'Hangout', type: 'social' },
            { time: '05:11 AM', activity: 'Fajr Prayer -> Sleep', type: 'prayer' }
        ]
    },
    {
        date: '2026-02-20',
        dayName: 'Friday',
        title: 'Day 9 – Friday, Feb 20 (Dashboard & Streaming)',
        goal: 'Complete dashboard, integrate streaming videos',
        events: [
            { time: '11:30 AM', activity: 'Wake up. Minoxidil', type: 'routine' },
            { time: '12:00 PM – 01:00 PM', activity: 'Jumu\'ah Prayer', type: 'prayer' },
            { time: '01:30 PM – 03:17 PM', activity: 'Sportology: Dashboard (Day 3/3). Final fixes/Polish', type: 'work' },
            { time: '03:17 PM', activity: 'Asr Prayer', type: 'prayer' },
            { time: '03:30 PM – 05:40 PM', activity: 'Sportology: Streaming Vids (Day 1/1). Video Player integration', type: 'work' },
            { time: '05:40 PM', activity: 'Maghrib Prayer', type: 'prayer' },
            { time: '07:00 PM – 10:00 PM', activity: 'Sportology: Testing Streaming on the live server', type: 'work' },
            { time: '12:00 AM – 05:00 AM', activity: 'Hangout', type: 'social' },
            { time: '05:11 AM', activity: 'Fajr Prayer -> Sleep', type: 'prayer' }
        ]
    },
    {
        date: '2026-02-21',
        dayName: 'Saturday',
        title: 'Day 10 – Saturday, Feb 21 (RTL Start & Review)',
        goal: 'Start RTL implementation, review week accomplishments',
        events: [
            { time: '12:00 PM', activity: 'Wake up. Minoxidil', type: 'routine' },
            { time: '12:09 PM', activity: 'Dhuhr Prayer', type: 'prayer' },
            { time: '12:30 PM – 03:17 PM', activity: 'Sportology: RTL (Day 1/2). Global RTL styling setup', type: 'work' },
            { time: '03:17 PM', activity: 'Asr Prayer', type: 'prayer' },
            { time: '03:30 PM – 05:40 PM', activity: 'Review Week: Check what is missing from the 14-day plan', type: 'planning' },
            { time: '05:40 PM', activity: 'Maghrib Prayer', type: 'prayer' },
            { time: '07:00 PM – 10:00 PM', activity: 'Optional: Bonus iSchool Module or Relax', type: 'break' },
            { time: '12:00 AM – 05:00 AM', activity: 'Hangout', type: 'social' },
            { time: '05:11 AM', activity: 'Fajr Prayer -> Sleep', type: 'prayer' }
        ]
    }
];

// Initialize variables
let currentDateIndex = 0;
const today = new Date().toISOString().split('T')[0];
const todayIndex = calendarData.findIndex(day => day.date === today);

// Set current date to today if it's in the schedule, otherwise start from index 0
if (todayIndex !== -1) {
    currentDateIndex = todayIndex;
}

// DOM Elements
const dayContainer = document.getElementById('dayContainer');
const currentDateElement = document.getElementById('currentDate');
const currentDayElement = document.getElementById('currentDay');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

// Function to format date as "Month Day, Year"
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', options);
}

// Function to render the current day
function renderCurrentDay() {
    const currentDayData = calendarData[currentDateIndex];
    
    // Update header
    currentDateElement.textContent = formatDate(currentDayData.date);
    currentDayElement.textContent = `${currentDayData.dayName} | ${currentDayData.title}`;
    
    // Generate events HTML
    let eventsHTML = `
        <div class="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
            <div class="bg-gradient-to-r from-primary to-secondary p-6 text-white">
                <h2 class="text-2xl font-bold">${currentDayData.title}</h2>
                <p class="text-blue-100 mt-2">Goal: ${currentDayData.goal}</p>
            </div>
            
            <div class="event-container p-6">
    `;
    
    currentDayData.events.forEach((event, index) => {
        let eventTypeClass = '';
        let icon = '';
        let bgColor = '';
        
        switch(event.type) {
            case 'routine':
                eventTypeClass = 'routine';
                bgColor = 'bg-routine';
                icon = '<i class="fas fa-bed text-blue-500"></i>';
                break;
            case 'exercise':
                eventTypeClass = 'exercise';
                bgColor = 'bg-exercise';
                icon = '<i class="fas fa-walking text-green-500"></i>';
                break;
            case 'study':
                eventTypeClass = 'study';
                bgColor = 'bg-study';
                icon = '<i class="fas fa-book text-violet-500"></i>';
                break;
            case 'work':
                eventTypeClass = 'work';
                bgColor = 'bg-work';
                icon = '<i class="fas fa-laptop-code text-indigo-500"></i>';
                break;
            case 'meeting':
                eventTypeClass = 'meeting';
                bgColor = 'bg-meeting';
                icon = '<i class="fas fa-handshake text-amber-500"></i>';
                break;
            case 'break':
                eventTypeClass = 'break';
                bgColor = 'bg-break';
                icon = '<i class="fas fa-utensils text-pink-500"></i>';
                break;
            case 'social':
                eventTypeClass = 'social';
                bgColor = 'bg-social';
                icon = '<i class="fas fa-users text-teal-500"></i>';
                break;
            case 'sleep':
                eventTypeClass = 'sleep';
                bgColor = 'bg-sleep';
                icon = '<i class="fas fa-moon text-gray-500"></i>';
                break;
            case 'prayer':
                eventTypeClass = 'prayer-time';
                bgColor = 'bg-prayer';
                icon = '<i class="fas fa-mosque text-amber-600"></i>';
                break;
            case 'prep':
                eventTypeClass = 'prep';
                bgColor = 'bg-prep';
                icon = '<i class="fas fa-tools text-orange-500"></i>';
                break;
            case 'transition':
                eventTypeClass = 'transition';
                bgColor = 'bg-transition';
                icon = '<i class="fas fa-exchange-alt text-red-500"></i>';
                break;
            case 'planning':
                eventTypeClass = 'planning';
                bgColor = 'bg-planning';
                icon = '<i class="fas fa-calendar-check text-cyan-500"></i>';
                break;
            default:
                eventTypeClass = '';
                bgColor = 'bg-gray-50';
                icon = '<i class="fas fa-clock text-gray-500"></i>';
        }
        
        // Check if this event is marked as completed
        const eventId = `${currentDayData.date}-${index}`;
        const isCompleted = localStorage.getItem(`event-${eventId}`) === 'true';
        const completedClass = isCompleted ? 'task-completed' : '';
        
        eventsHTML += `
            <div class="time-slot flex items-start p-4 mb-3 rounded-lg border-l-4 ${bgColor} ${eventTypeClass} ${completedClass}" data-event-id="${eventId}">
                <div class="flex items-start">
                    <label class="custom-checkbox">
                        <input type="checkbox" ${isCompleted ? 'checked' : ''}>
                        <span class="checkmark"></span>
                    </label>
                    <div class="activity-icon bg-white shadow">
                        ${icon}
                    </div>
                </div>
                <div class="flex-1 min-w-0 ml-2">
                    <div class="font-bold text-gray-800 text-lg">${event.time}</div>
                    <div class="text-gray-700 mt-1">${event.activity}</div>
                </div>
            </div>
        `;
    });
    
    eventsHTML += `
            </div>
        </div>
    `;
    
    // Apply fade-in animation
    dayContainer.innerHTML = `<div class="fade-in">${eventsHTML}</div>`;
    
    // Update button states
    prevBtn.disabled = currentDateIndex === 0;
    nextBtn.disabled = currentDateIndex === calendarData.length - 1;
    
    // Highlight today if it's the current view
    if (calendarData[currentDateIndex].date === today) {
        document.querySelector('.bg-gradient-to-r').parentElement.classList.add('current-day');
    }
}

// Event listeners for navigation
prevBtn.addEventListener('click', () => {
    if (currentDateIndex > 0) {
        currentDateIndex--;
        renderCurrentDay();
        // Announce change to screen readers
        announceToScreenReader(`Moved to previous day: ${calendarData[currentDateIndex].dayName}`);
    }
});

nextBtn.addEventListener('click', () => {
    if (currentDateIndex < calendarData.length - 1) {
        currentDateIndex++;
        renderCurrentDay();
        // Announce change to screen readers
        announceToScreenReader(`Moved to next day: ${calendarData[currentDateIndex].dayName}`);
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        prevBtn.click();
    } else if (e.key === 'ArrowRight') {
        nextBtn.click();
    }
});

// Function to announce changes to screen readers
function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    
    document.body.appendChild(announcement);
    
    setTimeout(() => {
        document.body.removeChild(announcement);
    }, 1000);
}

// Function to handle checkbox changes
function handleCheckboxChange() {
    // Add event listeners to all checkboxes
    const checkboxes = document.querySelectorAll('.custom-checkbox input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const eventId = this.closest('.time-slot').dataset.eventId;
            const isChecked = this.checked;
            
            // Save the completion status to localStorage
            localStorage.setItem(`event-${eventId}`, isChecked);
            
            // Toggle the completed class on the parent element
            const parentElement = this.closest('.time-slot');
            if (isChecked) {
                parentElement.classList.add('task-completed');
            } else {
                parentElement.classList.remove('task-completed');
            }
            
            // Announce the change to screen readers
            const activityText = parentElement.querySelector('.text-gray-700').textContent;
            announceToScreenReader(`${isChecked ? 'Completed' : 'Uncompleted'}: ${activityText}`);
        });
    });
}

// Initialize the calendar
document.addEventListener('DOMContentLoaded', () => {
    renderCurrentDay();
    
    // Add focus indicator for keyboard users
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });
    
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-nav');
    });
});

// Update the renderCurrentDay function to include checkbox event listeners
function renderCurrentDay() {
    const currentDayData = calendarData[currentDateIndex];
    
    // Update header
    currentDateElement.textContent = formatDate(currentDayData.date);
    currentDayElement.textContent = `${currentDayData.dayName} | ${currentDayData.title}`;
    
    // Generate events HTML
    let eventsHTML = `
        <div class="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
            <div class="bg-gradient-to-r from-primary to-secondary p-6 text-white">
                <h2 class="text-2xl font-bold">${currentDayData.title}</h2>
                <p class="text-blue-100 mt-2">Goal: ${currentDayData.goal}</p>
            </div>
            
            <div class="event-container p-6">
    `;
    
    currentDayData.events.forEach((event, index) => {
        let eventTypeClass = '';
        let icon = '';
        let bgColor = '';
        
        switch(event.type) {
            case 'routine':
                eventTypeClass = 'routine';
                bgColor = 'bg-routine';
                icon = '<i class="fas fa-bed text-blue-500"></i>';
                break;
            case 'exercise':
                eventTypeClass = 'exercise';
                bgColor = 'bg-exercise';
                icon = '<i class="fas fa-walking text-green-500"></i>';
                break;
            case 'study':
                eventTypeClass = 'study';
                bgColor = 'bg-study';
                icon = '<i class="fas fa-book text-violet-500"></i>';
                break;
            case 'work':
                eventTypeClass = 'work';
                bgColor = 'bg-work';
                icon = '<i class="fas fa-laptop-code text-indigo-500"></i>';
                break;
            case 'meeting':
                eventTypeClass = 'meeting';
                bgColor = 'bg-meeting';
                icon = '<i class="fas fa-handshake text-amber-500"></i>';
                break;
            case 'break':
                eventTypeClass = 'break';
                bgColor = 'bg-break';
                icon = '<i class="fas fa-utensils text-pink-500"></i>';
                break;
            case 'social':
                eventTypeClass = 'social';
                bgColor = 'bg-social';
                icon = '<i class="fas fa-users text-teal-500"></i>';
                break;
            case 'sleep':
                eventTypeClass = 'sleep';
                bgColor = 'bg-sleep';
                icon = '<i class="fas fa-moon text-gray-500"></i>';
                break;
            case 'prayer':
                eventTypeClass = 'prayer-time';
                bgColor = 'bg-prayer';
                icon = '<i class="fas fa-mosque text-amber-600"></i>';
                break;
            case 'prep':
                eventTypeClass = 'prep';
                bgColor = 'bg-prep';
                icon = '<i class="fas fa-tools text-orange-500"></i>';
                break;
            case 'transition':
                eventTypeClass = 'transition';
                bgColor = 'bg-transition';
                icon = '<i class="fas fa-exchange-alt text-red-500"></i>';
                break;
            case 'planning':
                eventTypeClass = 'planning';
                bgColor = 'bg-planning';
                icon = '<i class="fas fa-calendar-check text-cyan-500"></i>';
                break;
            default:
                eventTypeClass = '';
                bgColor = 'bg-gray-50';
                icon = '<i class="fas fa-clock text-gray-500"></i>';
        }
        
        // Check if this event is marked as completed
        const eventId = `${currentDayData.date}-${index}`;
        const isCompleted = localStorage.getItem(`event-${eventId}`) === 'true';
        const completedClass = isCompleted ? 'task-completed' : '';
        
        eventsHTML += `
            <div class="time-slot flex items-start p-4 mb-3 rounded-lg border-l-4 ${bgColor} ${eventTypeClass} ${completedClass}" data-event-id="${eventId}">
                <div class="flex items-start">
                    <label class="custom-checkbox">
                        <input type="checkbox" ${isCompleted ? 'checked' : ''}>
                        <span class="checkmark"></span>
                    </label>
                    <div class="activity-icon bg-white shadow">
                        ${icon}
                    </div>
                </div>
                <div class="flex-1 min-w-0 ml-2">
                    <div class="font-bold text-gray-800 text-lg">${event.time}</div>
                    <div class="text-gray-700 mt-1">${event.activity}</div>
                </div>
            </div>
        `;
    });
    
    eventsHTML += `
            </div>
        </div>
    `;
    
    // Apply fade-in animation
    dayContainer.innerHTML = `<div class="fade-in">${eventsHTML}</div>`;
    
    // Update button states
    prevBtn.disabled = currentDateIndex === 0;
    nextBtn.disabled = currentDateIndex === calendarData.length - 1;
    
    // Highlight today if it's the current view
    if (calendarData[currentDateIndex].date === today) {
        document.querySelector('.bg-gradient-to-r').parentElement.classList.add('current-day');
    }
    
    // Add event listeners to the newly created checkboxes
    setTimeout(handleCheckboxChange, 10);
}