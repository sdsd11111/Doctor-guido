// Navegación móvil
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle del menú móvil
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
  });
}

// Cerrar menú al hacer clic en un enlace
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    document.body.classList.remove('no-scroll');
  });
});

// Cambiar header al hacer scroll
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll <= 0) {
    header.classList.remove('scroll-up');
    return;
  }
  
  if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
    // Desplazamiento hacia abajo
    header.classList.remove('scroll-up');
    header.classList.add('scroll-down');
  } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
    // Desplazamiento hacia arriba
    header.classList.remove('scroll-down');
    header.classList.add('scroll-up');
  }
  
  lastScroll = currentScroll;
});

// Animación de elementos al hacer scroll
const animateOnScroll = () => {
  const elements = document.querySelectorAll('.animate-on-scroll');
  
  elements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (elementTop < windowHeight - 100) {
      element.classList.add('animated');
    }
  });
};

// Llamar a la función al cargar y al hacer scroll
window.addEventListener('load', animateOnScroll);
window.addEventListener('scroll', animateOnScroll);

// Smooth scroll para enlaces internos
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

// Cargar video de YouTube de forma perezosa
const loadYouTubeVideos = () => {
  const videoContainers = document.querySelectorAll('.video-container');
  
  const loadVideo = (container) => {
    const videoId = container.getAttribute('data-video-id');
    if (!videoId) return;
    
    const iframe = document.createElement('iframe');
    iframe.setAttribute('src', `https://www.youtube.com/embed/${videoId}?autoplay=1`);
    iframe.setAttribute('frameborder', '0');
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
    iframe.setAttribute('allowfullscreen', '');
    
    container.innerHTML = '';
    container.appendChild(iframe);
  };
  
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        loadVideo(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '200px',
    threshold: 0.1
  });
  
  videoContainers.forEach(container => {
    observer.observe(container);
  });
};

// Inicializar cuando el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
  // Activar el menú actual según la sección visible
  const sections = document.querySelectorAll('section[id]');
  
  const highlightNav = () => {
    let scrollY = window.pageYOffset;
    
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 100;
      const sectionId = section.getAttribute('id');
      const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLink?.classList.add('active');
      } else {
        navLink?.classList.remove('active');
      }
    });
  };
  
  window.addEventListener('scroll', highlightNav);
  
  // Inicializar cargadores de video
  loadYouTubeVideos();
  
  // Añadir animación a los elementos con la clase 'fade-in'
  const fadeElements = document.querySelectorAll('.fade-in');
  
  const fadeInOnScroll = () => {
    fadeElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const elementVisible = 150;
      
      if (elementTop < window.innerHeight - elementVisible) {
        element.classList.add('visible');
      }
    });
  };
  
  // Ejecutar al cargar y al hacer scroll
  fadeInOnScroll();
  window.addEventListener('scroll', fadeInOnScroll);
});

// Manejar el envío del formulario de contacto
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.textContent;
    
    try {
      // Mostrar estado de carga
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando...';
      
      // Aquí iría la lógica para enviar el formulario
      // Por ahora, simulamos un envío exitoso después de 1.5 segundos
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mostrar mensaje de éxito
      const successMessage = document.createElement('div');
      successMessage.className = 'success-message';
      successMessage.textContent = '¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.';
      contactForm.appendChild(successMessage);
      
      // Limpiar el formulario
      contactForm.reset();
      
      // Ocultar el mensaje después de 5 segundos
      setTimeout(() => {
        successMessage.style.opacity = '0';
        setTimeout(() => {
          successMessage.remove();
        }, 300);
      }, 5000);
      
    } catch (error) {
      console.error('Error al enviar el formulario:', error);
      alert('Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo más tarde.');
    } finally {
      // Restaurar el botón
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }
  });
}

// Inicializar el slider de testimonios
const initTestimonialsSlider = () => {
  const slider = document.querySelector('.testimonials-slider');
  if (!slider) return;
  
  const slides = slider.querySelectorAll('.testimonial-card');
  const dotsContainer = slider.querySelector('.slider-dots');
  let currentSlide = 0;
  
  // Crear puntos de navegación
  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.className = 'slider-dot';
    dot.setAttribute('aria-label', `Ir al testimonio ${index + 1}`);
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer?.appendChild(dot);
  });
  
  const dots = slider.querySelectorAll('.slider-dot');
  
  const updateSlider = () => {
    slides.forEach((slide, index) => {
      slide.style.transform = `translateX(${100 * (index - currentSlide)}%)`;
    });
    
    // Actualizar puntos de navegación
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentSlide);
    });
  };
  
  const goToSlide = (index) => {
    currentSlide = (index + slides.length) % slides.length;
    updateSlider();
  };
  
  const nextSlide = () => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlider();
  };
  
  // Inicializar el slider
  updateSlider();
  
  // Cambiar automáticamente los slides cada 5 segundos
  let slideInterval = setInterval(nextSlide, 5000);
  
  // Pausar el slider al pasar el ratón por encima
  slider.addEventListener('mouseenter', () => {
    clearInterval(slideInterval);
  });
  
  // Reanudar el slider al quitar el ratón
  slider.addEventListener('mouseleave', () => {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000);
  });
};

// Inicializar el slider cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', initTestimonialsSlider);
