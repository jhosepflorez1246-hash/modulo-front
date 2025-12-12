document.addEventListener('DOMContentLoaded', function() {
    console.log('Página oficial de Noisy Boy cargada correctamente');
    
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const backToTop = document.getElementById('backToTop');
    const newsletterForm = document.getElementById('newsletterForm');
    const currentYear = document.getElementById('currentYear');
    const header = document.querySelector('header');
    const chineseCharacters = document.querySelectorAll('.character');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            hamburger.innerHTML = navLinks.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
    }
    

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            

            if (targetId === '#' || targetId.startsWith('http')) {
                return;
            }
            
            e.preventDefault();
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
               
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    

    if (backToTop) {
        window.addEventListener('scroll', function() {
          
            if (window.scrollY > 300) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
            
       
            if (header) {
                if (window.scrollY > 100) {
                    header.style.backgroundColor = 'rgba(10, 10, 26, 0.98)';
                    header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
                } else {
                    header.style.backgroundColor = 'rgba(10, 10, 26, 0.95)';
                    header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
                }
            }
        });
        
       
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
 
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (email && isValidEmail(email)) {
            
                const submitBtn = this.querySelector('.btn-newsletter');
                const originalText = submitBtn.innerHTML;
                
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
        
                    showOfficialMessage(`¡Gracias por suscribirte al boletín técnico de Tak Mashido Industries!<br>Hemos enviado un correo de confirmación a: <strong>${email}</strong>`);
 
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;

                    emailInput.value = '';
                }, 1500);
            } else {
                showOfficialMessage('Por favor, introduce una dirección de correo electrónico válida.', true);
            }
        });
    }

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    chineseCharacters.forEach(char => {
        char.addEventListener('mouseenter', function() {
            this.style.color = 'rgba(255, 215, 0, 0.3)';
            this.style.transform = 'scale(1.2)';
            this.style.transition = 'all 0.3s ease';
        });
        
        char.addEventListener('mouseleave', function() {
            this.style.color = 'rgba(255, 215, 0, 0.1)';
            this.style.transform = 'scale(1)';
        });
    });

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');

                if (entry.target.classList.contains('feature-card') || 
                    entry.target.classList.contains('document-card') ||
                    entry.target.classList.contains('stat-card')) {
                    setTimeout(() => {
                        entry.target.style.transform = 'translateY(0)';
                        entry.target.style.opacity = '1';
                    }, 100);
                }

                if (entry.target.classList.contains('timeline-item')) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateX(0)';
                    }, 200);
                }
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.feature-card, .document-card, .stat-card, .timeline-item, .highlight, .creator-frame').forEach(element => {
        observer.observe(element);
    });
    
    setTimeout(function() {
        document.querySelectorAll('.feature-card').forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
            card.classList.add('fade-in-up');
        });
    }, 500);
    
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < originalText.length) {
                heroTitle.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };

        setTimeout(typeWriter, 500);
    }
    
    const statValues = document.querySelectorAll('.stat-value');
    const statObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statValue = entry.target;
                if (statValue && !statValue.classList.contains('animated')) {
                    statValue.classList.add('animated');
                    
                    const finalValue = parseInt(statValue.textContent);
                    let startValue = 0;
                    const duration = 1500; // ms
                    const step = Math.ceil(finalValue / (duration / 16)); 
                    
                    const counter = setInterval(() => {
                        startValue += step;
                        if (startValue >= finalValue) {
                            startValue = finalValue;
                            clearInterval(counter);
                        }
                        statValue.textContent = startValue;
                    }, 16);
                }
            }
        });
    }, { threshold: 0.5 });
    
    statValues.forEach(stat => {
        statObserver.observe(stat);
    });

    setInterval(() => {
        const goldElements = document.querySelectorAll('.gold-effect');
        goldElements.forEach(el => {
            el.style.textShadow = `0 0 ${10 + Math.random() * 20}px rgba(255, 215, 0, ${0.5 + Math.random() * 0.5})`;
        });
    }, 1000);

    function showOfficialMessage(message, isError = false) {

        const messageEl = document.createElement('div');
        messageEl.className = 'official-message';
        messageEl.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${isError ? 'linear-gradient(145deg, #3c096c, #5a189a)' : 'linear-gradient(145deg, #5a189a, #7b2cbf)'};
            color: #ffd700;
            padding: 1.5rem;
            border-radius: 10px;
            border: 2px solid #ffd700;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            z-index: 2001;
            transform: translateX(400px);
            transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.1);
            max-width: 300px;
            font-family: 'Noto Sans SC', sans-serif;
            text-align: center;
        `;
        
        const icon = document.createElement('div');
        icon.style.cssText = `
            font-size: 2.5rem;
            margin-bottom: 0.5rem;
        `;
        icon.innerHTML = isError ? '<i class="fas fa-exclamation-triangle"></i>' : '<i class="fas fa-check-circle"></i>';
        
        const messageText = document.createElement('div');
        messageText.innerHTML = message;
        
        messageEl.appendChild(icon);
        messageEl.appendChild(messageText);
        document.body.appendChild(messageEl);
        
        setTimeout(() => {
            messageEl.style.transform = 'translateX(0)';
        }, 10);
        
        setTimeout(() => {
            messageEl.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (messageEl.parentNode) {
                    messageEl.parentNode.removeChild(messageEl);
                }
            }, 500);
        }, 5000);
        
        messageEl.addEventListener('click', function() {
            messageEl.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (messageEl.parentNode) {
                    messageEl.parentNode.removeChild(messageEl);
                }
            }, 500);
        });
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    

    document.querySelectorAll('.logo-text, .hero-title, .chinese-subtitle, .feature-icon, .document-icon, .creator-placeholder i').forEach(el => {
        el.classList.add('gold-effect');
    });
    
    document.querySelectorAll('.btn, .feature-card, .document-card').forEach(el => {
        el.addEventListener('click', function() {
            console.log('Interacción con elemento oficial registrada');
        });
    });
    
    document.querySelectorAll('.timeline-item').forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = `opacity 0.5s ease ${index * 0.2}s, transform 0.5s ease ${index * 0.2}s`;
    });
    
    console.log('JavaScript oficial cargado correctamente');
});