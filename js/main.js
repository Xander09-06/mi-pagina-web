// = INICIALIZACIÓN =
document.addEventListener('DOMContentLoaded', function() {
    inicializarApp();
});

function inicializarApp() {
    cargarTemaGuardado();
    actualizarAnioFooter();
    configurarMenuResponsivo();
    configurarModalPersonajes();
    configurarFormulario();
    configurarSeccionAcerca();
    configurarControlMusica();
}

// ========== MODO OSCURO/CLARO ==========
function cargarTemaGuardado() {
    const temaGuardado = localStorage.getItem('tema') || 'light';
    document.documentElement.setAttribute('data-theme', temaGuardado);
    actualizarIconoTema(temaGuardado);
}

document.getElementById('themeToggle')?.addEventListener('click', function() {
    const temaActual = document.documentElement.getAttribute('data-theme');
    const nuevoTema = temaActual === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', nuevoTema);
    localStorage.setItem('tema', nuevoTema);
    actualizarIconoTema(nuevoTema);
});

function actualizarIconoTema(tema) {
    const boton = document.getElementById('themeToggle');
    if (boton) {
        boton.textContent = tema === 'dark' ? '☀️' : '🌙';
    }
}

// =MENÚ RESPONSIVO =
function configurarMenuResponsivo() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (!menuToggle || !navMenu) return;
    
    menuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Cerrar menú al seleccionar una opción
    const menuLinks = navMenu.querySelectorAll('a');
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', function(e) {
        if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// = MODAL DE PERSONAJES =
const personajesData = {
    Ash_ketchum: {
        nombre: "Ash Ketchum",
        descripcion: "Ash Ketchum es un joven entrenador Pokémon originario de Pueblo Paleta. Es apasionado, determinado y siempre busca mejorar, con un sueño muy claro: convertirse en Maestro Pokémon. Su característica más notable es su gran corazón y su habilidad para crear fuertes lazos con sus Pokémon.",
        habilidades: "Motiva a sus Pokémon al máximo",
        serie: "Pokémon: ¡Atrápalos ya!/ Viajes Definitivos Pokémon",
        historia: "A los 10 años, Ash recibe a Pikachu como su primer Pokémon. Tras un inicio complicado, ambos crean un vínculo inquebrantable. Viajan por distintas regiones como Kanto, Johto, Hoenn, Sinnoh, Teselia, Kalos, Alola y Galar.",
        frase: "No se trata de ganar… se trata de dar lo mejor de ti."
    },
    Pikachu: {
        nombre: "Pikachu",
        descripcion: "Pikachu es un Pokémon de tipo Eléctrico, pequeño, amarillo y extremadamente expresivo. Es el compañero inseparable de Ash y una de las criaturas más reconocidas del mundo Pokémon.",
        habilidades: "Domina ataques eléctricos como: Impactrueno, Rayo, Rayo Rápido y Voltio Cruel.",
        serie: "Pokémon: ¡Atrápalos ya!/ Viajes Definitivos Pokémon",
        historia: "Inicialmente Pikachu no quería obedecer a Ash, pero al enfrentar juntos a un grupo de Spearow, se hicieron inseparables. Desde entonces Pikachu es el primer, principal y más confiable Pokémon de Ash.",
        frase: "¡Pika-Pika!"
    }
};

function configurarModalPersonajes() {
    const modal = document.getElementById('modalPersonaje');
    
    // Cerrar modal al hacer clic fuera del contenido
    if (modal) {
        window.addEventListener('click', function(e) {
            if (e.target === modal) {
                cerrarModal();
            }
        });
    }
}

function abrirModal(personajeId) {
    const modal = document.getElementById('modalPersonaje');
    const modalBody = document.getElementById('modalBody');
    const personaje = personajesData[personajeId];
    
    if (!personaje) return;
    
    modalBody.innerHTML = `
        <h2 style="color: var(--accent-color); margin-bottom: 1rem;">${personaje.nombre}</h2>
        <p style="margin-bottom: 1rem;"><strong>Serie:</strong> ${personaje.serie}</p>
        <p style="margin-bottom: 1rem;">${personaje.descripcion}</p>
        <h3 style="color: var(--secondary-color); margin: 1.5rem 0 0.5rem;">Historia</h3>
        <p style="margin-bottom: 1rem;">${personaje.historia}</p>
        <h3 style="color: var(--secondary-color); margin: 1.5rem 0 0.5rem;">Habilidades</h3>
        <p style="margin-bottom: 1rem;">${personaje.habilidades}</p>
        <blockquote style="border-left: 4px solid var(--accent-color); padding-left: 1rem; margin: 1.5rem 0; font-style: italic; color: var(--secondary-color);">
            "${personaje.frase}"
        </blockquote>
    `;
    
    modal.style.display = 'block';
}

function cerrarModal() {
    const modal = document.getElementById('modalPersonaje');
    if (modal) {
        modal.style.display = 'none';
    }
}



// = NOTICIAS EXPANDIBLES =
function mostrarNoticia(numero) {
    const noticiaCompleta = document.getElementById(`noticia${numero}`);
    const boton = event.target;
    
    if (noticiaCompleta.style.display === 'none' || noticiaCompleta.style.display === '') {
        noticiaCompleta.style.display = 'block';
        boton.textContent = 'Leer menos';
    } else {
        noticiaCompleta.style.display = 'none';
        boton.textContent = 'Leer más';
    }
}

