// ========================================
// PORTFOLIO PROFESIONAL - JAVASCRIPT
// ========================================

'use strict';

// ========================================
// 1. LOADER - Pantalla de carga
// ========================================

window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 1000);
});


// ========================================
// 2. CURSOR PERSONALIZADO
// ========================================

const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.transform = `translate(${e.clientX - 5}px, ${e.clientY - 5}px)`;
        cursorFollower.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
    });

    // Efecto hover en enlaces y botones
    const interactiveElements = document.querySelectorAll('a, button, .proyecto-card');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorFollower.style.transform += ' scale(1.5)';
            cursorFollower.style.borderColor = '#0ea5e9';
        });
        
        el.addEventListener('mouseleave', () => {
            cursorFollower.style.transform = cursorFollower.style.transform.replace(' scale(1.5)', '');
            cursorFollower.style.borderColor = '#0ea5e9';
        });
    });
}


// ========================================
// 3. NAVEGACIÓN - Menú móvil y efectos
// ========================================

const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.getElementById('navbar');

// Toggle menú móvil
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navegación suave
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Efecto scroll en navbar
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});


// ========================================
// 4. DESTACAR ENLACE ACTIVO
// ========================================

function updateActiveLink() {
    const sections = document.querySelectorAll('.section, .hero');
    const scrollPosition = window.scrollY + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveLink);
updateActiveLink();


// ========================================
// 5. CONTADOR ANIMADO - Estadísticas
// ========================================

function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Observador para animar cuando sea visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = parseInt(entry.target.getAttribute('data-count'));
            animateCounter(entry.target, target);
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statNumbers = document.querySelectorAll('.stat-number');
statNumbers.forEach(stat => statsObserver.observe(stat));


// ========================================
// 6. BARRAS DE PROGRESO - Animación
// ========================================

const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progress = entry.target.getAttribute('data-progress');
            entry.target.style.width = progress + '%';
            skillsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

const skillBars = document.querySelectorAll('.skill-progress');
skillBars.forEach(bar => skillsObserver.observe(bar));


// ========================================
// 7. ANIMACIÓN DE ENTRADA - Elementos
// ========================================

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

// Aplicar a cards y elementos
const animatedElements = document.querySelectorAll(
    '.proyecto-card, .timeline-item, .habilidades-categoria, .contacto-item'
);

animatedElements.forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = `all 0.6s ease ${index * 0.1}s`;
    fadeInObserver.observe(element);
});


// ========================================
// 8. FORMULARIO DE CONTACTO
// ========================================

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Obtener valores
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const asunto = document.getElementById('asunto').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
    
    // Validación
    if (!nombre || !email || !asunto || !mensaje) {
        showNotification('Por favor, completa todos los campos', 'error');
        return;
    }
    
    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Por favor, introduce un email válido', 'error');
        return;
    }
    
    // Simulación de envío (en producción conectarías con un backend)
    showNotification('¡Mensaje enviado correctamente! Te contactaré pronto.', 'success');
    
    // Limpiar formulario
    contactForm.reset();
    
    // En producción, aquí enviarías los datos a tu servidor
    console.log('Datos del formulario:', { nombre, email, asunto, mensaje });
});


// ========================================
// 9. SISTEMA DE NOTIFICACIONES
// ========================================

function showNotification(message, type = 'success') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilos inline
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        padding: '1rem 1.5rem',
        background: type === 'success' ? '#10b981' : '#ef4444',
        color: 'white',
        borderRadius: '0.5rem',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        zIndex: '10000',
        animation: 'slideIn 0.3s ease',
        maxWidth: '400px'
    });
    
    document.body.appendChild(notification);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Agregar animaciones para notificaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);


// ========================================
// 10. BOTÓN VOLVER ARRIBA
// ========================================

const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});


// ========================================
// 11. EFECTO PARALLAX EN HERO
// ========================================

