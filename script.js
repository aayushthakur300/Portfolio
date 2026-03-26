/* =========================================
    1. Dark / Light Mode Toggle
========================================= */
const themeButton = document.getElementById('theme-button');
const themeIcon = themeButton.querySelector('i');
const htmlElement = document.documentElement;
const bodyElement = document.body; 

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
    
    if (savedTheme === 'light') {
        bodyElement.classList.add('light'); 
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }
}

themeButton.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        htmlElement.setAttribute('data-theme', 'light');
        bodyElement.classList.add('light'); 
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        localStorage.setItem('portfolio-theme', 'light');
    } else {
        htmlElement.setAttribute('data-theme', 'dark');
        bodyElement.classList.remove('light'); 
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        localStorage.setItem('portfolio-theme', 'dark');
    }
});

/* =========================================
    2. Toggle Icon Navbar (Mobile Menu)
========================================= */
let menuIcon = document.querySelector('.menu-icon i');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('fa-xmark');
    navbar.classList.toggle('active');
};

/* ✅ FIX ADDED: Close menu when clicking any nav link */
document.querySelectorAll('.navbar a').forEach(link => {
    link.onclick = () => {
        menuIcon.classList.remove('fa-xmark');
        navbar.classList.remove('active');
    };
});

/* =========================================
    3. Scroll Section Active Link & Sticky Header
========================================= */
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                const targetLink = document.querySelector('header nav a[href*=' + id + ']');
                if (targetLink) targetLink.classList.add('active');
            });
        }
    });

    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    menuIcon.classList.remove('fa-xmark');
    navbar.classList.remove('active');
};

/* =========================================
    4. Custom Typing Effect for Hero Section
========================================= */
const textArray = [
    "a Platform Engineer",
    "a Backend Engineer",
    "a DevSecOps Engineer",
    "an AI Integration Engineer",
    "a Full Stack Developer "
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typedTextSpan = document.querySelector(".danger-text");

function typeEffect() {
    if (!typedTextSpan) return;

    const currentWord = textArray[textIndex];
    
    if (isDeleting) {
        typedTextSpan.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedTextSpan.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typingSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        typingSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex++;
        if (textIndex >= textArray.length) {
            textIndex = 0;
        }
        typingSpeed = 500;
    }

    setTimeout(typeEffect, typingSpeed);
}

document.addEventListener("DOMContentLoaded", () => {
    if(typedTextSpan) {
        typedTextSpan.textContent = "";
        setTimeout(typeEffect, 1000);
    }
});

/* =========================================
    5. Interactive Terminal Animation
========================================= */
document.addEventListener("DOMContentLoaded", () => {
    const codeLines = document.querySelectorAll('.code-line');
    const codePreviewElement = document.querySelector('.code-preview');
    
    if (!codePreviewElement || codeLines.length === 0) return;

    codeLines.forEach(line => line.style.display = 'none');

    const terminalObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateTerminal();
                terminalObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    terminalObserver.observe(codePreviewElement);

    function animateTerminal() {
        const line1 = codeLines[0];
        const originalText = line1.textContent;
        line1.textContent = '';
        line1.style.display = 'block';
        
        let charIdx = 0;
        const typeInterval = setInterval(() => {
            line1.textContent += originalText[charIdx];
            charIdx++;
            
            if (charIdx === originalText.length) {
                clearInterval(typeInterval);
                
                setTimeout(() => {
                    if(codeLines[1]) {
                        codeLines[1].style.display = 'block';
                        
                        setTimeout(() => {
                            if(codeLines[2]) codeLines[2].style.display = 'block';
                        }, 800);
                    }
                }, 600);
            }
        }, 50);
    }
});
/* =========================================
    6. Mockshield Deployment Hub + Status Check
========================================= */
const modal = document.getElementById("mockshield-modal");

function openMockshieldModal() {
    if(modal) {
        modal.style.display = "block";
        document.body.style.overflow = "hidden";
    }
}

function closeMockshieldModal() {
    if(modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
}

// Add interactive "System Wake" effect to links
document.querySelectorAll('.deployment-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        const originalText = this.textContent;
        this.classList.add('status-loading');
        this.textContent = "Initializing...";
        
        // Simulates the link opening while showing a local "loading" state
        setTimeout(() => {
            this.classList.remove('status-loading');
            this.textContent = originalText;
        }, 3000); 
    });
});

window.onclick = function(event) {
    if (event.target == modal) closeMockshieldModal();
}