// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Toggle between bars and times icons
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Ramadan Countdown Timer
// Calculate the exact date of next Ramadan
// For this example, assuming a target date (e.g., March 1, 2026, approx)
// You can adjust the date below
const targetDateStr = "2026-03-01T00:00:00"; 
let ramadanDate = new Date(targetDateStr).getTime();

// If we are already past this date, set to next year roughly
if (new Date().getTime() > ramadanDate) {
    ramadanDate = new Date("2027-02-18T00:00:00").getTime();
}

function updateCountdown() {
    const now = new Date().getTime();
    const distance = ramadanDate - now;

    if (distance < 0) {
        document.getElementById("ramadan-countdown").innerHTML = "<h3>Ramadan Mubarak!</h3>";
        return;
    }

    // Time calculations for days, hours, minutes and seconds
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Output the result in elements with id
    document.getElementById("cd-days").innerText = days.toString().padStart(2, '0');
    document.getElementById("cd-hours").innerText = hours.toString().padStart(2, '0');
    document.getElementById("cd-minutes").innerText = minutes.toString().padStart(2, '0');
    document.getElementById("cd-seconds").innerText = seconds.toString().padStart(2, '0');
}

// Update the countdown every 1 second
setInterval(updateCountdown, 1000);
updateCountdown();

// Sehri & Iftar Timings Data
const timingsData = {
    karachi: { sehri: "05:15 AM", iftar: "06:35 PM" },
    lahore: { sehri: "04:55 AM", iftar: "06:10 PM" },
    islamabad: { sehri: "04:58 AM", iftar: "06:16 PM" },
    peshawar: { sehri: "05:03 AM", iftar: "06:22 PM" },
    quetta: { sehri: "05:18 AM", iftar: "06:40 PM" },
    multan: { sehri: "05:05 AM", iftar: "06:23 PM" },
    faisalabad: { sehri: "04:58 AM", iftar: "06:14 PM" },
    rawalpindi: { sehri: "04:57 AM", iftar: "06:15 PM" },
    hyderabad: { sehri: "05:12 AM", iftar: "06:32 PM" },
    gujranwala: { sehri: "04:54 AM", iftar: "06:11 PM" },
    sialkot: { sehri: "04:52 AM", iftar: "06:09 PM" },
    bahawalpur: { sehri: "05:04 AM", iftar: "06:22 PM" },
    sukkur: { sehri: "05:10 AM", iftar: "06:30 PM" }
};

const citySelect = document.getElementById('city-select');
if (citySelect) {
    citySelect.addEventListener('change', (e) => {
        const city = e.target.value;
        const data = timingsData[city];
        if (data) {
            document.getElementById('sehri-time').innerText = data.sehri;
            document.getElementById('iftar-time').innerText = data.iftar;
        }
    });
    // Set initial timing
    citySelect.dispatchEvent(new Event('change'));
}

// (Table logic removed)
// Zakat Calculator
function calculateZakat() {
    const gold = parseFloat(document.getElementById('zakat-gold').value) || 0;
    const silver = parseFloat(document.getElementById('zakat-silver').value) || 0;
    const cash = parseFloat(document.getElementById('zakat-cash').value) || 0;
    const assets = parseFloat(document.getElementById('zakat-assets').value) || 0;
    const liabilities = parseFloat(document.getElementById('zakat-liabilities').value) || 0;
    
    // Total eligible wealth
    const totalWealth = (gold + silver + cash + assets) - liabilities;
    
    // Zakat is 2.5% of total eligible wealth
    let zakat = 0;
    
    // Simple calculation ignoring exact nisab threshold dynamics for demo simplicity, 
    // but typically nisab is around 85g gold / 595g silver value.
    if (totalWealth > 0) {
        zakat = totalWealth * 0.025;
    }
    
    const resultBox = document.getElementById('zakat-result-box');
    const amountBox = document.getElementById('zakat-amount');
    
    resultBox.style.display = 'block';
    
    if (zakat > 0) {
        // format as currency
        amountBox.innerText = '$' + zakat.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
    } else {
        amountBox.innerText = 'Not applicable';
    }
}

// Tasbeeh Counter
let tasbeehCount = 0;

function incrementTasbeeh() {
    tasbeehCount++;
    document.getElementById('tasbeeh-count').innerText = tasbeehCount;
    // Add a tiny animation effect
    const screen = document.getElementById('tasbeeh-count');
    screen.style.transform = 'scale(1.05)';
    screen.style.transition = 'transform 0.1s ease';
    setTimeout(() => {
        screen.style.transform = 'scale(1)';
    }, 100);
}

function resetTasbeeh() {
    tasbeehCount = 0;
    document.getElementById('tasbeeh-count').innerText = tasbeehCount;
}

function setDhikr(dhikr, btn) {
    document.getElementById('current-dhikr').innerText = dhikr;
    // Reset count
    resetTasbeeh();
    // Update active button
    document.querySelectorAll('.dhikr-selector .btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

// Dark Mode Toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Check system/local preferences
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark') {
    body.classList.add('dark-theme');
    if(themeToggle) themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
}

if(themeToggle) {
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        if (body.classList.contains('dark-theme')) {
            localStorage.setItem('theme', 'dark');
            themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
        } else {
            localStorage.setItem('theme', 'light');
            themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
        }
    });
}

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.section-title, .section-desc, .timing-item, .dua-card, .surah-card, .tip-card, .calc-box');
    
    animatedElements.forEach((el, index) => {
        el.classList.add('animate-on-scroll');
        // Adding staggered delays for grid items
        if (index % 3 === 1) el.classList.add('delay-100');
        if (index % 3 === 2) el.classList.add('delay-200');
        
        observer.observe(el);
    });
});
