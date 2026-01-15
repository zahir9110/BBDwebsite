// Copiez ici tout le contenu qui était dans les balises <script>

const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-link-item');
const icon = mobileToggle.querySelector('i');

// Mobile Menu
if(mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
            mobileToggle.setAttribute('aria-expanded', 'true');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            mobileToggle.setAttribute('aria-expanded', 'false');
        }
    });
}
if(navLinksItems) {
    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            if(icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                mobileToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });
}

// Header Scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if(header) header.classList.toggle('scrolled', window.scrollY > 50);
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Reveal Animation
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
revealElements.forEach(el => revealObserver.observe(el));

// 3D Tilt
const tiltCards = document.querySelectorAll('.js-tilt');
tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
});

// Form Handling
const contactForm = document.getElementById('contactForm');
if(contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const submitBtn = document.getElementById('submitBtn');
        const feedbackDiv = document.getElementById('form-feedback');
        const formData = new FormData(this);
        const data = Object.fromEntries(formData.entries());

        submitBtn.disabled = true;
        submitBtn.textContent = 'Envoi...';

        fetch('contact.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(result => {
            feedbackDiv.style.display = 'block';
            if (result.success) {
                feedbackDiv.style.color = 'green';
                feedbackDiv.textContent = "Envoyé !";
                contactForm.reset();
            } else {
                feedbackDiv.style.color = 'red';
                feedbackDiv.textContent = "Erreur.";
            }
        })
        .catch(error => {
            // Simulation mode
            feedbackDiv.style.display = 'block';
            feedbackDiv.style.color = '#155724';
            feedbackDiv.style.background = '#d4edda';
            feedbackDiv.style.padding = '15px';
            feedbackDiv.textContent = "Simulation: Message reçu.";
            contactForm.reset();
        })
        .finally(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Envoyer';
        });
    });
}
