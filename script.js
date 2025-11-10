// Wow emoji effect function
function createWowEffect() {
    const emojis = ['🤩', '😲', '🤯', '🎉', '✨', '🚀'];
    const emojiCount = 40;
    
    for (let i = 0; i < emojiCount; i++) {
        const emoji = document.createElement('div');
        emoji.className = 'emoji-fall';
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.left = Math.random() * 100 + '%';
        emoji.style.animationDelay = Math.random() * 0.5 + 's';
        emoji.style.animationDuration = (Math.random() * 2 + 2) + 's';
        document.body.appendChild(emoji);
        
        setTimeout(() => emoji.remove(), 4000);
    }
}

// Sad effect function (vomit emojis)
function createSadEffect() {
    const emojis = ['🤮', '🤢', '😵', '😱', '💩'];
    const emojiCount = 40;
    
    for (let i = 0; i < emojiCount; i++) {
        const emoji = document.createElement('div');
        emoji.className = 'emoji-fall';
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.left = Math.random() * 100 + '%';
        emoji.style.animationDelay = Math.random() * 0.5 + 's';
        emoji.style.animationDuration = (Math.random() * 2 + 2) + 's';
        document.body.appendChild(emoji);
        
        setTimeout(() => emoji.remove(), 4000);
    }
    
    // Also shake the wrapper
    const toggleWrapper = document.querySelector('.toggle-wrapper');
    toggleWrapper.classList.add('shake');
    setTimeout(() => toggleWrapper.classList.remove('shake'), 500);
}

// Toggle Sans/Avec
document.addEventListener('DOMContentLoaded', () => {
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    const comparisons = document.querySelectorAll('.comparison');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            toggleButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            // Hide all comparisons
            comparisons.forEach(comp => comp.classList.remove('active'));
            
            // Show the selected comparison
            const view = button.getAttribute('data-view');
            const selectedComparison = document.querySelector(`.comparison.${view}`);
            if (selectedComparison) {
                selectedComparison.classList.add('active');
            }
            
            // Add fun effects
            if (view === 'avec') {
                createWowEffect();
            } else {
                createSadEffect();
            }
        });
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80; // Header height
                const targetPosition = target.offsetTop - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Intersection Observer for scroll animations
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
    
    // Elements to animate on scroll
    const animatedElements = [
        '.benefit-card',
        '.check-item',
        '.workflow-detail > div',
        '.visual-card'
    ];
    
    animatedElements.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(element);
        });
    });
    
    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)';
        }
        
        lastScroll = currentScroll;
    });
    
    // Add hover effect to cards
    document.querySelectorAll('.benefit-card, .check-item').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Animate metrics on scroll
    const animateValue = (element, start, end, duration) => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            
            const current = Math.floor(progress * (end - start) + start);
            if (element.textContent.includes('%')) {
                element.textContent = (current > 0 ? '+' : '') + current + '%';
            } else if (element.textContent.includes('h')) {
                element.textContent = current + 'h';
            } else {
                element.textContent = (current > 0 ? '-' : '') + current + '%';
            }
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    };
    
    // Observe metrics for animation
    const metricsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                entry.target.classList.add('animated');
                const value = entry.target.textContent;
                
                if (value === '+127%') {
                    animateValue(entry.target, 0, 127, 1500);
                } else if (value === '-34%') {
                    animateValue(entry.target, 0, -34, 1500);
                } else if (value === '8.2/10') {
                    // Animate quality score
                    let startTimestamp = null;
                    const step = (timestamp) => {
                        if (!startTimestamp) startTimestamp = timestamp;
                        const progress = Math.min((timestamp - startTimestamp) / 1500, 1);
                        const current = (progress * 8.2).toFixed(1);
                        entry.target.textContent = current + '/10';
                        if (progress < 1) {
                            window.requestAnimationFrame(step);
                        }
                    };
                    window.requestAnimationFrame(step);
                }
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.metric-value').forEach(metric => {
        metricsObserver.observe(metric);
    });
    
    // Dynamic year for copyright (if needed)
    const year = new Date().getFullYear();
    const yearElements = document.querySelectorAll('.current-year');
    yearElements.forEach(element => {
        element.textContent = year;
    });
    
    // Performance optimization: Debounce scroll events
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(() => {
            // Any scroll-based logic here
        }, 100);
    });
    
    // Mobile menu toggle (if needed in future)
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            document.querySelector('.header-nav').classList.toggle('active');
        });
    }
});

