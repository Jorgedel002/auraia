// Smooth scroll con offset para el header fijo
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Resaltar el enlace activo del nav según la sección visible
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

function highlightNavOnScroll() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('text-white', 'font-bold');
                link.classList.add('text-slate-400');
                
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.remove('text-slate-400');
                    link.classList.add('text-white', 'font-bold');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNavOnScroll);
window.addEventListener('load', highlightNavOnScroll);

// Aplicar animaciones específicas a las secciones
document.querySelectorAll('section').forEach((section, index) => {
    if (index === 0) {
        // Hero section - animación CSS personalizada
        section.classList.add('hero-animate');
    } else {
        // Resto de secciones - fade-up con AOS
        section.setAttribute('data-aos', 'fade-up');
        section.setAttribute('data-aos-duration', '1000');
    }
});

// Inicializar AOS (Animate On Scroll) después de aplicar los atributos
AOS.init({
    duration: 1000,
    easing: 'ease-out-cubic',
    once: true,
    offset: 50,
    delay: 0,
    disable: false,
    mirror: false
});

// Animación de conteo para estadísticas
let statsAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            statsAnimated = true;
            
            // Animar cada estadística
            const stats = [
                { id: 'stat-1', target: 24, duration: 2 },
                { id: 'stat-2', target: 99, duration: 2 },
                { id: 'stat-3', target: 5, duration: 1.5 },
                { id: 'stat-4', target: 40, duration: 2, prefix: '-' }
            ];
            
            stats.forEach(stat => {
                const element = document.getElementById(stat.id);
                if (element && typeof countUp !== 'undefined') {
                    const options = {
                        duration: stat.duration,
                        useEasing: true,
                        useGrouping: false,
                        prefix: stat.prefix || ''
                    };
                    const counter = new countUp.CountUp(stat.id, stat.target, options);
                    if (!counter.error) {
                        counter.start();
                    } else {
                        console.error(counter.error);
                    }
                }
            });
        }
    });
}, { threshold: 0.5 });

// Observar la sección de beneficios
const benefitsSection = document.querySelector('#beneficios');
if (benefitsSection) {
    statsObserver.observe(benefitsSection);
}