// VALIDACIÓN DE FORMULARIO
function configurarFormulario() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nombre = document.getElementById('nombre');
        const email = document.getElementById('email');
        const mensaje = document.getElementById('mensaje');
        
        let esValido = true;
        
        // Validar nombre
        if (nombre.value.trim() === '') {
            mostrarError('errorNombre', 'Por favor ingresa tu nombre');
            nombre.classList.add('error');
            nombre.classList.remove('success');
            esValido = false;
        } else if (nombre.value.trim().length < 3) {
            mostrarError('errorNombre', 'El nombre debe tener al menos 3 caracteres');
            nombre.classList.add('error');
            nombre.classList.remove('success');
            esValido = false;
        } else {
            limpiarError('errorNombre');
            nombre.classList.remove('error');
            nombre.classList.add('success');
        }
        
        // Validar email
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.value.trim() === '') {
            mostrarError('errorEmail', 'Por favor ingresa tu correo electrónico');
            email.classList.add('error');
            email.classList.remove('success');
            esValido = false;
        } else if (!regexEmail.test(email.value)) {
            mostrarError('errorEmail', 'Por favor ingresa un correo válido');
            email.classList.add('error');
            email.classList.remove('success');
            esValido = false;
        } else {
            limpiarError('errorEmail');
            email.classList.remove('error');
            email.classList.add('success');
        }
        
        // Validar mensaje
        if (mensaje.value.trim() === '') {
            mostrarError('errorMensaje', 'Por favor ingresa un mensaje');
            mensaje.classList.add('error');
            mensaje.classList.remove('success');
            esValido = false;
        } else if (mensaje.value.trim().length < 10) {
            mostrarError('errorMensaje', 'El mensaje debe tener al menos 10 caracteres');
            mensaje.classList.add('error');
            mensaje.classList.remove('success');
            esValido = false;
        } else {
            limpiarError('errorMensaje');
            mensaje.classList.remove('error');
            mensaje.classList.add('success');
        }
        
        // Si todo es válido, mostrar mensaje de éxito
        if (esValido) {
            const mensajeExito = document.getElementById('mensajeExito');
            mensajeExito.style.display = 'block';
            form.reset();
            
            // Limpiar clases de éxito
            nombre.classList.remove('success');
            email.classList.remove('success');
            mensaje.classList.remove('success');
            
            // Ocultar mensaje después de 5 segundos
            setTimeout(() => {
                mensajeExito.style.display = 'none';
            }, 5000);
        }
    });
    
    // Validación en tiempo real
    const campos = [
        { input: document.getElementById('nombre'), error: 'errorNombre', min: 3 },
        { input: document.getElementById('email'), error: 'errorEmail', tipo: 'email' },
        { input: document.getElementById('mensaje'), error: 'errorMensaje', min: 10 }
    ];
    
    campos.forEach(campo => {
        if (campo.input) {
            campo.input.addEventListener('blur', function() {
                validarCampo(this, campo.error, campo.tipo, campo.min);
            });
        }
    });
}

function validarCampo(input, errorId, tipo, min) {
    const valor = input.value.trim();
    
    if (valor === '') {
        input.classList.remove('error', 'success');
        limpiarError(errorId);
        return;
    }
    
    if (tipo === 'email') {
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(valor)) {
            input.classList.add('error');
            input.classList.remove('success');
            mostrarError(errorId, 'Correo electrónico inválido');
        } else {
            input.classList.remove('error');
            input.classList.add('success');
            limpiarError(errorId);
        }
    } else if (min) {
        if (valor.length < min) {
            input.classList.add('error');
            input.classList.remove('success');
            mostrarError(errorId, `Debe tener al menos ${min} caracteres`);
        } else {
            input.classList.remove('error');
            input.classList.add('success');
            limpiarError(errorId);
        }
    }
}

function mostrarError(elementoId, mensaje) {
    const elemento = document.getElementById(elementoId);
    if (elemento) {
        elemento.textContent = mensaje;
        elemento.style.display = 'block';
    }
}

function limpiarError(elementoId) {
    const elemento = document.getElementById(elementoId);
    if (elemento) {
        elemento.textContent = '';
        elemento.style.display = 'none';
    }
}

// = FOOTER DINÁMICO =
function actualizarAnioFooter() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        const anioActual = new Date().getFullYear();
        yearElement.textContent = anioActual;
    }
}

// = CONTROL DE MÚSICA =
function configurarControlMusica() {
    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    
    if (!musicToggle || !bgMusic) return;
    
    let musicaReproduciendo = false;
    
    musicToggle.addEventListener('click', function() {
        if (musicaReproduciendo) {
            bgMusic.pause();
            musicToggle.textContent ='🔇';
            musicaReproduciendo = false;
        } else {
            bgMusic.play().catch(err => {
                console.log('No se pudo reproducir el audio:', err);
                alert('Por favor, agrega un archivo de audio en assets/anime-music.mp3');
            });
            musicToggle.textContent ='🔊';
            musicaReproduciendo = true;
        }
    });
    
    // Control de volumen (opcional)
    bgMusic.volume = 0.3; // 30% del volumen máximo
}

// ========== MEJORA 10: SECCIÓN ACERCA DE ==========
function configurarSeccionAcerca() {
    const btnAcerca = document.getElementById('btnAcerca');
    const acercaContent = document.getElementById('acercaContent');
    
    if (!btnAcerca || !acercaContent) return;
    
    btnAcerca.addEventListener('click', function() {
        acercaContent.classList.toggle('active');
        
        if (acercaContent.classList.contains('active')) {
            btnAcerca.textContent = 'Ocultar información';
        } else {
            btnAcerca.textContent = 'Acerca de AnimeLab';
        }
    });
}

// ========== FUNCIONES AUXILIARES ==========

// Scroll suave para los enlaces de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animación de aparición al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animaciones
document.querySelectorAll('.personaje-card, .galeria-item, .noticia-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});