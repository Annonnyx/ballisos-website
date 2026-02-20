// ===== Language System =====
let currentLanguage = localStorage.getItem('language') || 'en';

function getTranslation(key) {
    const keys = key.split('.');
    let value = translations[currentLanguage];
    for (const k of keys) {
        value = value?.[k];
    }
    return value || translations.en[key.split('.')[0]]?.[key.split('.')[1]] || key;
}

function translatePage() {
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        const translation = getTranslation(key);
        if (translation) {
            if (element.tagName === 'INPUT' && element.type === 'text') {
                element.placeholder = translation;
            } else if (element.tagName === 'INPUT' && element.type === 'email') {
                element.placeholder = translation;
            } else if (element.tagName === 'TEXTAREA') {
                element.placeholder = translation;
            } else if (element.tagName === 'OPTION') {
                element.textContent = translation;
            } else {
                element.textContent = translation;
            }
        }
    });
}

function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    translatePage();
    
    // Update language selector
    const langSelect = document.getElementById('languageSelect');
    if (langSelect) langSelect.value = lang;
}

// Initialize language on page load
if (typeof translations !== 'undefined') {
    const savedLang = localStorage.getItem('language') || 'en';
    changeLanguage(savedLang);
}

// ===== Navigation =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

function activateNavLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
}

window.addEventListener('scroll', activateNavLink);

// ===== Smooth Scroll =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ===== Particle Effect =====
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (10 + Math.random() * 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

createParticles();

// ===== Counter Animation =====
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Intersection Observer for counters
const statNumbers = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && entry.target.textContent === '0') {
            const target = parseInt(entry.target.getAttribute('data-target'));
            animateCounter(entry.target, target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
    counterObserver.observe(stat);
});

// ===== Scroll Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add fade-in class to elements
const animateElements = document.querySelectorAll('.about-content, .team-card, .game-content, .project-card, .stat-card');
animateElements.forEach(el => {
    el.classList.add('fade-in');
    fadeObserver.observe(el);
});

// ===== Parallax Effect =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    const particles = document.getElementById('particles');
    
    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
        
        if (particles) {
            particles.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    }
});

// ===== Fire Effect Animation =====
const fireEffect = document.querySelector('.fire-effect');
if (fireEffect) {
    setInterval(() => {
        const intensity = 0.3 + Math.random() * 0.5;
        fireEffect.style.opacity = intensity;
    }, 200);
}

// ===== Cursor Trail Effect (Optional Enhancement) =====
let cursorTrail = [];
const maxTrailLength = 10;

document.addEventListener('mousemove', (e) => {
    if (window.innerWidth > 968) { // Only on desktop
        cursorTrail.push({ x: e.clientX, y: e.clientY, time: Date.now() });
        
        if (cursorTrail.length > maxTrailLength) {
            cursorTrail.shift();
        }
        
        // Remove old trail points
        cursorTrail = cursorTrail.filter(point => Date.now() - point.time < 500);
    }
});

// ===== Page Load Animation =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===== Keyboard Navigation =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ===== Performance Optimization =====
let ticking = false;

function updateOnScroll() {
    activateNavLink();
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
    }
});

// ===== Settings Toggle =====
const settingsToggle = document.getElementById('settingsToggle');
const settingsMenu = document.getElementById('settingsMenu');

if (settingsToggle && settingsMenu) {
    settingsToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        settingsMenu.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
        if (!settingsMenu.contains(e.target) && !settingsToggle.contains(e.target)) {
            settingsMenu.classList.remove('active');
        }
    });
}

// ===== Theme Toggle (Light/Dark Mode) =====
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme') || 'dark';

if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    if (themeToggle) {
        themeToggle.querySelector('span').textContent = '☀️';
        themeToggle.querySelector('span').nextElementSibling.textContent = 'Light Mode';
    }
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const isLight = document.body.classList.contains('light-mode');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
        
        const icon = themeToggle.querySelector('span');
        const text = icon.nextElementSibling;
        if (isLight) {
            icon.textContent = '☀️';
            text.textContent = 'Light Mode';
        } else {
            icon.textContent = '🌙';
            text.textContent = 'Dark Mode';
        }
    });
}

// ===== Dyslexic Mode Toggle =====
const dyslexicToggle = document.getElementById('dyslexicToggle');
const savedDyslexic = localStorage.getItem('dyslexic') === 'true';

