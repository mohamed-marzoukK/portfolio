// scripts.js - Fichier JavaScript externe pour le site web personnel

// ==================== FONCTIONS POUR LE QUIZ ====================

// Fonction pour calculer le score du quiz
function calculateScore() {
    let score = 0;
    const total = 12;
    const answersList = document.getElementById('answers-list');
    
    if (!answersList) return;
    
    answersList.innerHTML = '';

    // Question 1 - Réponse correcte: a (Hyper Text Markup Language)
    if (document.getElementById('q1a').checked === true &&
        document.getElementById('q1b').checked === false &&
        document.getElementById('q1c').checked === false) {
        score++;
        addAnswerItem(1, true, 'HTML signifie Hyper Text Markup Language');
    } else {
        addAnswerItem(1, false, 'HTML signifie Hyper Text Markup Language');
    }

    // Question 2 - Réponse correcte: b (CSS)
    if (document.getElementById('q2a').checked === false &&
        document.getElementById('q2b').checked === true &&
        document.getElementById('q2c').checked === false) {
        score++;
        addAnswerItem(2, true, 'CSS (Cascading Style Sheets) est utilisé pour styliser les pages web');
    } else {
        addAnswerItem(2, false, 'CSS (Cascading Style Sheets) est utilisé pour styliser les pages web');
    }

    // Question 3 - Réponse correcte: b (<a>)
    if (document.getElementById('q3a').checked === false &&
        document.getElementById('q3b').checked === true &&
        document.getElementById('q3c').checked === false) {
        score++;
        addAnswerItem(3, true, 'La balise <a> est utilisée pour créer des liens hypertextes');
    } else {
        addAnswerItem(3, false, 'La balise <a> est utilisée pour créer des liens hypertextes');
    }

    // Question 4 - Réponse correcte: b (React)
    if (document.getElementById('q4a').checked === false &&
        document.getElementById('q4b').checked === true &&
        document.getElementById('q4c').checked === false) {
        score++;
        addAnswerItem(4, true, 'React est actuellement le framework JavaScript le plus populaire');
    } else {
        addAnswerItem(4, false, 'React est actuellement le framework JavaScript le plus populaire');
    }

    // Question 5 - Réponse correcte: a (Cascading Style Sheets)
    if (document.getElementById('q5a').checked === true &&
        document.getElementById('q5b').checked === false &&
        document.getElementById('q5c').checked === false) {
        score++;
        addAnswerItem(5, true, 'CSS signifie Cascading Style Sheets');
    } else {
        addAnswerItem(5, false, 'CSS signifie Cascading Style Sheets');
    }

    // Question 6 - Réponse correcte: b (HTTP)
    if (document.getElementById('q6a').checked === false &&
        document.getElementById('q6b').checked === true &&
        document.getElementById('q6c').checked === false) {
        score++;
        addAnswerItem(6, true, 'HTTP (HyperText Transfer Protocol) est le protocole utilisé pour les pages web');
    } else {
        addAnswerItem(6, false, 'HTTP (HyperText Transfer Protocol) est le protocole utilisé pour les pages web');
    }

    // Question 7 - Réponse correcte: c (PHP)
    if (document.getElementById('q7a').checked === false &&
        document.getElementById('q7b').checked === false &&
        document.getElementById('q7c').checked === true) {
        score++;
        addAnswerItem(7, true, 'PHP est un langage de programmation côté serveur');
    } else {
        addAnswerItem(7, false, 'PHP est un langage de programmation côté serveur');
    }

    // Question 8 - Réponse correcte: a (Un framework CSS)
    if (document.getElementById('q8a').checked === true &&
        document.getElementById('q8b').checked === false &&
        document.getElementById('q8c').checked === false) {
        score++;
        addAnswerItem(8, true, 'Bootstrap est un framework CSS populaire');
    } else {
        addAnswerItem(8, false, 'Bootstrap est un framework CSS populaire');
    }

    // Question 9 - Réponse correcte: a (getElementById())
    if (document.getElementById('q9a').checked === true &&
        document.getElementById('q9b').checked === false &&
        document.getElementById('q9c').checked === false) {
        score++;
        addAnswerItem(9, true, 'getElementById() sélectionne un élément par son ID');
    } else {
        addAnswerItem(9, false, 'getElementById() sélectionne un élément par son ID');
    }

    // Question 10 - Réponse correcte: b (Un environnement d'exécution JavaScript)
    if (document.getElementById('q10a').checked === false &&
        document.getElementById('q10b').checked === true &&
        document.getElementById('q10c').checked === false) {
        score++;
        addAnswerItem(10, true, 'Node.js est un environnement d\'exécution JavaScript');
    } else {
        addAnswerItem(10, false, 'Node.js est un environnement d\'exécution JavaScript');
    }

    // Question 11 - Réponse correcte: b (MongoDB)
    if (document.getElementById('q11a').checked === false &&
        document.getElementById('q11b').checked === true &&
        document.getElementById('q11c').checked === false) {
        score++;
        addAnswerItem(11, true, 'MongoDB est une base de données NoSQL');
    } else {
        addAnswerItem(11, false, 'MongoDB est une base de données NoSQL');
    }

    // Question 12 - Réponse correcte: a (Model View Controller)
    if (document.getElementById('q12a').checked === true &&
        document.getElementById('q12b').checked === false &&
        document.getElementById('q12c').checked === false) {
        score++;
        addAnswerItem(12, true, 'MVC signifie Model View Controller');
    } else {
        addAnswerItem(12, false, 'MVC signifie Model View Controller');
    }

    // Afficher le score
    const percentage = (score / total * 100).toFixed(0);
    const scoreElement = document.getElementById('score');
    if (scoreElement) {
        scoreElement.innerHTML = `Votre score : ${score}/${total} (${percentage}%)`;
    }
    
    // Afficher les résultats avec animation
    const resultElement = document.getElementById('result');
    if (resultElement) {
        resultElement.classList.add('show');
        resultElement.scrollIntoView({ behavior: 'smooth' });
    }
}

