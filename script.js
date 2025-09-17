// Menu icon functionality
const menuIcon = document.querySelector('#menu-icon');
const nav = document.querySelector('nav');

menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('bx-x');
    nav.classList.toggle('active');
});

// Navigation functionality with smooth scrolling
const navLinks = document.querySelectorAll('nav a');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all links
        navLinks.forEach(link => link.classList.remove('active'));
        
        // Add active class to clicked link
        link.classList.add('active');
        
        // Smooth scroll to target section
        const targetSection = document.querySelector(link.getAttribute('href'));
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        
        // Close mobile menu if open
        menuIcon.classList.remove('bx-x');
        nav.classList.remove('active');
    });
});

// Update active nav link on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const scrollPos = window.scrollY + 200;
    
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        
        if (scrollPos >= top && scrollPos < top + height) {
            navLinks.forEach(link => link.classList.remove('active'));
            const activeLink = document.querySelector(`nav a[href="#${id}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
});

// Resume buttons functionality
const resumeBtns = document.querySelectorAll('.resume-btn');

resumeBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
        const resumeDetails = document.querySelectorAll('.resume-detail');
        resumeBtns.forEach(btn => btn.classList.remove('active'));
        btn.classList.add('active');

        resumeDetails.forEach(detail => detail.classList.remove('active'));
        resumeDetails[idx].classList.add('active');
    });
});

// Contact form functionality
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('form-status');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Show sending status
        formStatus.style.display = 'block';
        formStatus.className = 'form-status';
        formStatus.textContent = 'Sending message...';
        
        try {
            // Simulate form submission (replace with actual form submission logic)
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Show success message
            formStatus.className = 'form-status success';
            formStatus.textContent = 'Message sent successfully!';
            
            // Reset form
            contactForm.reset();
            
            // Hide status after 3 seconds
            setTimeout(() => {
                formStatus.style.display = 'none';
            }, 3000);
            
        } catch (error) {
            // Show error message
            formStatus.className = 'form-status error';
            formStatus.textContent = 'Failed to send message. Please try again.';
        }
    });
}

// Set initial active link on page load
window.addEventListener('load', () => {
    const hash = window.location.hash || '#home';
    const targetLink = document.querySelector(`nav a[href="${hash}"]`);
    
    if (targetLink) {
        navLinks.forEach(link => link.classList.remove('active'));
        targetLink.classList.add('active');
        
        const targetSection = document.querySelector(hash);
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});
