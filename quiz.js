// ============================================
// PASSWORD SECURITY AWARENESS QUIZ - FYP 2
// Random 10 Questions + Awareness Statistics
// ============================================

// ============================================
// QUESTION POOL (22 Questions)
// ============================================
const questionPool = [
    // EASY LEVEL (1-7)
    {
        question: "What is the MINIMUM recommended password length for good security?",
        options: ["6 characters", "8 characters", "12 characters", "16 characters"],
        correct: 2,
        explanation: "Security experts recommend at least <strong>12 characters</strong>.",
        level: "Easy"
    },
    {
        question: "Which of these is the WEAKEST password?",
        options: ["Tr0ub4dor&3", "CoffeeLover2024!", "123456", "BlueSky@99"],
        correct: 2,
        explanation: "<strong>123456</strong> is one of the most common passwords.",
        level: "Easy"
    },
    {
        question: "What is a 'passphrase'?",
        options: [
            "A single dictionary word",
            "A sequence of random words (e.g., 'Correct-Horse-Battery-Staple')",
            "A password with only numbers",
            "A password stored in a manager"
        ],
        correct: 1,
        explanation: "Passphrases use multiple random words, making them secure and memorable.",
        level: "Easy"
    },
    {
        question: "Should you use the same password for multiple accounts?",
        options: [
            "Yes, it's easier to remember",
            "Only for unimportant accounts",
            "Never - use unique passwords for each account",
            "Only if the password is strong"
        ],
        correct: 2,
        explanation: "If one account gets hacked, all accounts with the same password become vulnerable.",
        level: "Easy"
    },
    {
        question: "What does 2FA (Two-Factor Authentication) add?",
        options: [
            "A longer password",
            "A second verification step (e.g., code from phone)",
            "Automatic password changing",
            "Password encryption"
        ],
        correct: 1,
        explanation: "2FA requires something you know (password) AND something you have (phone).",
        level: "Easy"
    },
    {
        question: "What is brute-force attack?",
        options: [
            "Trying every possible password combination",
            "Tricking someone into revealing their password",
            "Stealing passwords from a database",
            "Using a keylogger"
        ],
        correct: 0,
        explanation: "Brute-force attacks try every possible combination.",
        level: "Easy"
    },
    {
        question: "What makes a password 'memorable' but strong?",
        options: [
            "Using your birthday",
            "A short random string",
            "A sentence or phrase with modifications",
            "Repeating the same character"
        ],
        correct: 2,
        explanation: "Memorable passphrases combine meaningful words with numbers and symbols.",
        level: "Easy"
    },
    // MEDIUM LEVEL (8-15)
    {
        question: "How long would it take to crack 'P@ssw0rd2024!'?",
        options: ["Seconds", "Minutes", "Months", "Centuries"],
        correct: 2,
        explanation: "A 12+ character password with mixed types takes months to years to crack.",
        level: "Medium"
    },
    {
        question: "What is a password manager?",
        options: [
            "A tool that remembers all your passwords securely",
            "A person who manages company passwords",
            "A built-in Windows feature",
            "A type of hacker software"
        ],
        correct: 0,
        explanation: "Password managers securely store and generate strong passwords.",
        level: "Medium"
    },
    {
        question: "Which character substitution is MOST predictable?",
        options: ["@ for a", "3 for e", "$ for s", "0 for o"],
        correct: 2,
        explanation: "'s' to '$' is extremely common. Hackers easily crack these substitutions.",
        level: "Medium"
    },
    {
        question: "What is credential stuffing?",
        options: [
            "Creating new passwords",
            "Using breached username/password pairs to hack other accounts",
            "Encrypting passwords",
            "Password recovery process"
        ],
        correct: 1,
        explanation: "Attackers use passwords leaked from one site to try logging into other sites.",
        level: "Medium"
    },
    {
        question: "What is a dictionary attack?",
        options: [
            "Attacking a physical dictionary",
            "Using a list of common words and passwords",
            "A type of DoS attack",
            "Attacking dictionary websites"
        ],
        correct: 1,
        explanation: "Dictionary attacks use lists of common words and passwords.",
        level: "Medium"
    },
    {
        question: "Which is MORE secure: 'Tr0ub4dor&3' or 'correcthorsebatterystaple'?",
        options: [
            "Tr0ub4dor&3 - has symbols",
            "correcthorsebatterystaple - much longer",
            "They're equally secure",
            "Neither is secure"
        ],
        correct: 1,
        explanation: "Length trumps complexity! Longer passwords have higher entropy.",
        level: "Medium"
    },
    {
        question: "What is phishing?",
        options: [
            "A type of fishing sport",
            "Tricking users into revealing passwords via fake emails/websites",
            "A password encryption method",
            "A brute-force technique"
        ],
        correct: 1,
        explanation: "Phishing attacks trick you into entering your password on fake websites.",
        level: "Medium"
    },
    // HARD LEVEL (16-22)
    {
        question: "What is entropy in password security?",
        options: [
            "A measure of password randomness",
            "The length of a password",
            "A type of encryption",
            "Number of special characters"
        ],
        correct: 0,
        explanation: "Entropy measures how unpredictable a password is. Higher entropy = harder to crack.",
        level: "Hard"
    },
    {
        question: "What is a rainbow table attack?",
        options: [
            "A colorful password chart",
            "Precomputed hash table to reverse password hashes",
            "A type of phishing attack",
            "Brute force with patterns"
        ],
        correct: 1,
        explanation: "Rainbow tables are precomputed hash databases for cracking passwords faster.",
        level: "Hard"
    },
    {
        question: "How does salting protect passwords?",
        options: [
            "Adds random data to each password before hashing",
            "Makes passwords longer",
            "Encrypts the password twice",
            "Changes password monthly"
        ],
        correct: 0,
        explanation: "Salting adds unique random data to each password, making rainbow tables ineffective.",
        level: "Hard"
    },
    {
        question: "What's the primary weakness of many password strength meters?",
        options: [
            "They're too slow",
            "They leak privacy or give poor feedback",
            "They don't work offline",
            "They require payment"
        ],
        correct: 1,
        explanation: "Many password meters send passwords to servers. This tool processes everything locally!",
        level: "Hard"
    },
    {
        question: "What is a 'honeyword'?",
        options: [
            "A sweet password",
            "A fake password that triggers an alert if used",
            "A password with honey in it",
            "An encrypted password"
        ],
        correct: 1,
        explanation: "Honeywords are fake passwords. If someone tries to log in with one, a breach is detected!",
        level: "Hard"
    },
    {
        question: "What is the main advantage of biometrics over passwords?",
        options: [
            "Cannot be changed if compromised",
            "Easy to share with friends",
            "Harder to steal or guess",
            "Works everywhere"
        ],
        correct: 2,
        explanation: "Biometrics are harder to steal, but use them WITH passwords, not instead of.",
        level: "Hard"
    },
    {
        question: "How many bits of entropy does an 8-character random password have?",
        options: ["~20 bits", "~40 bits", "~52 bits", "~60 bits"],
        correct: 2,
        explanation: "An 8-char random password with 95 possible chars has about 52 bits of entropy.",
        level: "Hard"
    }
];