const hero = document.querySelector('.hero');
const heroContent = document.querySelector('.hero-content');
const heroVisual = document.querySelector('.hero-visual');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    if (scrolled < window.innerHeight) {
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.4}px)`;
            heroContent.style.opacity = 1 - (scrolled / 600);
        }
        
        if (heroVisual) {
            heroVisual.style.transform = `translateY(${scrolled * 0.2}px)`;
        }
    }
});


// ========================================
// 12. DETECCIÓN DE DISPOSITIVO
// ========================================

function isMobile() {
    return window.innerWidth <= 768;
}

// Deshabilitar ciertas animaciones en móvil para mejor performance
if (isMobile()) {
    document.body.classList.add('mobile');
    
    // Deshabilitar cursor personalizado
    if (cursor) cursor.style.display = 'none';
    if (cursorFollower) cursorFollower.style.display = 'none';
}


// ========================================
// 13. LAZY LOADING DE IMÁGENES
// ========================================

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            
            // Si tiene data-src, cargar la imagen
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            }
            
            img.classList.add('loaded');
            imageObserver.unobserve(img);
        }
    });
});

const lazyImages = document.querySelectorAll('img[data-src]');
lazyImages.forEach(img => imageObserver.observe(img));


// ========================================
// 14. PREVENIR COMPORTAMIENTO POR DEFECTO
// ========================================

// Prevenir clic derecho en imágenes (opcional)
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('contextmenu', (e) => {
        // Comentado por defecto, descomentar si quieres proteger imágenes
        // e.preventDefault();
    });
});


// ========================================
// 15. REGISTRO DE ANALYTICS
// ========================================

// Función para registrar eventos (integrar con Google Analytics)
function trackEvent(category, action, label = '') {
    console.log('Event tracked:', { category, action, label });
    
    // Integración con Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
}

// Registrar clics en proyectos
document.querySelectorAll('.proyecto-link').forEach(link => {
    link.addEventListener('click', (e) => {
        const projectName = e.target.closest('.proyecto-card').querySelector('.proyecto-titulo').textContent;
        trackEvent('Projects', 'Click', projectName);
    });
});

// Registrar envío de formulario
contactForm.addEventListener('submit', () => {
    trackEvent('Contact', 'Form Submit', 'Contact Form');
});


// ========================================
// 16. MANEJO DE ERRORES GLOBAL
// ========================================

window.addEventListener('error', (e) => {
    console.error('Error capturado:', e.message);
    // Aquí podrías enviar el error a un servicio de logging
});


// ========================================
// 17. PERFORMANCE MONITORING
// ========================================

if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            
            console.log('Tiempo de carga de la página:', pageLoadTime + 'ms');
            
            // Enviar a analytics si es necesario
            trackEvent('Performance', 'Page Load Time', pageLoadTime.toString());
        }, 0);
    });
}


// ========================================
// 18. MEJORAS DE ACCESIBILIDAD
// ========================================

// Manejo de teclas para navegación
document.addEventListener('keydown', (e) => {
    // ESC para cerrar menú móvil
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }
    
    // Tab trap en menú móvil cuando está abierto
    if (e.key === 'Tab' && navMenu.classList.contains('active')) {
        const focusableElements = navMenu.querySelectorAll('a, button');
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey && document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
        }
    }
});


// ========================================
// 19. ANIMACIÓN DE SCROLL PARA TIMELINE
// ========================================

const timelineItems = document.querySelectorAll('.timeline-item');

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateX(0)';
        }
    });
}, { threshold: 0.2 });

timelineItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-50px)';
    item.style.transition = `all 0.6s ease ${index * 0.2}s`;
    timelineObserver.observe(item);
});


// ========================================
// 20. MENSAJE DE CONSOLA PERSONALIZADO
// ========================================

console.log(
    '%c¡Hola Developer! 👋',
    'color: #0ea5e9; font-size: 24px; font-weight: bold; padding: 10px;'
);

console.log(
    '%cGracias por revisar mi código. Este portfolio fue creado con HTML5, CSS3 y JavaScript vanilla.',
    'color: #6366f1; font-size: 14px; padding: 5px;'
);

console.log(
    '%c¿Te interesa colaborar? ¡Contacta conmigo!',
    'color: #8b5cf6; font-size: 14px; padding: 5px;'
);

console.log(
    '%c📧 Email: ana.garcia@email.com',
    'color: #64748b; font-size: 12px; padding: 5px;'
);


// ========================================
// FIN DEL ARCHIVO
// ========================================

console.log('%c✅ JavaScript cargado correctamente', 'color: #10b981; font-weight: bold;');