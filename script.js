const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});


document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});


window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navLinks.classList.remove('active');
    }
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});


const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
  
    alert('¡Gracias por tu mensaje! Te contactaré pronto.');
    contactForm.reset();
});


function createFloatingElement() {
    const heroSection = document.querySelector('.hero-bg');
    if (!heroSection) return;
    
    const element = document.createElement('div');
    element.style.position = 'absolute';
    element.style.width = Math.random() * 100 + 50 + 'px';
    element.style.height = Math.random() * 100 + 50 + 'px';
    
    const color = Math.random() > 0.5 ? '177,156,217' : '212,175,55';
    element.style.background = `radial-gradient(circle, rgba(${color}, ${Math.random() * 0.3 + 0.1}) 0%, transparent 70%)`;
    
    element.style.borderRadius = '50%';
    element.style.filter = 'blur(40px)';
    element.style.left = Math.random() * 100 + '%';
    element.style.top = Math.random() * 100 + '%';
    element.style.opacity = '0';
    element.style.transition = 'opacity 2s, transform 20s linear';
    element.style.zIndex = '-1';
    
    heroSection.appendChild(element);
    
    
    setTimeout(() => {
        element.style.opacity = '0.3';
    }, 100);
    
   
    setTimeout(() => {
        element.style.transform = `translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px)`;
    }, 200);
    
    
    setTimeout(() => {
        element.style.opacity = '0';
        setTimeout(() => {
            if (element.parentNode) {
                element.parentNode.removeChild(element);
            }
        }, 2000);
    }, 15000);
}


let particlesInterval;
function startParticles() {
    
    if (particlesInterval) {
        clearInterval(particlesInterval);
    }
    
    
    particlesInterval = setInterval(createFloatingElement, 3000);
    
    
    for (let i = 0; i < 5; i++) {
        setTimeout(createFloatingElement, i * 500);
    }
}


document.addEventListener('DOMContentLoaded', () => {
    startParticles();
});


const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

document.querySelectorAll('.tech-card, .project-card, .stat-item').forEach(el => {
    observer.observe(el);
});