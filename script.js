// College Links Data
const collegeLinks = [
    {
        category: "Academics",
        links: [
            { name: "RVR Moodle", url: "http://courses.rvrjc.ac.in/moodle/" },
            { name: "College Website", url: "https://rvrjc.ac.in" },
            { name: "Academic Calendar", url: "https://rvrjcce.ac.in/xacademiccalender.php" },
            { name: "Course Information", url: "https://rvrjc.ac.in" }
        ]
    },
    {
        category: "Exams & Results",
        links: [
            { name: "Exam Schedule", url: "https://rvrjc.ac.in" },
            { name: "Results Portal", url: "https://rvrjcce.ac.in/examcell/results/index.php" },
            { name: "Exam Notifications", url: "https://rvrjc.ac.in" }
        ]
    },
    {
        category: "Placements",
        links: [
            { name: "Placement Portal", url: "https://rvrjc.ac.in" },
            { name: "Placement Information", url: "https://rvrjc.ac.in" },
            { name: "Career Services", url: "https://rvrjc.ac.in" },
            { name: "Job Notifications", url: "https://rvrjc.ac.in" }
        ]
    },
    {
        category: "Student Support",
        links: [
            { name: "Student Services", url: "https://rvrjc.ac.in" },
            { name: "Counseling Services", url: "https://rvrjc.ac.in" },
            { name: "Health Services", url: "https://rvrjc.ac.in" },
            { name: "Student Handbook", url: "https://rvrjc.ac.in" }
        ]
    }
];

const STORAGE_KEY = 'collegeSurvivalTips';

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    setupTabNavigation();
    loadAndDisplayTips();
    setupTipForm();
    displayCollegeLinks();
});

// Tab Navigation
function setupTabNavigation() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.tab-btn, .tab-content').forEach(el => el.classList.remove('active'));
            this.classList.add('active');
            document.getElementById(this.getAttribute('data-tab')).classList.add('active');
        });
    });
}

// Load and display tips
function loadAndDisplayTips() {
    const tips = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    const container = document.getElementById('tips-container');
    const emptyState = document.getElementById('empty-state');
    
    container.innerHTML = '';
    
    if (tips.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        tips.forEach(tip => container.appendChild(createTipCard(tip)));
    }
}

// Create tip card
function createTipCard(tip) {
    const card = document.createElement('div');
    card.className = 'tip-card';
    card.innerHTML = `
        <span class="tip-category">${tip.category}</span>
        <p class="tip-text">${tip.text}</p>
    `;
    return card;
}

// Setup tip form
function setupTipForm() {
    document.getElementById('tip-form').addEventListener('submit', e => {
        e.preventDefault();
        const category = document.getElementById('category').value;
        const text = document.getElementById('tip-text').value.trim();
        
        if (category && text) {
            const tips = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
            tips.push({ id: Date.now(), category, text });
            localStorage.setItem(STORAGE_KEY, JSON.stringify(tips));
            
            document.getElementById('tip-form').reset();
            loadAndDisplayTips();
            document.querySelector('[data-tab="tips"]').click();
        }
    });
}

// Display college links
function displayCollegeLinks() {
    const container = document.getElementById('links-container');
    
    collegeLinks.forEach(cat => {
        const div = document.createElement('div');
        div.className = 'link-category';
        div.innerHTML = `
            <h3>${cat.category}</h3>
            <ul class="link-list">
                ${cat.links.map(link => 
                    `<li><a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.name}</a></li>`
                ).join('')}
            </ul>
        `;
        container.appendChild(div);
    });
}
