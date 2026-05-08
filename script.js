// ============================================
// PASSWORD STRENGTH ANALYSIS ALGORITHM - FYP 2
// Includes: Entropy, Dictionary Check, Pattern Detection
// ============================================

// ============================================
// COMMON PASSWORD BLACKLIST (Top 100+)
// ============================================
const commonPasswords = [
    'password', '123456', '12345678', '1234', 'qwerty', '12345', 'dragon',
    'baseball', 'football', 'letmein', 'monkey', 'abc123', 'iloveyou',
    'admin', 'welcome', 'master', 'sunshine', 'passw0rd', 'shadow',
    'superman', 'michael', 'jordan', 'password123', 'trustno1', '123456789',
    '1234567890', 'qwerty123', '1q2w3e4r', 'zaq12wsx', 'qwertyuiop',
    'asdfghjkl', 'zxcvbnm', '111111', '222222', '333333', '444444', '555555',
    '666666', '777777', '888888', '999999', '000000', 'password1',
    'passw0rd', 'p@ssw0rd', 'p@ssword', 'admin123', 'root', 'toor',
    'qwerty123', '1qaz2wsx', '1qaz@WSX', 'q1w2e3r4', 'a1b2c3', 'abcde',
    'qwertyuiop', 'iloveyou', 'princess', 'rockyou', 'nicole', 'daniel',
    'babygirl', 'babyboy', 'sunshine', 'computer', 'internet', 'whatever'
];

// Check if password is in common password list
function isCommonPassword(password) {
    const lowerPass = password.toLowerCase();
    return commonPasswords.includes(lowerPass);
}

// Detect sequential patterns (1234, abcd, qwerty)
function detectSequentialPatterns(password) {
    const lower = password.toLowerCase();
    const sequences = [
        '1234567890', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm',
        'abcdefghijklmnopqrstuvwxyz', '0123456789'
    ];
    
    for (let seq of sequences) {
        for (let len = 3; len <= Math.min(6, password.length); len++) {
            for (let i = 0; i <= seq.length - len; i++) {
                const pattern = seq.substr(i, len);
                if (lower.includes(pattern)) {
                    return { found: true, pattern: pattern };
                }
                const reverse = pattern.split('').reverse().join('');
                if (lower.includes(reverse)) {
                    return { found: true, pattern: reverse };
                }
            }
        }
    }
    return { found: false, pattern: null };
}

// Detect repeated characters (aaa, 111, !!!)
function detectRepeats(password) {
    const match = password.match(/(.)\1{2,}/);
    if (match) {
        return { found: true, pattern: match[0] };
    }
    return { found: false, pattern: null };
}

// Calculate entropy (bits) - Measure of password randomness
function calculateEntropy(password) {
    if (!password || password.length === 0) return 0;
    
    let charsetSize = 0;
    if (/[a-z]/.test(password)) charsetSize += 26;
    if (/[A-Z]/.test(password)) charsetSize += 26;
    if (/[0-9]/.test(password)) charsetSize += 10;
    if (/[^A-Za-z0-9]/.test(password)) charsetSize += 33;
    
    if (charsetSize === 0) return 0;
    
    const entropy = Math.log2(Math.pow(charsetSize, password.length));
    return Math.round(entropy * 10) / 10;
}

// Get entropy rating
function getEntropyRating(entropy) {
    if (entropy >= 80) return { level: 'Excellent', color: '#10b981', message: 'Very strong - nearly impossible to crack!' };
    if (entropy >= 60) return { level: 'Good', color: '#22c55e', message: 'Strong - would take years to crack' };
    if (entropy >= 40) return { level: 'Moderate', color: '#eab308', message: 'Moderate - could be cracked in months' };
    if (entropy >= 20) return { level: 'Weak', color: '#f97316', message: 'Weak - can be cracked in hours' };
    return { level: 'Very Weak', color: '#ef4444', message: 'Very weak - cracks instantly!' };
}