// Log page load for analytics (can be replaced with real analytics)
window.addEventListener('load', () => {
    console.log('Landing page loaded successfully');
    
    // Track CTA clicks
    document.querySelectorAll('.btn-primary').forEach(button => {
        button.addEventListener('click', () => {
            console.log('CTA clicked:', button.textContent);
            // Here you could add real analytics tracking
        });
    });
    
    // Track portfolio link clicks
    document.querySelectorAll('a[href*="arnaudlavesque"]').forEach(link => {
        link.addEventListener('click', () => {
            console.log('Portfolio link clicked');
            // Here you could add real analytics tracking
        });
    });
});

// Quiz SEO pour PrimeIT
const quizData = [
    {
        question: "Votre Quality Score AdWords est à 3/10. Quelle est la priorité ?",
        answers: [
            { text: "Augmenter le budget pour compenser", correct: false },
            { text: "Améliorer la pertinence landing page/mots-clés et optimiser le CTR des annonces", correct: true },
            { text: "Passer uniquement au SEO organique", correct: false }
        ],
        feedback: "Quality Score = pertinence. Landing page alignée avec les mots-clés + annonces qui génèrent du CTR = CPC réduit et meilleur positionnement."
    },
    {
        question: "Trafic organique en baisse depuis 2 mois. Premier réflexe ?",
        answers: [
            { text: "Attendre que ça remonte tout seul", correct: false },
            { text: "Vérifier Search Console : pénalités, erreurs crawl, baisse positions mots-clés prioritaires", correct: true },
            { text: "Refaire tout le site immédiatement", correct: false }
        ],
        feedback: "Data first. Search Console montre exactement ce qui se passe : algorithme, technique, positions. Diagnostic avant action."
    },
    {
        question: "Vous gérez le SEO multi-pays (FR, CH, BE). Comment structurer ?",
        answers: [
            { text: "Un seul site .com avec traductions", correct: false },
            { text: "Sous-domaines par pays avec hreflang et contenu localisé", correct: true },
            { text: "Dupliquer le contenu sur chaque domaine", correct: false }
        ],
        feedback: "Hreflang évite la cannibalisation. Contenu localisé (pas juste traduit) performe mieux. Structure claire pour Google et users."
    },
    {
        question: "Budget AdWords limité. Comment maximiser le ROI ?",
        answers: [
            { text: "Cibler large pour toucher tout le monde", correct: false },
            { text: "Mots-clés longue traîne + negative keywords + suivi conversions strict", correct: true },
            { text: "Miser tout sur les mots-clés génériques à fort volume", correct: false }
        ],
        feedback: "Longue traîne = moins de concurrence, meilleur intent, CPC bas. Negative keywords économise le budget. Conversions = seul KPI qui compte."
    },
    {
        question: "Comment suivre le vrai ROI d'une campagne SEO ?",
        answers: [
            { text: "Nombre de backlinks créés", correct: false },
            { text: "Trafic organique → conversions → revenus attribués au canal SEO dans Analytics", correct: true },
            { text: "Positions moyennes des mots-clés", correct: false }
        ],
        feedback: "Backlinks et positions sont des moyens. Le ROI se mesure en €: trafic qualifié qui convertit et génère du revenu mesurable dans Analytics."
    }
];

let currentQuestion = 0;
let score = 0;

const initQuiz = () => {
    const startBtn = document.getElementById('start-quiz');
    const restartBtn = document.getElementById('restart-quiz');
    const nextBtn = document.getElementById('next-btn');
    
    if (!startBtn) return;
    
    startBtn.addEventListener('click', startQuiz);
    restartBtn.addEventListener('click', resetQuiz);
    nextBtn.addEventListener('click', nextQuestion);
};

const startQuiz = () => {
    document.getElementById('quiz-intro').style.display = 'none';
    document.getElementById('quiz-container').style.display = 'block';
    currentQuestion = 0;
    score = 0;
    showQuestion();
};