// Fonction pour ajouter une réponse à la liste
function addAnswerItem(questionNum, isCorrect, explanation) {
    const answersList = document.getElementById('answers-list');
    if (!answersList) return;

    const li = document.createElement('li');
    li.className = `answer-item ${isCorrect ? 'correct' : 'incorrect'}`;
    li.innerHTML = `<strong>Question ${questionNum}:</strong> ${explanation}`;
    answersList.appendChild(li);
}

// ==================== FONCTIONS POUR LE FORMULAIRE DE CONTACT ====================

// Fonction pour envoyer un message depuis le formulaire de contact
function sendMessage() {
            // Récupérer les valeurs
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value.trim();

            // Validation
            if (!name || !email || !subject || !message) {
                alert('Veuillez remplir tous les champs obligatoires (*)');
                return;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                alert('Veuillez entrer une adresse email valide');
                return;
            }

            // Construction du corps de l'email
            const emailBody = 
                `Nom: ${name}%0D%0A` +
                `Email: ${email}%0D%0A` +
                `${phone ? 'Téléphone: ' + phone + '%0D%0A' : ''}` +
                `%0D%0AMessage:%0D%0A${message}`;

            // Construction du lien mailto
            const mailtoLink = `mailto:marzouk.mohamed.marzouk@gmail.com?subject=${encodeURIComponent('Portfolio - ' + subject + ' - ' + name)}&body=${emailBody}`;

            // Ouvrir le client email
            window.location.href = mailtoLink;

            // Message de confirmation
            document.getElementById('successMessage').style.display = 'block';
            setTimeout(() => {
                document.getElementById('successMessage').style.display = 'none';
            }, 5000);
        }
// ==================== FONCTION POUR LA VALIDATION DES FORMULAIRES ====================

// Fonction générique pour valider les champs de formulaire
function validateField(field, validationFn, errorMessage) {
    if (!field) return true;
    
    const value = field.value.trim();
    if (!validationFn(value)) {
        alert(errorMessage);
        field.focus();
        return false;
    }
    return true;
}

// ==================== ANIMATIONS AU CHARGEMENT DE LA PAGE ====================

// Fonction pour animer les éléments au scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.skill-card, .experience-card, .project-card, .passion-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// ==================== FONCTION POUR LE MENU RESPONSIVE ====================

// Fonction pour le menu mobile (hamburger menu)
function initMobileMenu() {
    const nav = document.querySelector('nav ul');
    
    // Créer le bouton hamburger si nécessaire
    if (window.innerWidth <= 768 && nav) {
        // Logique pour le menu mobile peut être ajoutée ici
    }
}

// ==================== FONCTION POUR SMOOTH SCROLL ====================

// Fonction pour un défilement fluide vers les ancres
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// ==================== INITIALISATION AU CHARGEMENT ====================

// Exécuter les fonctions au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    // Initialiser les animations
    animateOnScroll();
    
    // Initialiser le menu mobile
    initMobileMenu();
    
    // Initialiser le smooth scroll
    initSmoothScroll();
    
    // Ajouter un effet de typing pour le titre (optionnel)
    const heroTitle = document.querySelector('.hero-content h1');
    if (heroTitle) {
        heroTitle.style.opacity = '0';
        setTimeout(() => {
            heroTitle.style.transition = 'opacity 1s ease';
            heroTitle.style.opacity = '1';
        }, 100);
    }
});

// ==================== FONCTION UTILITAIRE ====================

// Fonction pour animer les barres de progression des langues
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.style.width;
                bar.style.width = '0';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            }
        });
    }, {
        threshold: 0.5
    });

    progressBars.forEach(bar => {
        observer.observe(bar);
    });
}

// Appeler l'animation des barres de progression après le chargement
window.addEventListener('load', animateProgressBars);