if (savedDyslexic) {
    document.body.classList.add('dyslexic-mode');
    if (dyslexicToggle) {
        dyslexicToggle.querySelector('span').nextElementSibling.textContent = 'Dyslexic Mode: ON';
    }
}

if (dyslexicToggle) {
    dyslexicToggle.addEventListener('click', () => {
        document.body.classList.toggle('dyslexic-mode');
        const isDyslexic = document.body.classList.contains('dyslexic-mode');
        localStorage.setItem('dyslexic', isDyslexic);
        
        const text = dyslexicToggle.querySelector('span').nextElementSibling;
        text.textContent = isDyslexic ? 'Dyslexic Mode: ON' : 'Dyslexic Mode';
    });
}

// ===== Admin Login =====
const adminToggle = document.getElementById('adminToggle');
const adminModal = document.getElementById('adminModal');
const adminLoginForm = document.getElementById('adminLoginForm');
const closeAdminModal = document.getElementById('closeAdminModal');
const adminPanel = document.getElementById('adminPanel');
const closeAdminPanel = document.getElementById('closeAdminPanel');

if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    // Enable admin on localhost
    enableAdminMode();
    if (adminToggle) {
        adminToggle.addEventListener('click', () => {
            if (adminPanel) {
                adminPanel.style.display = 'flex';
                setTimeout(() => {
                    adminPanel.classList.add('active');
                }, 10);
            }
            setupAdminTabs();
            loadAdminData();
        });
    }
} else {
    // Hide admin toggle on production
    if (adminToggle) adminToggle.style.display = 'none';
}

function enableAdminMode() {
    document.querySelectorAll('.editable-text').forEach(el => {
        el.classList.add('admin-mode');
        el.contentEditable = 'true';
        el.style.cursor = 'text';
    });
}

function disableAdminMode() {
    document.querySelectorAll('.editable-text').forEach(el => {
        el.classList.remove('admin-mode');
        el.contentEditable = 'false';
        el.style.cursor = 'default';
    });
}

