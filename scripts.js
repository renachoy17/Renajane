// Global Active Link Update Function
function updateActiveLink() {
    const hash = window.location.hash || '#activity-home';
    const navButtons = document.querySelectorAll('#activity-nav .nav-link');
    const mainTitle = document.getElementById('main-title');
    
    navButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('href') === hash) {
            btn.classList.add('active');
            mainTitle.textContent = btn.textContent.trim();
        }
    });

    const projectTitles = {
        '#activity-home': 'Home',
        '#activity-1': '1. Personal Profile | About Me',
        '#activity-2': '2. Layout/Grid: Multi-Component UI Design',
        '#activity-3': '3. JavaScript: Access Toggle Protocol (Show/Hide Content)',
        '#activity-4': '4. CSS: Data Hover Reveal (Pure CSS Interaction)',
        '#activity-5': '5. JavaScript: Theme Mode Switch (User Preference)',
        '#activity-projects': 'Projects | Activities',
        '#activity-contact': 'Contact | Contact Me'
    };
    
    mainTitle.textContent = projectTitles[hash] || 'Portfolio Section';
}

window.addEventListener('hashchange', updateActiveLink);
document.addEventListener('DOMContentLoaded', () => {
    updateActiveLink();
    if (!window.location.hash) {
        const defaultSection = document.getElementById('activity-home');
        if (defaultSection) {
             defaultSection.classList.add('default-active');
        }
    }
});

// Activity 3: Toggle Info Show/Hide
document.addEventListener('DOMContentLoaded', () => {
    const activeSection = document.getElementById('activity-3');
    if (!activeSection) return;

    const btnAboutme = activeSection.querySelector("#a3-btn-aboutme");
    const divAboutme = activeSection.querySelector("#a3-info");

    if (btnAboutme && divAboutme) {
        btnAboutme.addEventListener("click", function () {
            const isShown = divAboutme.classList.toggle("a3-show");
            btnAboutme.textContent = isShown ? "CLOSE DATA" : "ACCESS BIODATA";
        });
    }
});

// Activity 5: Dark Mode Toggle
document.addEventListener('DOMContentLoaded', () => {
    const wrapper = document.getElementById('a5-wrapper');
    const toggle = document.getElementById('a5-darkModeToggle');
    if (!wrapper || !toggle) return;

    const body = document.body;
    const card = wrapper.querySelector('.a5-card');
    const slider = wrapper.querySelector('.a5-slider');
    const h4 = card.querySelector('h4');

    const accentPurple = '#9333ea';
    const accentBlue = '#3b82f6';

    const lightBg = '#f0f4f8';
    const lightText = '#1f2937';
    const lightCardBg = 'rgba(255, 255, 255, 0.8)';
    const lightCardBorder = 'rgba(0, 0, 0, 0.1)';

    function applyTheme(isDark) {
        if (isDark) {
            body.style.background = `linear-gradient(135deg, #121223 0%, #08081a 100%)`;
            body.style.color = 'var(--text-light)';
            card.style.background = 'rgba(0, 0, 0, 0.3)';
            card.style.borderColor = 'rgba(255, 255, 255, 0.2)';
            h4.style.color = 'white';
            slider.style.backgroundColor = accentPurple;
            localStorage.setItem('a5-theme-glass', 'dark');
        } else {
            body.style.background = lightBg;
            body.style.color = lightText;
            card.style.background = lightCardBg;
            card.style.borderColor = lightCardBorder;
            h4.style.color = accentPurple;
            slider.style.backgroundColor = accentBlue;
            localStorage.setItem('a5-theme-glass', 'light');
        }
    }

    const savedTheme = localStorage.getItem('a5-theme-glass');
    const isDarkMode = (savedTheme === 'dark' || savedTheme === null);
    
    applyTheme(isDarkMode);
    toggle.checked = isDarkMode;

    toggle.addEventListener('change', () => applyTheme(toggle.checked));
});