// ============================================
// MAIN ANALYSIS FUNCTION
// ============================================
function analyzePassword(password) {
    let score = 0;
    let feedback = [];
    let entropy = 0;
    
    if (!password || password.length === 0) {
        return { score: 0, feedback: ['🔐 Type a password to begin analysis'], entropy: 0 };
    }
    
    // 1. LENGTH CHECK (0-30 points)
    if (password.length >= 16) {
        score += 30;
        feedback.push("✅ Excellent length (16+ characters)");
    } else if (password.length >= 12) {
        score += 25;
        feedback.push("✅ Good length (12+ characters)");
    } else if (password.length >= 8) {
        score += 15;
        feedback.push("⚠️ Minimum length (8+ characters) - Try 12+ for better security");
    } else {
        feedback.push("❌ Too short - Use at least 12 characters");
    }
    
    // 2. CHARACTER VARIETY (0-35 points)
    const hasLower = /[a-z]/.test(password);
    const hasUpper = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSymbol = /[^A-Za-z0-9]/.test(password);
    
    let varietyCount = 0;
    if (hasLower) varietyCount++;
    if (hasUpper) varietyCount++;
    if (hasNumber) varietyCount++;
    if (hasSymbol) varietyCount++;
    
    const varietyScore = [0, 5, 15, 25, 35][varietyCount];
    score += varietyScore;
    
    if (varietyCount === 4) {
        feedback.push("✅ Excellent character variety (uppercase, lowercase, numbers, symbols)");
    } else if (varietyCount === 3) {
        let missing = [];
        if (!hasSymbol) missing.push("symbols (!@#$%)");
        if (!hasNumber) missing.push("numbers");
        if (!hasUpper) missing.push("uppercase letters");
        if (!hasLower) missing.push("lowercase letters");
        feedback.push(`⚠️ Good variety - Add ${missing.join(", ")}`);
    } else {
        feedback.push("❌ Too few character types - Use a mix of letters, numbers, and symbols");
    }
    
    // 3. COMMON PASSWORD CHECK (-30 points if found)
    if (isCommonPassword(password)) {
        score -= 30;
        feedback.push("❌ This is a COMMON password! Hackers try this first. Create something unique.");
    }
    
    // 4. SEQUENTIAL PATTERNS (-20 points)
    const sequential = detectSequentialPatterns(password);
    if (sequential.found) {
        score -= 20;
        feedback.push(`❌ Avoid sequential patterns like "${sequential.pattern}" (too easy to guess)`);
    }
    
    // 5. REPEATED CHARACTERS (-10 points)
    const repeats = detectRepeats(password);
    if (repeats.found) {
        score -= 10;
        feedback.push(`❌ Avoid repeated characters like "${repeats.pattern}"`);
    }
    
    // 6. ENTROPY CALCULATION
    entropy = calculateEntropy(password);
    const entropyRating = getEntropyRating(entropy);
    
    if (entropy >= 60) {
        score += 10;
        feedback.push(`✅ ${entropyRating.message} (${entropy} bits of entropy)`);
    } else if (entropy >= 40) {
        score += 5;
        feedback.push(`ℹ️ ${entropyRating.message} (${entropy} bits of entropy)`);
    } else if (entropy > 0) {
        feedback.push(`⚠️ ${entropyRating.message} (${entropy} bits of entropy)`);
    }
    
    // 7. BONUS FOR LONG PASSWORDS
    if (password.length > 20) {
        score += 5;
        feedback.push("🎉 Extra bonus for exceptional length!");
    }
    
    // Ensure score is between 0-100
    score = Math.max(0, Math.min(100, Math.round(score)));
    
    return { score, feedback, entropy };
}

// ============================================
// SMART PASSWORD GENERATOR
// ============================================