// ===== Projects Management =====
function loadProjects() {
    const projects = JSON.parse(localStorage.getItem('projects') || JSON.stringify([
        {
            id: 1,
            title: 'Ballisos',
            description: 'Our flagship open-world medieval fantasy game where you play as a creature of fire.',
            badge: 'Main Project',
            status: 'In Development',
            image: '',
            isMain: true
        },
        {
            id: 2,
            title: 'Other Projects',
            description: "We're working on exciting new projects in the medieval and fantasy genre. Stay tuned for updates!",
            badge: 'Coming Soon',
            status: 'In Development',
            image: '',
            isMain: false
        }
    ]));

    const container = document.getElementById('projectsContainer');
    if (!container) return;

    container.innerHTML = projects.map(project => `
        <div class="project-card ${project.isMain ? 'main-project' : ''}" data-id="${project.id}">
            ${project.image ? `
                <div class="project-image">
                    <img src="${project.image}" alt="${project.title}" onerror="this.parentElement.style.display='none';">
                </div>
            ` : ''}
            <div class="project-card-content">
                <div class="project-header">
                    <h3>${project.title}</h3>
                    <span class="project-badge">${project.badge}</span>
                </div>
                <p>${project.description}</p>
                <div class="project-status">
                    <span class="status-dot"></span>
                    <span>${project.status}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function loadAdminProjects() {
    const projects = JSON.parse(localStorage.getItem('projects') || '[]');
    const container = document.getElementById('projectsEditor');
    if (!container) return;

    container.innerHTML = projects.map((project, index) => `
        <div class="admin-editor-item" data-id="${project.id}">
            <input type="text" value="${project.title || ''}" data-field="title" placeholder="Project Title">
            <textarea data-field="description" placeholder="Description">${project.description || ''}</textarea>
            <input type="text" value="${project.badge || ''}" data-field="badge" placeholder="Badge">
            <input type="text" value="${project.status || ''}" data-field="status" placeholder="Status">
            <label style="display: block; margin: 0.5rem 0; color: var(--text-light);">
                <input type="text" value="${project.image || ''}" data-field="image" placeholder="Image URL (optional)" style="width: 100%; padding: 0.5rem; margin-top: 0.5rem; background: var(--darker-bg); border: 1px solid var(--border-color); border-radius: 5px; color: var(--text-light); font-family: 'Raleway', sans-serif;">
            </label>
            ${project.image ? `
                <div style="margin: 0.5rem 0; max-width: 200px; border-radius: 5px; overflow: hidden; border: 1px solid var(--border-color);">
                    <img src="${project.image}" alt="Preview" style="width: 100%; height: auto; display: block;" onerror="this.parentElement.style.display='none';">
                </div>
            ` : ''}
            <label style="display: flex; align-items: center; gap: 0.5rem; margin: 0.5rem 0; color: var(--text-light);">
                <input type="checkbox" ${project.isMain ? 'checked' : ''} data-field="isMain"> Main Project
            </label>
            <button onclick="removeProject(${project.id})" style="margin-top: 0.5rem;">Remove</button>
        </div>
    `).join('');
}

function addNewProject() {
    const projects = JSON.parse(localStorage.getItem('projects') || '[]');
    const newProject = {
        id: Date.now(),
        title: 'New Project',
        description: 'Project description',
        badge: 'Coming Soon',
        status: 'In Development',
        image: '',
        isMain: false
    };
    projects.push(newProject);
    localStorage.setItem('projects', JSON.stringify(projects));
    loadAdminProjects();
    loadProjects();
}

function removeProject(id) {
    const projects = JSON.parse(localStorage.getItem('projects') || '[]');
    const filtered = projects.filter(p => p.id !== id);
    localStorage.setItem('projects', JSON.stringify(filtered));
    loadAdminProjects();
    loadProjects();
}

// ===== Special Thanks Management =====
function loadThanks() {
    const thanks = JSON.parse(localStorage.getItem('thanks') || '[]');
    const container = document.getElementById('thanksContainer');
    if (!container) return;

    if (thanks.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-gray);">No members added yet. Use admin panel to add members.</p>';
        return;
    }

    container.innerHTML = thanks.map(member => `
        <div class="thanks-card" data-id="${member.id}">
            <div class="thanks-avatar">
                ${member.image ? 
                    `<img src="${member.image}" alt="${member.name}" onerror="this.parentElement.innerHTML='<div class=\\'avatar-placeholder\\'>${member.name.charAt(0)}</div>'">` :
                    `<div class="avatar-placeholder">${member.name.charAt(0)}</div>`
                }
            </div>
            <h3 class="thanks-name">${member.name}</h3>
            <p class="thanks-role">${member.role}</p>
        </div>
    `).join('');
}

function loadAdminThanks() {
    const thanks = JSON.parse(localStorage.getItem('thanks') || '[]');
    const container = document.getElementById('thanksEditor');
    if (!container) return;

    container.innerHTML = thanks.map(member => `
        <div class="admin-editor-item" data-id="${member.id}">
            <input type="text" value="${member.name}" data-field="name" placeholder="Name">
            <input type="text" value="${member.role}" data-field="role" placeholder="Role">
            <input type="text" value="${member.image || ''}" data-field="image" placeholder="Image URL">
            <button onclick="removeThanks(${member.id})">Remove</button>
        </div>
    `).join('');
}

function addNewThanks() {
    const thanks = JSON.parse(localStorage.getItem('thanks') || '[]');
    const newMember = {
        id: Date.now(),
        name: 'New Member',
        role: 'Role',
        image: ''
    };
    thanks.push(newMember);
    localStorage.setItem('thanks', JSON.stringify(thanks));
    loadAdminThanks();
    loadThanks();
}

function removeThanks(id) {
    const thanks = JSON.parse(localStorage.getItem('thanks') || '[]');
    const filtered = thanks.filter(t => t.id !== id);
    localStorage.setItem('thanks', JSON.stringify(filtered));
    loadAdminThanks();
    loadThanks();
}

// ===== Admin Tab Switching =====
function setupAdminTabs() {
    const adminTabs = document.querySelectorAll('.admin-tab');
    const adminTabContents = document.querySelectorAll('.admin-tab-content');

    adminTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');
            
            if (!targetTab) return;
            
            // Remove active from all tabs and contents
            adminTabs.forEach(t => t.classList.remove('active'));
            adminTabContents.forEach(c => c.classList.remove('active'));
            
            // Add active to clicked tab
            tab.classList.add('active');
            
            // Show corresponding content
            const targetContent = document.getElementById(targetTab + 'Tab');
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

// Setup admin tabs when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupAdminTabs);
} else {
    setupAdminTabs();
}

// ===== Save Admin Changes =====
function saveAdminChanges() {
    // Save projects
    const projectItems = document.querySelectorAll('#projectsEditor .admin-editor-item');
    const projects = Array.from(projectItems).map(item => ({
        id: parseInt(item.getAttribute('data-id')),
        title: item.querySelector('[data-field="title"]').value,
        description: item.querySelector('[data-field="description"]').value,
        badge: item.querySelector('[data-field="badge"]').value,
        status: item.querySelector('[data-field="status"]').value,
        image: item.querySelector('[data-field="image"]') ? item.querySelector('[data-field="image"]').value : '',
        isMain: item.querySelector('[data-field="isMain"]').checked
    }));
    localStorage.setItem('projects', JSON.stringify(projects));

    // Save thanks
    const thanksItems = document.querySelectorAll('#thanksEditor .admin-editor-item');
    const thanks = Array.from(thanksItems).map(item => ({
        id: parseInt(item.getAttribute('data-id')),
        name: item.querySelector('[data-field="name"]').value,
        role: item.querySelector('[data-field="role"]').value,
        image: item.querySelector('[data-field="image"]').value
    }));
    localStorage.setItem('thanks', JSON.stringify(thanks));

    // Save text content
    const textElements = document.querySelectorAll('.editable-text');
    const textData = {};
    textElements.forEach(el => {
        const key = el.getAttribute('data-key');
        if (key) {
            textData[key] = el.textContent;
        }
    });
    localStorage.setItem('textContent', JSON.stringify(textData));

    // Reload displays
    loadProjects();
    loadThanks();
    
    // Reload text content
    Object.keys(textData).forEach(key => {
        const el = document.querySelector(`[data-key="${key}"]`);
        if (el) el.textContent = textData[key];
    });

    alert('Changes saved successfully!');
}

function loadAdminTextEditor() {
    const container = document.getElementById('textEditor');
    if (!container) return;
    
    const editableTexts = document.querySelectorAll('.editable-text[data-key]');
    if (editableTexts.length === 0) {
        container.innerHTML = '<p style="color: var(--text-gray);">No editable text elements found. Text with data-key attributes can be edited directly on the page when in admin mode.</p>';
        return;
    }
    
    container.innerHTML = '<p style="color: var(--text-gray); margin-bottom: 1rem;">Click on text with ✏️ icons on the page to edit directly. Changes are saved when you click "Save Changes".</p>';
    
    const textList = document.createElement('div');
    textList.style.display = 'flex';
    textList.style.flexDirection = 'column';
    textList.style.gap = '0.5rem';
    
    editableTexts.forEach(el => {
        const key = el.getAttribute('data-key');
        const preview = document.createElement('div');
        preview.style.padding = '0.5rem';
        preview.style.background = 'var(--darker-bg)';
        preview.style.borderRadius = '5px';
        preview.style.fontSize = '0.9rem';
        preview.style.color = 'var(--text-gray)';
        preview.textContent = `${key}: ${el.textContent.substring(0, 50)}...`;
        textList.appendChild(preview);
    });
    
    container.appendChild(textList);
}

function loadGameImage() {
    const gameImageUrl = localStorage.getItem('mainGameImage') || '';
    const gameImage = document.getElementById('gameImage');
    const gamePlaceholder = document.getElementById('mainGameImage');
    
    if (!gamePlaceholder) return;
    
    const fireEffect = gamePlaceholder.querySelector('.fire-effect');
    const gameLogo = gamePlaceholder.querySelector('.game-logo');
    
    if (gameImageUrl && gameImage) {
        gameImage.src = gameImageUrl;
        gameImage.style.display = 'block';
        gameImage.onerror = () => {
            gameImage.style.display = 'none';
            if (fireEffect) fireEffect.style.display = 'block';
            if (gameLogo) gameLogo.style.display = 'block';
        };
        if (fireEffect) fireEffect.style.display = 'none';
        if (gameLogo) gameLogo.style.display = 'none';
    } else {
        if (gameImage) gameImage.style.display = 'none';
        if (fireEffect) fireEffect.style.display = 'block';
        if (gameLogo) gameLogo.style.display = 'block';
    }
    
    // Update admin preview
    const previewImg = document.getElementById('gameImagePreviewImg');
    const preview = document.getElementById('gameImagePreview');
    const input = document.getElementById('mainGameImageInput');
    
    if (input) {
        input.value = gameImageUrl;
        if (gameImageUrl && previewImg && preview) {
            previewImg.src = gameImageUrl;
            preview.style.display = 'block';
            previewImg.onerror = () => {
                preview.style.display = 'none';
            };
        } else if (preview) {
            preview.style.display = 'none';
        }
    }
}

function updateGameImage() {
    const input = document.getElementById('mainGameImageInput');
    if (!input) return;
    
    const imageUrl = input.value.trim();
    localStorage.setItem('mainGameImage', imageUrl);
    loadGameImage();
    alert('Game image updated!');
}

// Setup game image input preview
function setupGameImagePreview() {
    const input = document.getElementById('mainGameImageInput');
    const preview = document.getElementById('gameImagePreview');
    const previewImg = document.getElementById('gameImagePreviewImg');
    
    if (input && preview && previewImg) {
        input.addEventListener('input', (e) => {
            const url = e.target.value.trim();
            if (url) {
                previewImg.src = url;
                preview.style.display = 'block';
                previewImg.onerror = () => {
                    preview.style.display = 'none';
                };
            } else {
                preview.style.display = 'none';
            }
        });
    }
}

function loadAdminData() {
    loadAdminProjects();
    loadAdminThanks();
    loadAdminTextEditor();
    loadGameImage();
    setupGameImagePreview();
    
    // Load saved text content
    const textData = JSON.parse(localStorage.getItem('textContent') || '{}');
    Object.keys(textData).forEach(key => {
        const el = document.querySelector(`[data-key="${key}"]`);
        if (el) el.textContent = textData[key];
    });
}

// ===== Form Validation & Security =====
const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const validateName = (name) => {
    return name.trim().length >= 2 && name.trim().length <= 50;
};

const validateMessage = (message) => {
    return message.trim().length >= 10 && message.trim().length <= 1000;
};

const sanitizeInput = (input) => {
    return input.replace(/[<>]/g, '').trim();
};

const rateLimit = (() => {
    const submissions = {};
    const LIMIT = 5; // 5 submissions per hour
    const WINDOW = 60 * 60 * 1000; // 1 hour

    return (formType) => {
        const now = Date.now();
        const key = `${formType}_${new Date().toDateString()}`;

        if (!submissions[key]) {
            submissions[key] = [];
        }

        // Clean old submissions
        submissions[key] = submissions[key].filter(time => now - time < WINDOW);

        if (submissions[key].length >= LIMIT) {
            return false;
        }

        submissions[key].push(now);
        return true;
    };
})();

// ===== Form Submissions =====
const showMessage = (elementId, message, isError = false) => {
    const el = document.getElementById(elementId);
    if (el) {
        el.textContent = message;
        el.className = `form-message ${isError ? 'error' : 'success'}`;
        el.style.display = 'block';

        // Hide message after 5 seconds
        setTimeout(() => {
            el.style.opacity = '0';
            setTimeout(() => {
                el.style.display = 'none';
                el.style.opacity = '1';
            }, 500);
        }, 5000);
    }
};

const setFormLoading = (formId, isLoading) => {
    const form = document.getElementById(formId);
    if (!form) return;
    
    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) {
        submitButton.disabled = isLoading;
        submitButton.innerHTML = isLoading ? 
            '<span class="spinner"></span> Sending...' : 
            submitButton.getAttribute('data-original-text') || submitButton.textContent;
    }
};

// Save original button text on page load
document.addEventListener('DOMContentLoaded', () => {
    const forms = ['newsletterForm', 'contactForm', 'joinForm'];
    forms.forEach(formId => {
        const form = document.getElementById(formId);
        if (form) {
            const submitButton = form.querySelector('button[type="submit"]');
            if (submitButton) {
                submitButton.setAttribute('data-original-text', submitButton.textContent);
            }
        }
    });
});

// Newsletter Form
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Rate limiting
        if (!rateLimit('newsletter')) {
            showMessage('newsletterMessage', 'Too many submissions. Please try again later.', true);
            return;
        }

        // Validation
        const email = sanitizeInput(document.getElementById('newsletterEmail').value);
        const name = sanitizeInput(document.getElementById('newsletterName').value || 'Subscriber');
        const preorder = document.getElementById('newsletterPreorder').checked;

        if (!validateEmail(email)) {
            showMessage('newsletterMessage', 'Please enter a valid email address.', true);
            return;
        }

        if (!validateName(name)) {
            showMessage('newsletterMessage', 'Please enter a valid name.', true);
            return;
        }

        setFormLoading('newsletterForm', true);

        try {
            // Save to EmailJS
            await emailjs.send('service_gbb212e', 'template_h7ir5gn', {
                to_email: 'ballisos.contact@gmail.com',
                name: name,
                email: email,
                subject: 'New Newsletter Subscription',
                message: `New newsletter subscription from ${name} (${email}). Preorder interest: ${preorder ? 'Yes' : 'No'}`,
                time: new Date().toLocaleString(),
                reply_to: email
            });
            
            // Save to Google Sheets
            try {
                const response = await fetch('https://script.google.com/macros/s/AKfycbzxBg2ENWnQk5NRSdl6609pQj9lhscQhvzGhSnu4GjHiOVs_K1smD7tmdjq5YGey2stkw/exec', {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        email: email,
                        name: name,
                        preorder: preorder,
                        timestamp: new Date().toISOString()
                    })
                });
                
                // Even in no-cors mode, we can't read the response, but we know the request was sent
                console.log('Subscriber data sent to Google Sheets');
                
                // Save to localStorage as backup
                const subscribers = JSON.parse(localStorage.getItem('newsletterSubscribers') || '[]');
                subscribers.push({ email, name, preorder, date: new Date().toISOString() });
                localStorage.setItem('newsletterSubscribers', JSON.stringify(subscribers));
                
                showMessage('newsletterMessage', 'Thank you for subscribing! You\'ll hear from us soon!');
                newsletterForm.reset();
            } catch (error) {
                console.error('Error saving to Google Sheets:', error);
                // Still save to localStorage even if Google Sheets fails
                const subscribers = JSON.parse(localStorage.getItem('newsletterSubscribers') || '[]');
                subscribers.push({ email, name, preorder, date: new Date().toISOString() });
                localStorage.setItem('newsletterSubscribers', JSON.stringify(subscribers));
                
                showMessage('newsletterMessage', 'Thank you for subscribing! You\'ll hear from us soon! (Note: Your subscription was saved locally)');
                newsletterForm.reset();
            }
        } catch (error) {
            console.error('Error sending newsletter subscription:', error);
            showMessage('newsletterMessage', 'Failed to subscribe. Please try again later.', true);
        } finally {
            setFormLoading('newsletterForm', false);
        }
    });
}

// Contact Form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Rate limiting
        if (!rateLimit('contact')) {
            showMessage('contactMessage', 'Too many submissions. Please try again later.', true);
            return;
        }

        // Validation
        const name = sanitizeInput(document.getElementById('contactName').value);
        const email = sanitizeInput(document.getElementById('contactEmail').value);
        const subject = sanitizeInput(document.getElementById('contactSubject').value);
        const message = sanitizeInput(document.getElementById('contactMessage').value);

        if (!validateName(name)) {
            showMessage('contactMessage', 'Please enter a valid name (2-50 characters).', true);
            return;
        }

        if (!validateEmail(email)) {
            showMessage('contactMessage', 'Please enter a valid email address.', true);
            return;
        }

        if (subject.length < 5 || subject.length > 100) {
            showMessage('contactMessage', 'Subject must be between 5-100 characters.', true);
            return;
        }

        if (!validateMessage(message)) {
            showMessage('contactMessage', 'Message must be between 10-1000 characters.', true);
            return;
        }

        setFormLoading('contactForm', true);
        
        try {
            console.log('Attempting to send contact form data...');
            console.log('EmailJS Service ID:', 'service_gbb212e');
            console.log('Template ID:', 'template_xyx8ktk');
            console.log('Form data:', { name, email, subject, message });
            
            const templateParams = {
                to_email: 'ballisos.contact@gmail.com',
                name: name,  // Changed from from_name to name to match template
                email: email,  // Added email as a separate variable
                subject: `Contact Form: ${subject}`,
                message: message,
                time: new Date().toLocaleString(),  // Added time variable
                reply_to: email
            };
            console.log('Sending with params:', templateParams);
            
            // Save to EmailJS
            const response = await emailjs.send(
                'service_gbb212e',
                'template_hh1q4da',  // Updated template ID
                templateParams
            );
            
            console.log('EmailJS response:', response);
            
            if (response.status === 200) {
                // Save to localStorage as backup
                const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
                contacts.push({ name, email, subject, message, date: new Date().toISOString() });
                localStorage.setItem('contacts', JSON.stringify(contacts));
                
                showMessage('contactMessage', 'Thank you for your message! We\'ll get back to you soon.');
                contactForm.reset();
            } else {
                throw new Error(`Unexpected response status: ${response.status}`);
            }
        } catch (error) {
            console.error('Error details:', {
                name: error.name,
                message: error.message,
                status: error.status,
                text: error.text,
                stack: error.stack
            });
            showMessage('contactMessage', 'Failed to send message. Please try again later or contact us directly at ballisos.contact@gmail.com', true);
        } finally {
            setFormLoading('contactForm', false);
        }
    });
}

// Join Us Form
const joinForm = document.getElementById('joinForm');
if (joinForm) {
    joinForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Rate limiting
        if (!rateLimit('join')) {
            showMessage('joinMessage', 'Too many submissions. Please try again later.', true);
            return;
        }

        // Validation
        const name = sanitizeInput(document.getElementById('joinName').value);
        const email = sanitizeInput(document.getElementById('joinEmail').value);
        const discord = sanitizeInput(document.getElementById('joinDiscord').value || 'Not provided');
        const role = document.getElementById('joinRole').value;
        const experience = sanitizeInput(document.getElementById('joinExperience').value || 'No experience provided');
        const motivation = sanitizeInput(document.getElementById('joinMotivation').value);

        if (!validateName(name)) {
            showMessage('joinMessage', 'Please enter a valid name (2-50 characters).', true);
            return;
        }

        if (!validateEmail(email)) {
            showMessage('joinMessage', 'Please enter a valid email address.', true);
            return;
        }

        if (!role || role === '') {
            showMessage('joinMessage', 'Please select a role.', true);
            return;
        }

        if (motivation.length < 20 || motivation.length > 1000) {
            showMessage('joinMessage', 'Motivation must be between 20-1000 characters.', true);
            return;
        }

        setFormLoading('joinForm', true);
        
        try {
            // Save to EmailJS
            await emailjs.send('service_gbb212e', 'YOUR_JOIN_TEMPLATE_ID', {
                to_email: 'ballisos.contact@gmail.com',
                from_name: name,
                from_email: email,
                subject: `New Application: ${name} for ${role} role`,
                role: role,
                discord: discord,
                experience: experience,
                motivation: motivation,
                reply_to: email
            });
            
            // Save to localStorage as backup
            const applications = JSON.parse(localStorage.getItem('applications') || '[]');
            applications.push({ name, email, discord, role, experience, motivation, date: new Date().toISOString() });
            localStorage.setItem('applications', JSON.stringify(applications));
            
            showMessage('joinMessage', 'Thank you for your application! We\'ll review it and get back to you soon.');
            joinForm.reset();
        } catch (error) {
            console.error('Error sending application:', error);
            showMessage('joinMessage', 'Failed to submit application. Please try again later.', true);
        } finally {
            setFormLoading('joinForm', false);
        }
    });
}

// ===== Language Selector =====
const languageSelect = document.getElementById('languageSelect');
if (languageSelect) {
    languageSelect.value = currentLanguage;
    languageSelect.addEventListener('change', (e) => {
        changeLanguage(e.target.value);
    });
}

// ===== Initialize =====
window.addEventListener('DOMContentLoaded', () => {
    loadProjects();
    loadThanks();
    loadGameImage();
    setupGameImagePreview();
    
    // Translate page after content loads
    if (typeof translations !== 'undefined') {
        translatePage();
    }
    
    // Add fade-in to new elements
    const newAnimateElements = document.querySelectorAll('.shop-content, .contact-content, .join-content, .thanks-card');
    newAnimateElements.forEach(el => {
        el.classList.add('fade-in');
        fadeObserver.observe(el);
    });
});