const showQuestion = () => {
    const questionCard = document.getElementById('question-card');
    const feedbackCard = document.getElementById('feedback-card');
    const questionText = document.getElementById('question-text');
    const answersGrid = document.getElementById('answers-grid');
    const currentQuestionSpan = document.getElementById('current-question');
    const progressFill = document.getElementById('progress-fill');
    
    questionCard.style.display = 'block';
    feedbackCard.style.display = 'none';
    
    const data = quizData[currentQuestion];
    questionText.textContent = data.question;
    currentQuestionSpan.textContent = currentQuestion + 1;
    
    // Update progress bar
    const progress = ((currentQuestion + 1) / quizData.length) * 100;
    progressFill.style.width = progress + '%';
    
    // Clear and populate answers
    answersGrid.innerHTML = '';
    data.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer.text;
        btn.addEventListener('click', () => selectAnswer(index));
        answersGrid.appendChild(btn);
    });
};

const selectAnswer = (selectedIndex) => {
    const data = quizData[currentQuestion];
    const answersGrid = document.getElementById('answers-grid');
    const buttons = answersGrid.querySelectorAll('.answer-btn');
    const isCorrect = data.answers[selectedIndex].correct;
    
    // Disable all buttons
    buttons.forEach((btn, index) => {
        btn.disabled = true;
        if (data.answers[index].correct) {
            btn.classList.add('correct');
        } else if (index === selectedIndex && !isCorrect) {
            btn.classList.add('incorrect');
        }
    });
    
    // Update score
    if (isCorrect) {
        score++;
        document.getElementById('score').textContent = score;
    }
    
    // Show feedback
    setTimeout(() => {
        showFeedback(isCorrect);
    }, 800);
};

const showFeedback = (isCorrect) => {
    const questionCard = document.getElementById('question-card');
    const feedbackCard = document.getElementById('feedback-card');
    const feedbackIcon = document.getElementById('feedback-icon');
    const feedbackText = document.getElementById('feedback-text');
    const nextBtn = document.getElementById('next-btn');
    
    questionCard.style.display = 'none';
    feedbackCard.style.display = 'block';
    
    feedbackIcon.textContent = isCorrect ? '✅' : '❌';
    feedbackText.textContent = quizData[currentQuestion].feedback;
    
    // Change button text for last question
    if (currentQuestion === quizData.length - 1) {
        nextBtn.textContent = 'Voir mes résultats';
    }
};

const nextQuestion = () => {
    currentQuestion++;
    
    if (currentQuestion < quizData.length) {
        showQuestion();
    } else {
        showResults();
    }
};

const showResults = () => {
    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('quiz-results').style.display = 'block';
    
    const resultsTitle = document.getElementById('results-title');
    const resultsMessage = document.getElementById('results-message');
    const finalScore = document.getElementById('final-score');
    const resultsIcon = document.querySelector('.results-icon');
    
    finalScore.textContent = score;
    
    // Personalized message based on score
    if (score <= 2) {
        resultsTitle.textContent = "Bases SEO à consolider.";
        resultsMessage.textContent = "Je maîtrise ces sujets et livre des résultats concrets : trafic qualifié, conversions, ROI mesurable.";
        resultsIcon.textContent = '🤔';
    } else if (score <= 4) {
        resultsTitle.textContent = "Solide. Je vais plus loin.";
        resultsMessage.textContent = "Au-delà de la théorie : stratégies SEO/AdWords qui délivrent vraiment. Résultats mesurables, pas de bullshit.";
        resultsIcon.textContent = '💪';
    } else {
        resultsTitle.textContent = "Même approche : ROI-driven.";
        resultsMessage.textContent = "Data, stratégie, exécution. C'est exactement ce que j'apporte chez PrimeIT.";
        resultsIcon.textContent = '🎯';
    }
    
    // Scroll to results
    document.getElementById('quiz-results').scrollIntoView({ behavior: 'smooth', block: 'center' });
};

const resetQuiz = () => {
    document.getElementById('quiz-results').style.display = 'none';
    document.getElementById('quiz-intro').style.display = 'block';
    document.getElementById('next-btn').textContent = 'Question suivante';
    currentQuestion = 0;
    score = 0;
    document.getElementById('score').textContent = '0';
};

// Preload images to improve performance
const preloadImages = () => {
    const images = [
        'photo.svg'
        // Add more image URLs as needed
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
};

// Call functions on page load
document.addEventListener('DOMContentLoaded', () => {
    preloadImages();
    initQuiz();
});
