/* ============ Floating Petal Animation ============ */
const petalContainer = document.getElementById("petal-container");

function createPetal() {
    if (!petalContainer) return;

    const petal = document.createElement("div");
    petal.className = "petal";

    const size = Math.random() * 10 + 10;
    const left = Math.random() * 100;
    const duration = Math.random() * 10 + 10;
    const delay = Math.random() * 5;

    petal.style.width = `${size}px`;
    petal.style.height = `${size * 1.5}px`;
    petal.style.left = `${left}%`;
    petal.style.animation = `fall ${duration}s linear ${delay}s infinite`;

    petalContainer.appendChild(petal);

    // Clean up after one full cycle to avoid buildup
    setTimeout(() => petal.remove(), (duration + delay) * 1000);
}

// Only run petals if the user hasn't requested reduced motion
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion) {
    for (let i = 0; i < 20; i++) createPetal();
    setInterval(createPetal, 2000);
}

/* ============ Mobile Menu Toggle ============ */
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

if (menuToggle && mobileMenu) {
    const icon = menuToggle.querySelector(".material-symbols-outlined");

    menuToggle.addEventListener("click", () => {
        const isOpen = mobileMenu.classList.toggle("open");
        if (icon) icon.textContent = isOpen ? "close" : "menu";
    });

    // Close the menu when a link is tapped
    mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("open");
            if (icon) icon.textContent = "menu";
        });
    });
}

/* ============ Music Toggle (visual state only) ============ */
const musicBtn = document.getElementById("music-toggle");

if (musicBtn) {
    let isPlaying = false;
    const musicIcon = musicBtn.querySelector(".material-symbols-outlined");

    musicBtn.addEventListener("click", () => {
        isPlaying = !isPlaying;
        if (musicIcon) musicIcon.textContent = isPlaying ? "pause" : "music_note";
        musicBtn.classList.toggle("active", isPlaying);
    });
}

/* ============ Countdown Timer ============ */
// Start offset: 2 weeks, 3 days, 12 hours, 48 minutes, 7 seconds from page load.
const startOffsetMs =
    (2 * 7 * 24 * 60 * 60 * 1000) + // 2 weeks
    (3 * 24 * 60 * 60 * 1000) +     // 3 days
    (12 * 60 * 60 * 1000) +         // 12 hours
    (48 * 60 * 1000) +              // 48 minutes
    (7 * 1000);                     // 7 seconds

const targetDate = new Date(Date.now() + startOffsetMs);

const els = {
    years: document.getElementById("years"),
    months: document.getElementById("months"),
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds"),
};

function pad(n) {
    return n.toString().padStart(2, "0");
}

function updateCountdown() {
    const now = new Date();

    if (targetDate <= now) {
        Object.values(els).forEach((el) => { if (el) el.textContent = "00"; });
        return;
    }

    // Calendar-aware breakdown (handles varying month/year lengths)
    let years = targetDate.getFullYear() - now.getFullYear();
    let months = targetDate.getMonth() - now.getMonth();
    let days = targetDate.getDate() - now.getDate();
    let hours = targetDate.getHours() - now.getHours();
    let minutes = targetDate.getMinutes() - now.getMinutes();
    let seconds = targetDate.getSeconds() - now.getSeconds();

    if (seconds < 0) { seconds += 60; minutes--; }
    if (minutes < 0) { minutes += 60; hours--; }
    if (hours < 0) { hours += 24; days--; }
    if (days < 0) {
        // Borrow days from the previous month relative to the target
        const prevMonth = new Date(targetDate.getFullYear(), targetDate.getMonth(), 0);
        days += prevMonth.getDate();
        months--;
    }
    if (months < 0) { months += 12; years--; }

    if (els.years) els.years.textContent = pad(years);
    if (els.months) els.months.textContent = pad(months);
    if (els.days) els.days.textContent = pad(days);
    if (els.hours) els.hours.textContent = pad(hours);
    if (els.minutes) els.minutes.textContent = pad(minutes);
    if (els.seconds) els.seconds.textContent = pad(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* ============ Smooth Scroll for Anchor Links ============ */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

/* ============ Scroll Reveal Animation ============ */
const revealElements = document.querySelectorAll(".reveal");

if (reduceMotion) {
    revealElements.forEach((el) => el.classList.add("visible"));
} else {
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.1,
            rootMargin: "0px 0px -80px 0px",
        }
    );

    revealElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        // If already fully visible on load, skip animation
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            el.classList.add("visible");
        } else {
            revealObserver.observe(el);
        }
    });
}