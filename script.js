// Story state management
let currentPage = 1;
let userChoice = null;
let hasPlayedMusic = false;

// Initialize the story
document.addEventListener('DOMContentLoaded', function() {
    // Start background music softly
    const music = document.getElementById('backgroundMusic');
    music.volume = 0.3;
    
    // Auto-play music after user interaction
    document.addEventListener('click', function playMusic() {
        if (!hasPlayedMusic) {
            music.play().catch(e => console.log('Auto-play prevented'));
            hasPlayedMusic = true;
        }
        document.removeEventListener('click', playMusic);
    });
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (currentPage < 5) {
                nextPage();
            }
        } else if (e.key === 'r' && currentPage === 5) {
            restartStory();
        }
    });
});

// Navigate to next page
function nextPage() {
    if (currentPage < 5) {
        // Hide current page
        const currentPageElement = document.getElementById(`page-${currentPage}`);
        currentPageElement.style.display = 'none';
        currentPageElement.classList.remove('active');
        
        // Show next page
        currentPage++;
        const nextPageElement = document.getElementById(`page-${currentPage}`);
        nextPageElement.style.display = 'flex';
        nextPageElement.classList.add('active');
        
        // Add page transition animation
        nextPageElement.style.animation = 'fadeIn 0.8s ease-in-out';
        
        // Play page turn sound
        playSound('page');
        
        // Special effects for certain pages
        if (currentPage === 3) {
            createWeatherEffect();
        }
        
        console.log(`Moved to page ${currentPage}`);
    }
}

// Handle user choices
function makeChoice(choice) {
    userChoice = choice;
    
    // Visual feedback for choice
    const buttons = document.querySelectorAll('.choice-btn');
    buttons.forEach(btn => {
        btn.style.transform = 'scale(0.95)';
        btn.style.opacity = '0.7';
    });
    
    // Highlight selected choice
    const selectedBtn = document.querySelector(`.choice-btn.${choice}`);
    selectedBtn.style.transform = 'scale(1.1)';
    selectedBtn.style.opacity = '1';
    selectedBtn.style.boxShadow = '0 0 20px rgba(255, 255, 255, 0.8)';
    
    // Play choice sound
    if (choice === 'good') {
        playSound('good');
        setTimeout(() => {
            showGoodOutcome();
        }, 1000);
    } else {
        playSound('bad');
        setTimeout(() => {
            showBadOutcome();
        }, 1000);
    }
    
    // Disable buttons briefly
    setTimeout(() => {
        buttons.forEach(btn => {
            btn.disabled = true;
            btn.style.opacity = '0.5';
        });
    }, 500);
}

// Show good outcome
function showGoodOutcome() {
    const page3Content = document.querySelector('#page-3 .story-content');
    const originalContent = page3Content.innerHTML;
    
    page3Content.innerHTML = `
        <p>🟢 <strong>اختيار جيد!</strong></p>
        <p>الكتاكيت الذكية اختارت العودة إلى أمهم قبل أن تبدأ العاصفة.</p>
        <p>عندما بدأت السماء تمطر، كانت أنى سعيدة لأنها عرفت أن أطفالها آمنون معها.</p>
        <div class="outcome-visual">
            <div class="happy-family">
                <span class="emoji">🐥</span>
                <span class="emoji">🐥</span>
                <span class="emoji">🐥</span>
                <span class="emoji">🐥</span>
                <span class="emoji">🐥</span>
            </div>
            <p class="outcome-text">💝 الحب والعناية يحميان من كل خطر</p>
        </div>
        <p><em>لكن... القصة تسير كما هي مخططة</em></p>
    `;
    
    addOutcomeStyles();
    playSound('good');
    setTimeout(nextPage, 3000);
}

// Show bad outcome  
function showBadOutcome() {
    const page3Content = document.querySelector('#page-3 .story-content');
    const originalContent = page3Content.innerHTML;
    
    page3Content.innerHTML = `
        <p>🔴 <strong>اختيار سيء...</strong></p>
        <p>الكتاكيت غيورون اختاروا اللعب دون علم أمهم.</p>
        <p>عندما بدأت العاصفة، أرادوا العودة، لكن الريح القوية منعهم.</p>
        <div class="outcome-visual">
            <div class="lost-chickens">
                <span class="emoji">🌧️</span>
                <span class="emoji">🌪️</span>
                <span class="emoji">😟</span>
            </div>
            <p class="outcome-text">😢 الأم تنتظر في الحظيرة بدموعها</p>
        </div>
    `;
    
    addOutcomeStyles();
    playSound('sad');
    setTimeout(nextPage, 3000);
}