function generateMemorablePassword() {
    const adjectives = [
        'Happy', 'Bright', 'Quick', 'Brave', 'Clever', 'Gentle', 'Lucky', 'Magic',
        'Super', 'Wild', 'Calm', 'Swift', 'Smart', 'Funny', 'Noble', 'Royal',
        'Mighty', 'Silent', 'Golden', 'Silver'
    ];
    
    const nouns = [
        'Dragon', 'Tiger', 'Eagle', 'Lion', 'Phoenix', 'Unicorn', 'Wolf', 'Bear',
        'Ocean', 'River', 'Mountain', 'Forest', 'Star', 'Moon', 'Sun', 'Cloud',
        'Thunder', 'Lightning', 'Shadow', 'Flame'
    ];
    
    const symbols = ['!', '@', '#', '$', '%', '&', '*'];
    const numbers = ['2024', '2025', '88', '99', '123', '456', '789'];
    
    const patterns = [
        () => {
            const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
            const noun = nouns[Math.floor(Math.random() * nouns.length)];
            const num = numbers[Math.floor(Math.random() * numbers.length)];
            const sym = symbols[Math.floor(Math.random() * symbols.length)];
            return `${adj}${noun}${num}${sym}`;
        },
        () => {
            const noun = nouns[Math.floor(Math.random() * nouns.length)];
            const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
            const sym = symbols[Math.floor(Math.random() * symbols.length)];
            const num = numbers[Math.floor(Math.random() * numbers.length)];
            return `${noun}${adj}${sym}${num}`;
        },
        () => {
            const word1 = adjectives[Math.floor(Math.random() * adjectives.length)].toLowerCase();
            const word2 = nouns[Math.floor(Math.random() * nouns.length)].toLowerCase();
            const sym = symbols[Math.floor(Math.random() * symbols.length)];
            const num = Math.floor(Math.random() * 90) + 10;
            return `${word1}_${word2}${sym}${num}`;
        }
    ];
    
    const randomPattern = patterns[Math.floor(Math.random() * patterns.length)];
    return randomPattern();
}

function suggestStrongerVersion(password) {
    if (!password || password.length < 3) {
        return generateMemorablePassword();
    }
    
    const suggestions = [];
    
    suggestions.push(`${password}2024!`);
    suggestions.push(`${password}@${Math.floor(Math.random() * 90) + 10}`);
    
    const mid = Math.floor(password.length / 2);
    suggestions.push(password.slice(0, mid) + '@' + password.slice(mid) + '23');
    
    let replaced = password
        .replace(/a/gi, '@')
        .replace(/s/gi, '$')
        .replace(/o/gi, '0')
        .replace(/i/gi, '!')
        .replace(/e/gi, '3');
    if (replaced !== password) {
        suggestions.push(replaced + '#' + Math.floor(Math.random() * 90) + 10);
    }
    
    suggestions.push(password.charAt(0).toUpperCase() + password.slice(1) + '!@#');
    
    return suggestions[Math.floor(Math.random() * suggestions.length)];
}

