// Initialize Particles.js
particlesJS("particles-js", {
    particles: {
        number: { value: 60, density: { enable: true, value_area: 800 } },
        color: { value: "#3a86ff" },
        shape: { type: "circle", stroke: { width: 0, color: "#000000" } },
        opacity: { value: 0.3, random: true, anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false } },
        size: { value: 3, random: true, anim: { enable: true, speed: 2, size_min: 0.1, sync: false } },
        line_linked: {
            enable: true,
            distance: 150,
            color: "#3a86ff",
            opacity: 0.1,
            width: 1
        },
        move: {
            enable: true,
            speed: 1,
            direction: "none",
            random: true,
            straight: false,
            out_mode: "out",
            bounce: false
        }
    },
    interactivity: {
        detect_on: "canvas",
        events: {
            onhover: { enable: true, mode: "grab" },
            onclick: { enable: true, mode: "push" },
            resize: true
        },
        modes: {
            grab: { distance: 140, line_linked: { opacity: 0.2 } },
            push: { particles_nb: 4 }
        }
    },
    retina_detect: true
});

// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        navLinks.classList.remove('active');
        
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// PDF Modal
const solutionBtns = document.querySelectorAll('.solution-btn');
const pdfModal = document.getElementById('pdfModal');
const pdfViewer = document.getElementById('pdfViewer');
const closeModal = document.querySelector('.close-modal');
const modalTitle = document.getElementById('modalTitle');

solutionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const pdfFile = btn.getAttribute('data-pdf');
        modalTitle.textContent = btn.closest('.challenge-card').querySelector('h3').textContent + " Solution";
        pdfViewer.src = `pdfs/${pdfFile}`;
        pdfModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
});

closeModal.addEventListener('click', () => {
    pdfModal.style.display = 'none';
    pdfViewer.src = '';
    document.body.style.overflow = 'auto';
});

window.addEventListener('click', (e) => {
    if (e.target === pdfModal) {
        pdfModal.style.display = 'none';
        pdfViewer.src = '';
        document.body.style.overflow = 'auto';
    }
});

// Form Submission
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Form validation
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    if (name && email && subject && message) {
        // In a real application, you would send the form data to a server here
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    }
});

// Sticky header
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 0);
});

// Accordion functionality
document.addEventListener('DOMContentLoaded', function() {
    const panels = document.querySelectorAll('.resume-panel');
    
    // Open first panel by default
    if (panels.length > 0) {
        panels[0].classList.add('active');
    }
    
    panels.forEach(panel => {
        const header = panel.querySelector('.panel-header');
        
        header.addEventListener('click', () => {
            // Close all other panels
            panels.forEach(p => {
                if (p !== panel) {
                    p.classList.remove('active');
                }
            });
            
            // Toggle current panel
            panel.classList.toggle('active');
        });
    });
});


// Project Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
button.addEventListener('click', () => {
    const filter = button.getAttribute('data-filter');

    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    projectCards.forEach(card => {
    const category = card.getAttribute('data-category');
    card.style.display = (filter === 'all' || filter === category) ? 'block' : 'none';
    });
});
});

// SKILLS FILTER
document.querySelector('.panel-header').addEventListener('click', () => {
const panelContent = document.querySelector('.panel-content');
const toggleIcon = document.querySelector('.toggle-icon i');
if (panelContent.style.display === 'none' || panelContent.style.display === '') {
    panelContent.style.display = 'block';
    toggleIcon.classList.replace('fa-chevron-down', 'fa-chevron-up');
} else {
    panelContent.style.display = 'none';
    toggleIcon.classList.replace('fa-chevron-up', 'fa-chevron-down');
}
});

const filterBtns = document.querySelectorAll('.filter-btn');
const skillCategories = document.querySelectorAll('.skill-category');

filterBtns.forEach(btn => {
btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');
    skillCategories.forEach(category => {
    category.style.display = category.getAttribute('data-category') === filter ? 'block' : 'none';
    });
});
});

// Clear Form
window.addEventListener("load", function () {
  const form = document.getElementById("emailForm");
  if (form) form.reset();
});

