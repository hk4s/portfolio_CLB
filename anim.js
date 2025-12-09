// ========================================
// PORTFOLIO BTS SIO SISR - JAVASCRIPT
// ========================================

// ========== ANIMATION MATRIX BACKGROUND ==========
const canvas = document.getElementById('matrix-bg');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);

function drawMatrix() {
    ctx.fillStyle = 'rgba(10, 14, 39, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#3b82f6';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

setInterval(drawMatrix, 35);

// Redimensionnement du canvas
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }
    });
});

// ========== CONFIGURATION EMAILJS ==========
// ⚠️ REMPLACE CES 3 VALEURS PAR LES TIENNES ! ⚠️
const EMAILJS_PUBLIC_KEY = 'UAUzpmBxISX0Ucv0J';        // Ex: 'aBcD1234EfGh5678'
const EMAILJS_SERVICE_ID = 'service_j5nrgpd';       // Ex: 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'template_fvf8guf';     // Ex: 'template_xyz789'

// Initialisation EmailJS
emailjs.init(EMAILJS_PUBLIC_KEY);

// ========== GESTION FORMULAIRE CONTACT AVEC EMAILJS ==========
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Récupération des données du formulaire
    const nom = document.getElementById('nom').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Récupération du bouton
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Afficher l'état de chargement
    submitBtn.innerHTML = '⏳ Envoi en cours...';
    submitBtn.disabled = true;
    
    // Paramètres à envoyer (correspondent aux {{variables}} du template EmailJS)
    const templateParams = {
        nom: nom,
        email: email,
        message: message
    };
    
    // Envoi avec EmailJS
    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
        .then(function(response) {
            console.log('✅ Message envoyé avec succès !', response.status, response.text);
            
            // Message de succès
            alert('✅ Message envoyé avec succès ! Je te répondrai rapidement.');
            
            // Reset du formulaire
            document.getElementById('contact-form').reset();
            
            // Restaurer le bouton
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
        }, function(error) {
            console.error('❌ Erreur lors de l\'envoi:', error);
            
            // Message d'erreur
            alert('❌ Erreur lors de l\'envoi. Vérifie ta connexion internet ou réessaie plus tard.');
            
            // Restaurer le bouton
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        });
});

// ========== ANIMATIONS AU SCROLL ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Application des animations sur les cards
document.querySelectorAll('.card, .project-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ========== HIGHLIGHT NAVIGATION ACTIVE ==========
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('nav a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});