// ============================================
// UI INTERACTION CODE
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Get all HTML elements
    const passwordInput = document.getElementById('passwordInput');
    const strengthBar = document.getElementById('strengthBar');
    const strengthLabel = document.getElementById('strengthLabel');
    const scoreDisplay = document.getElementById('scoreDisplay');
    const tipsList = document.getElementById('tipsList');
    const entropyValue = document.getElementById('entropyValue');
    const memorableBtn = document.getElementById('memorableBtn');
    const improveBtn = document.getElementById('improveBtn');
    const useSuggestionBtn = document.getElementById('useSuggestionBtn');
    const suggestedPassword = document.getElementById('suggestedPassword');
    
    // ============================================
    // REAL-TIME PASSWORD ANALYSIS
    // ============================================
    passwordInput.addEventListener('input', function() {
        const password = passwordInput.value;
        const analysis = analyzePassword(password);
        updateDisplay(analysis);
    });
    
    // ============================================
    // UPDATE DISPLAY FUNCTION
    // ============================================
    function updateDisplay(analysis) {
        const score = analysis.score;
        
        scoreDisplay.textContent = `${score}/100`;
        strengthBar.style.width = `${score}%`;
        
        let strengthLevel = '';
        let labelClass = '';
        let barClass = '';
        
        if (score >= 80) {
            strengthLevel = 'Very Strong';
            labelClass = 'very-strong';
            barClass = 'bar-very-strong';
        } else if (score >= 60) {
            strengthLevel = 'Strong';
            labelClass = 'strong';
            barClass = 'bar-strong';
        } else if (score >= 40) {
            strengthLevel = 'Moderate';
            labelClass = 'moderate';
            barClass = 'bar-moderate';
        } else if (score >= 20) {
            strengthLevel = 'Weak';
            labelClass = 'weak';
            barClass = 'bar-weak';
        } else {
            strengthLevel = 'Very Weak';
            labelClass = 'very-weak';
            barClass = 'bar-very-weak';
        }
        
        strengthLabel.textContent = strengthLevel;
        strengthLabel.className = `strength-label ${labelClass}`;
        strengthBar.className = `strength-bar ${barClass}`;
        
        // Update entropy display
        if (entropyValue && analysis.entropy !== undefined) {
            const entropy = analysis.entropy;
            entropyValue.textContent = `${entropy} bits`;
            
            if (entropy >= 80) {
                entropyValue.style.color = '#10b981';
                entropyValue.style.fontWeight = 'bold';
            } else if (entropy >= 60) {
                entropyValue.style.color = '#22c55e';
                entropyValue.style.fontWeight = 'bold';
            } else if (entropy >= 40) {
                entropyValue.style.color = '#eab308';
            } else if (entropy >= 20) {
                entropyValue.style.color = '#f97316';
            } else {
                entropyValue.style.color = '#ef4444';
            }
        }
        
        updateTips(analysis.feedback);
    }
    
    // ============================================
    // UPDATE TIPS FUNCTION
    // ============================================
    function updateTips(feedback) {
        tipsList.innerHTML = '';
        
        if (feedback.length === 0 || (feedback.length === 1 && feedback[0] === '🔐 Type a password to begin analysis')) {
            const li = document.createElement('li');
            li.textContent = '🔐 Enter a password to see personalized tips';
            li.className = 'empty-message';
            tipsList.appendChild(li);
            return;
        }
        
        feedback.forEach(tip => {
            const li = document.createElement('li');
            li.innerHTML = tip;
            
            if (tip.includes('✅') || tip.includes('🎉')) {
                li.style.borderLeftColor = '#10b981';
                li.style.color = '#065f46';
                li.style.background = '#ecfdf5';
            } else if (tip.includes('⚠️') || tip.includes('ℹ️')) {
                li.style.borderLeftColor = '#eab308';
                li.style.color = '#854d0e';
                li.style.background = '#fefce8';
            } else if (tip.includes('❌')) {
                li.style.borderLeftColor = '#ef4444';
                li.style.color = '#991b1b';
                li.style.background = '#fef2f2';
            }
            
            tipsList.appendChild(li);
        });
    }
    
    // ============================================
    // SMART PASSWORD SUGGESTIONS - NO BADGE!
    // ============================================
    
    if (memorableBtn) {
        memorableBtn.addEventListener('click', function() {
            const memorablePass = generateMemorablePassword();
            suggestedPassword.innerHTML = `${memorablePass}`;
            suggestedPassword.style.color = '#1e293b';
            suggestedPassword.style.fontWeight = 'bold';
        });
    }
    
    if (improveBtn) {
        improveBtn.addEventListener('click', function() {
            const currentPass = passwordInput.value;
            if (!currentPass || currentPass.length < 2) {
                suggestedPassword.innerHTML = '⚠️ Please type a password first, then click "Improve"';
                suggestedPassword.style.color = '#ef4444';
                return;
            }
            
            const improvedPass = suggestStrongerVersion(currentPass);
            suggestedPassword.innerHTML = `${improvedPass}`;
            suggestedPassword.style.color = '#1e293b';
            suggestedPassword.style.fontWeight = 'bold';
        });
    }
    
    if (useSuggestionBtn) {
        useSuggestionBtn.addEventListener('click', function() {
            let suggestedText = suggestedPassword.textContent;
            
            // Remove any emoji or extra text if present
            if (suggestedText.includes('⚠️')) {
                return;
            }
            
            if (suggestedText && suggestedText.length > 3 && suggestedText !== 'Click buttons above for suggestions') {
                passwordInput.value = suggestedText;
                const analysis = analyzePassword(suggestedText);
                updateDisplay(analysis);
                
                useSuggestionBtn.innerHTML = '<i class="fas fa-check-circle"></i> Password Applied!';
                useSuggestionBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                
                setTimeout(() => {
                    useSuggestionBtn.innerHTML = '<i class="fas fa-check"></i> Use This Password';
                    useSuggestionBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                }, 2000);
            } else if (suggestedText.includes('Click buttons')) {
                suggestedPassword.innerHTML = '⚠️ Please generate a suggestion first!';
                suggestedPassword.style.color = '#ef4444';
                setTimeout(() => {
                    suggestedPassword.innerHTML = 'Click buttons above for suggestions';
                    suggestedPassword.style.color = '#1e293b';
                }, 2000);
            }
        });
    }
    
    // ============================================
    // USER FEEDBACK FORM
    // ============================================
    const feedbackForm = document.getElementById('userFeedbackForm');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const rating = document.getElementById('rating').value;
            const helped = document.getElementById('helped').value;
            const changeHabits = document.getElementById('changeHabits').value;
            const comments = document.getElementById('comments').value;
            
            if (!rating || !helped || !changeHabits) {
                alert('Please answer all questions before submitting!');
                return;
            }
            
            const feedbackData = {
                rating: rating,
                helped: helped,
                changeHabits: changeHabits,
                comments: comments,
                timestamp: new Date().toISOString()
            };
            
            let existingFeedback = localStorage.getItem('userFeedback');
            if (existingFeedback) {
                existingFeedback = JSON.parse(existingFeedback);
                existingFeedback.push(feedbackData);
                localStorage.setItem('userFeedback', JSON.stringify(existingFeedback));
            } else {
                localStorage.setItem('userFeedback', JSON.stringify([feedbackData]));
            }
            
            const successDiv = document.getElementById('feedbackSuccess');
            successDiv.style.display = 'block';
            feedbackForm.reset();
            
            setTimeout(() => {
                successDiv.style.display = 'none';
            }, 5000);
        });
    }
    
    // ============================================
    // DEMO BUTTON FOR PRESENTATION
    // ============================================
    const demoBtn = document.createElement('button');
    demoBtn.innerHTML = '<i class="fas fa-play"></i> Demo Passwords';
    demoBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        border: none;
        padding: 12px 20px;
        border-radius: 40px;
        cursor: pointer;
        z-index: 1000;
        font-weight: bold;
        display: flex;
        align-items: center;
        gap: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        transition: all 0.3s;
    `;
    
    demoBtn.onmouseover = () => {
        demoBtn.style.transform = 'translateY(-2px)';
        demoBtn.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.4)';
    };
    demoBtn.onmouseout = () => {
        demoBtn.style.transform = 'translateY(0)';
        demoBtn.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
    };
    
    document.body.appendChild(demoBtn);
    
    let demoInterval = null;
    let isPlaying = false;
    
    demoBtn.addEventListener('click', function() {
        const demos = [
            '123456',
            'password',
            'Password123',
            'P@ssw0rd2024',
            'AmeeraKawthar2024!',
            'correcthorsebatterystaple'
        ];
        
        let index = 0;
        
        if (isPlaying) {
            clearInterval(demoInterval);
            isPlaying = false;
            demoBtn.innerHTML = '<i class="fas fa-play"></i> Demo Passwords';
            return;
        }
        
        isPlaying = true;
        demoBtn.innerHTML = '<i class="fas fa-stop"></i> Stop Demo';
        
        demoInterval = setInterval(() => {
            passwordInput.value = demos[index];
            const event = new Event('input');
            passwordInput.dispatchEvent(event);
            index = (index + 1) % demos.length;
        }, 2500);
        
        setTimeout(() => {
            if (isPlaying) {
                clearInterval(demoInterval);
                isPlaying = false;
                demoBtn.innerHTML = '<i class="fas fa-play"></i> Demo Passwords';
            }
        }, 15000);
    });
    
    // Initialize with empty password
    updateDisplay(analyzePassword(''));
    
    console.log('🔐 Password Strength Analyzer FYP 2 Loaded Successfully!');
});

// HIDDEN EXPORT BUTTON - Click 5 times on footer
let clickCount = 0;
let clickTimer;

const footer = document.querySelector('.footer');
const hiddenExport = document.getElementById('hiddenExport');

if (footer) {
    footer.addEventListener('click', function() {
        clickCount++;
        
        clearTimeout(clickTimer);
        clickTimer = setTimeout(() => {
            clickCount = 0;
        }, 1000);
        
        if (clickCount >= 5) {
            hiddenExport.style.display = 'block';
            clickCount = 0;
            
            // Auto hide after 10 seconds
            setTimeout(() => {
                hiddenExport.style.display = 'none';
            }, 10000);
        }
    });
}