// Add styles for outcome visuals
function addOutcomeStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .outcome-visual {
            margin: 20px 0;
            padding: 20px;
            border-radius: 15px;
            background: linear-gradient(135deg, #f8f9fa, #e9ecef);
        }
        
        .happy-family, .lost-chickens {
            display: flex;
            justify-content: center;
            gap: 15px;
            margin: 15px 0;
        }
        
        .emoji {
            font-size: 2em;
            animation: bounce 1s infinite;
        }
        
        .emoji:nth-child(2) { animation-delay: 0.1s; }
        .emoji:nth-child(3) { animation-delay: 0.2s; }
        .emoji:nth-child(4) { animation-delay: 0.3s; }
        .emoji:nth-child(5) { animation-delay: 0.4s; }
        
        .outcome-text {
            font-size: 1.2em;
            font-weight: bold;
            color: #2c3e50;
            text-align: center;
        }
        
        @keyframes bounce {
            0%, 20%, 50%, 80%, 100% {
                transform: translateY(0);
            }
            40% {
                transform: translateY(-10px);
            }
            60% {
                transform: translateY(-5px);
            }
        }
    `;
    
    if (!document.querySelector('#outcome-styles')) {
        style.id = 'outcome-styles';
        document.head.appendChild(style);
    }
}

// Create weather effect
function createWeatherEffect() {
    const weatherAnimation = document.querySelector('.weather-animation');
    
    // Add more rain drops
    for (let i = 4; i <= 20; i++) {
        const drop = document.createElement('div');
        drop.className = 'rain';
        drop.textContent = '💧';
        drop.style.left = Math.random() * 100 + '%';
        drop.style.animationDelay = Math.random() * 2 + 's';
        drop.style.fontSize = (Math.random() * 0.8 + 0.7) + 'em';
        weatherAnimation.appendChild(drop);
    }
}

// Restart the story
function restartStory() {
    // Reset page
    currentPage = 1;
    userChoice = null;
    
    // Hide all pages except first
    for (let i = 1; i <= 5; i++) {
        const page = document.getElementById(`page-${i}`);
        if (i === 1) {
            page.style.display = 'flex';
            page.classList.add('active');
        } else {
            page.style.display = 'none';
            page.classList.remove('active');
        }
    }
    
    // Reset choice buttons
    const choiceButtons = document.querySelectorAll('.choice-btn');
    choiceButtons.forEach(btn => {
        btn.disabled = false;
        btn.style.opacity = '1';
        btn.style.transform = 'scale(1)';
    });
    
    // Remove outcome styles
    const outcomeStyles = document.getElementById('outcome-styles');
    if (outcomeStyles) {
        outcomeStyles.remove();
    }
    
    // Play restart sound
    playSound('restart');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    console.log('Story restarted');
}

// Sound effects using Web Audio API
function playSound(type) {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        // Different sounds for different actions
        switch(type) {
            case 'page':
                // Gentle page turn sound
                oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.1);
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
                break;
                
            case 'good':
                // Happy sound
                oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
                oscillator.frequency.setValueAtTime(523, audioContext.currentTime + 0.1);
                oscillator.frequency.setValueAtTime(659, audioContext.currentTime + 0.2);
                gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                break;
                
            case 'bad':
                // Sad sound
                oscillator.frequency.setValueAtTime(330, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(220, audioContext.currentTime + 0.3);
                gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                break;
                
            case 'sad':
                // Very sad sound
                oscillator.frequency.setValueAtTime(277, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(185, audioContext.currentTime + 0.5);
                gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
                break;
                
            case 'restart':
                // Restart sound
                oscillator.frequency.setValueAtTime(262, audioContext.currentTime);
                oscillator.frequency.setValueAtTime(330, audioContext.currentTime + 0.1);
                oscillator.frequency.setValueAtTime(392, audioContext.currentTime + 0.2);
                oscillator.frequency.setValueAtTime(523, audioContext.currentTime + 0.3);
                gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
                break;
        }
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
        
    } catch (e) {
        console.log('Audio not supported or blocked');
    }
}

// Add touch support for mobile
document.addEventListener('touchstart', function(e) {
    e.preventDefault();
});

document.addEventListener('touchend', function(e) {
    e.preventDefault();
    
    const target = e.target;
    
    if (target.classList.contains('next-btn') || target.classList.contains('choice-btn')) {
        target.click();
    } else if (target.id === 'page-5' && currentPage === 5) {
        // Allow tap anywhere on last page to restart
        restartStory();
    }
});

// Add progress indicator
function updateProgress() {
    const progress = (currentPage / 5) * 100;
    
    // Create or update progress bar
    let progressBar = document.getElementById('progress-bar');
    if (!progressBar) {
        progressBar = document.createElement('div');
        progressBar.id = 'progress-bar';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 4px;
            background: rgba(255, 255, 255, 0.3);
            z-index: 1000;
        `;
        
        const progressFill = document.createElement('div');
        progressFill.id = 'progress-fill';
        progressFill.style.cssText = `
            height: 100%;
            background: linear-gradient(90deg, #ff6b6b, #ffa500);
            transition: width 0.3s ease;
            width: ${progress}%;
        `;
        
        progressBar.appendChild(progressFill);
        document.body.appendChild(progressBar);
    } else {
        const progressFill = document.getElementById('progress-fill');
        progressFill.style.width = progress + '%';
    }
}

// Call progress update when page changes
const originalNextPage = nextPage;
nextPage = function() {
    originalNextPage();
    updateProgress();
};

const originalRestart = restartStory;
restartStory = function() {
    originalRestart();
    updateProgress();
};

// Initialize progress bar
updateProgress();

// Add accessibility features
document.addEventListener('keydown', function(e) {
    if (e.altKey) {
        switch(e.key) {
            case '1':
                currentPage = 1;
                showPage(1);
                break;
            case '2':
                currentPage = 2;
                showPage(2);
                break;
            case '3':
                currentPage = 3;
                showPage(3);
                break;
            case '4':
                currentPage = 4;
                showPage(4);
                break;
            case '5':
                currentPage = 5;
                showPage(5);
                break;
        }
    }
});

function showPage(pageNum) {
    for (let i = 1; i <= 5; i++) {
        const page = document.getElementById(`page-${i}`);
        if (i === pageNum) {
            page.style.display = 'flex';
            page.classList.add('active');
        } else {
            page.style.display = 'none';
            page.classList.remove('active');
        }
    }
    updateProgress();
}

// Console easter egg
console.log(`
🐔 مرحباً بك في قصة الدجاجة العمياء والكتاكيت!
💡 نصائح: 
- استخدم Enter أو Space للتنقل
- اضغط R لإعادة القصة
- اضغط Alt+1-5 للانتقال لأي صفحة
- القصة مُصممة بحب ❤️
`);