// ============================================
// QUIZ STATE
// ============================================
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let score = 0;
let totalQuestions = 10;

// DOM Elements
const quizContent = document.getElementById('quizContent');
const progressBar = document.getElementById('progressBar');
const feedback = document.getElementById('quizFeedback');
const feedbackText = document.getElementById('feedbackText');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const quizResult = document.getElementById('quizResult');
const finalScore = document.getElementById('finalScore');
const scoreMessage = document.getElementById('scoreMessage');
const resultBreakdown = document.getElementById('resultBreakdown');
const proceedBtn = document.getElementById('proceedBtn');
const awarenessStats = document.getElementById('awarenessStats');

// ============================================
// RANDOMLY SELECT 10 QUESTIONS
// ============================================
function selectRandomQuestions() {
    // Shuffle the pool
    const shuffled = [...questionPool];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    // Take first 10
    return shuffled.slice(0, 10);
}

// ============================================
// SAVE QUIZ RESULT FOR STATISTICS
// ============================================
function saveQuizResult(score, total, percentage) {
    // Get existing results or create new array
    let results = localStorage.getItem('quizAwarenessResults');
    if (results) {
        results = JSON.parse(results);
    } else {
        results = [];
    }
    
    // Add new result
    results.push({
        score: score,
        total: total,
        percentage: percentage,
        timestamp: new Date().toISOString(),
        sessionId: Math.random().toString(36).substr(2, 8)
    });
    
    // Keep only last 50 results (to manage storage)
    if (results.length > 50) {
        results = results.slice(-50);
    }
    
    localStorage.setItem('quizAwarenessResults', JSON.stringify(results));
}

// ============================================
// DISPLAY AWARENESS STATISTICS CHART
// ============================================
function displayAwarenessStats() {
    const results = localStorage.getItem('quizAwarenessResults');
    if (!results) {
        return;
    }
    
    const allResults = JSON.parse(results);
    if (allResults.length === 0) return;
    
    // Count how many people got each score
    const scoreDistribution = {};
    for (let i = 0; i <= 10; i++) {
        scoreDistribution[i] = 0;
    }
    
    allResults.forEach(result => {
        const scoreKey = result.score;
        if (scoreDistribution[scoreKey] !== undefined) {
            scoreDistribution[scoreKey]++;
        }
    });
    
    // Create HTML for stats
    let statsHtml = `
        <div class="awareness-stats-container">
            <h4><i class="fas fa-chart-bar"></i> Community Awareness Statistics</h4>
            <p class="stats-note">Based on ${allResults.length} quiz attempts</p>
            <div class="stats-bars">
    `;
    
    for (let i = 0; i <= 10; i++) {
        const count = scoreDistribution[i];
        if (count > 0) {
            const maxCount = Math.max(...Object.values(scoreDistribution));
            const barWidth = (count / maxCount) * 100;
            statsHtml += `
                <div class="stat-bar-item">
                    <span class="stat-score">${i}/10</span>
                    <div class="stat-bar-bg">
                        <div class="stat-bar-fill" style="width: ${barWidth}%"></div>
                    </div>
                    <span class="stat-count">${count} person${count !== 1 ? 's' : ''}</span>
                </div>
            `;
        }
    }
    
    statsHtml += `
            </div>
            <div class="stats-summary">
                <p><strong>Average Score:</strong> ${calculateAverageScore(allResults)}/10</p>
                <p><strong>Total Participants:</strong> ${allResults.length}</p>
            </div>
        </div>
    `;
    
    // Add to page
    if (awarenessStats) {
        awarenessStats.innerHTML = statsHtml;
        awarenessStats.style.display = 'block';
    }
}

function calculateAverageScore(results) {
    const total = results.reduce((sum, r) => sum + r.score, 0);
    return (total / results.length).toFixed(1);
}

// ============================================
// INITIALIZE QUIZ
// ============================================
function initQuiz() {
    // Select random 10 questions
    currentQuestions = selectRandomQuestions();
    currentQuestionIndex = 0;
    userAnswers = new Array(totalQuestions).fill(null);
    score = 0;
    
    updateProgress();
    showQuestion(currentQuestionIndex);
    updateNavigation();
    displayAwarenessStats();
}

function showQuestion(index) {
    const question = currentQuestions[index];
    
    let html = `
        <div class="quiz-question">
            <strong>Question ${index + 1}/${totalQuestions}:</strong> 
            <span class="question-level ${question.level.toLowerCase()}">[${question.level}]</span>
            <div class="question-text">${question.question}</div>
        </div>
        <div class="quiz-options">
    `;
    
    question.options.forEach((option, i) => {
        const isSelected = userAnswers[index] === i;
        const isCorrect = i === question.correct;
        let optionClass = 'quiz-option';
        
        if (isSelected) {
            optionClass += ' selected';
            if (userAnswers[index] !== null) {
                optionClass += isCorrect ? ' correct' : ' wrong';
            }
        }
        
        const letters = ['A', 'B', 'C', 'D'];
        html += `
            <div class="${optionClass}" data-index="${i}" onclick="selectAnswer(${i})">
                <div class="option-letter">${letters[i]}</div>
                <div class="option-text">${escapeHtml(option)}</div>
            </div>
        `;
    });
    
    html += '</div>';
    quizContent.innerHTML = html;
    
    if (userAnswers[index] !== null) {
        showFeedback(index);
    } else {
        feedback.classList.remove('show');
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function selectAnswer(optionIndex) {
    userAnswers[currentQuestionIndex] = optionIndex;
    showQuestion(currentQuestionIndex);
    showFeedback(currentQuestionIndex);
    updateNavigation();
}

function showFeedback(index) {
    const question = currentQuestions[index];
    const userAnswer = userAnswers[index];
    const isCorrect = userAnswer === question.correct;
    
    let feedbackHtml = `
        <div class="feedback-header">
            ${isCorrect ? '✅ Correct!' : '❌ Incorrect!'}
        </div>
        <div class="feedback-explanation">
            ${question.explanation}
        </div>
    `;
    
    if (!isCorrect && userAnswer !== null) {
        const letters = ['A', 'B', 'C', 'D'];
        feedbackHtml += `
            <div class="feedback-correct-answer">
                <strong>Correct answer:</strong> ${letters[question.correct]}. ${question.options[question.correct]}
            </div>
        `;
    }
    
    feedbackText.innerHTML = feedbackHtml;
    feedback.classList.add('show');
    
    if (index === totalQuestions - 1) {
        nextBtn.innerHTML = 'Finish Quiz <i class="fas fa-flag-checkered"></i>';
        nextBtn.classList.add('finish');
    } else {
        nextBtn.innerHTML = 'Next <i class="fas fa-arrow-right"></i>';
        nextBtn.classList.remove('finish');
    }
}

function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;
    progressBar.style.width = `${progress}%`;
}

function updateNavigation() {
    prevBtn.disabled = currentQuestionIndex === 0;
    nextBtn.disabled = userAnswers[currentQuestionIndex] === null;
}

nextBtn.addEventListener('click', function() {
    if (currentQuestionIndex < totalQuestions - 1) {
        currentQuestionIndex++;
        updateProgress();
        showQuestion(currentQuestionIndex);
        updateNavigation();
    } else {
        finishQuiz();
    }
});

prevBtn.addEventListener('click', function() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        updateProgress();
        showQuestion(currentQuestionIndex);
        updateNavigation();
    }
});

function finishQuiz() {
    // Calculate score
    score = 0;
    let breakdownHtml = '<h4>📊 Your Detailed Results:</h4><div class="breakdown-list">';
    
    currentQuestions.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        const isCorrect = (userAnswer === question.correct);
        
        if (isCorrect) score++;
        
        const letters = ['A', 'B', 'C', 'D'];
        breakdownHtml += `
            <div class="breakdown-item ${isCorrect ? 'correct' : 'wrong'}">
                <div class="breakdown-header">
                    <span class="breakdown-qnum">Q${index + 1}</span>
                    <span class="breakdown-level ${question.level.toLowerCase()}">${question.level}</span>
                    <span class="breakdown-status">${isCorrect ? '✅' : '❌'}</span>
                </div>
                <div class="breakdown-question">${escapeHtml(question.question)}</div>
                <div class="breakdown-answer">
                    Your answer: ${userAnswer !== null ? letters[userAnswer] + '. ' + escapeHtml(question.options[userAnswer]) : 'Not answered'}
                </div>
                ${!isCorrect ? `<div class="breakdown-correct">Correct: ${letters[question.correct]}. ${escapeHtml(question.options[question.correct])}</div>` : ''}
            </div>
        `;
    });
    
    breakdownHtml += '</div>';
    
    const percentage = (score / totalQuestions) * 100;
    
    // Save result for statistics
    saveQuizResult(score, totalQuestions, percentage);
    
    // Hide quiz, show results
    document.getElementById('quizContent').style.display = 'none';
    document.querySelector('.quiz-navigation').style.display = 'none';
    feedback.style.display = 'none';
    
    quizResult.classList.add('show');
    finalScore.innerHTML = `${score}/${totalQuestions} <span style="font-size: 1rem;">(${percentage}%)</span>`;
    resultBreakdown.innerHTML = breakdownHtml;
    
    // Set score message
    let message = '';
    let emoji = '';
    if (percentage >= 90) {
        emoji = '🏆';
        message = 'Excellent! You\'re a password security expert!';
    } else if (percentage >= 75) {
        emoji = '🎓';
        message = 'Great job! You have strong password security knowledge!';
    } else if (percentage >= 60) {
        emoji = '👍';
        message = 'Good effort! Review the explanations to improve.';
    } else if (percentage >= 40) {
        emoji = '📚';
        message = 'Chill Out! This tool will help you learn more.';
    } else {
        emoji = '🌱';
        message = 'THIS IS WHYYY Password security is important for everyone.';
    }
    
    scoreMessage.innerHTML = `${emoji} ${message}`;
    
    // Update awareness stats after saving
    displayAwarenessStats();
    
    // Store in localStorage
    localStorage.setItem('quizScore', score);
    localStorage.setItem('quizTotal', totalQuestions);
    localStorage.setItem('quizCompleted', 'true');
    localStorage.setItem('quizPercentage', percentage);
}

proceedBtn.addEventListener('click', function() {
    window.location.href = 'index.html';
});

document.addEventListener('DOMContentLoaded', initQuiz);