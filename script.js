// DOM Elements
const fromLanguageSelect = document.querySelector("#fromLanguage");
const toLanguageSelect = document.querySelector("#toLanguage");
const translateButton = document.querySelector("#translateBtn");
const fromText = document.querySelector(".from-text");
const toText = document.querySelector(".to-text");
const exchangeButton = document.querySelector("#exchangeBtn");
const fromCopyBtn = document.querySelector("#fromCopy");
const fromSpeakBtn = document.querySelector("#fromSpeak");
const toCopyBtn = document.querySelector("#toCopy");
const toSpeakBtn = document.querySelector("#toSpeak");
const backgroundEffect = document.getElementById("backgroundEffect");
const themeToggle = document.getElementById("themeToggle");

// Theme management
let currentTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', currentTheme);
updateThemeIcon();

// Initialize background effects
initBackgroundEffects();

// Populate language dropdowns
[fromLanguageSelect, toLanguageSelect].forEach((select, id) => {
    for (let language in languages) {
        let selected =
            id == 0
                ? language == "en-GB"
                    ? "selected"
                    : ""
                : language == "hi-IN"
                    ? "selected"
                    : "";
        let option = `<option ${selected} value="${language}">${languages[language]}</option>`;
        select.insertAdjacentHTML("beforeend", option);
    }
});

// Theme toggle functionality
themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon();
    
    // Add theme change animation
    document.body.style.transition = 'background 0.5s ease';
    setTimeout(() => {
        document.body.style.transition = '';
    }, 500);
});

function updateThemeIcon() {
    const icon = themeToggle.querySelector('i');
    if (currentTheme === 'dark') {
        icon.className = 'fa-solid fa-moon';
    } else {
        icon.className = 'fa-solid fa-sun';
    }
}

// Translation functionality
translateButton.addEventListener("click", async () => {
    const fromLanguage = fromLanguageSelect.value;
    const toLanguage = toLanguageSelect.value;
    const text = fromText.value.trim();
    
    if (!text) {
        toText.value = "";
        toText.setAttribute("placeholder", "Please enter some text to translate");
        return;
    }
    
    // Show loading state
    translateButton.textContent = "Translating...";
    translateButton.disabled = true;
    toText.setAttribute("placeholder", "Translating...");
    
    try {
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${fromLanguage}|${toLanguage}`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.responseStatus === 200 && data.responseData) {
            toText.value = data.responseData.translatedText;
            // Add success animation
            toText.style.animation = "fadeIn 0.5s ease";
            setTimeout(() => toText.style.animation = "", 500);
        } else {
            throw new Error("Translation failed");
        }
    } catch (error) {
        console.error("Translation error:", error);
        toText.value = "";
        toText.setAttribute("placeholder", "Translation failed. Please try again.");
    } finally {
        // Reset button state
        translateButton.textContent = "Translate Text";
        translateButton.disabled = false;
    }
});

// Language exchange functionality
exchangeButton.addEventListener("click", () => {
    // Exchange text content
    let temp = fromText.value;
    fromText.value = toText.value;
    toText.value = temp;

    // Exchange language selections
    let tempLang = fromLanguageSelect.value;
    fromLanguageSelect.value = toLanguageSelect.value;
    toLanguageSelect.value = tempLang;
    
    // Add exchange animation
    exchangeButton.style.transform = "rotate(180deg)";
    setTimeout(() => {
        exchangeButton.style.transform = "rotate(0deg)";
    }, 300);
});

// Action button functionality
fromCopyBtn.addEventListener("click", () => copyContent(fromText.value));
fromSpeakBtn.addEventListener("click", () => utterText(fromText.value, fromLanguageSelect.value));
toCopyBtn.addEventListener("click", () => copyContent(toText.value));
toSpeakBtn.addEventListener("click", () => utterText(toText.value, toLanguageSelect.value));

// Copy to clipboard functionality
function copyContent(content) {
    if (!content.trim()) {
        showNotification("No text to copy", "error");
        return;
    }
    
    navigator.clipboard.writeText(content).then(() => {
        showNotification("Text copied to clipboard!", "success");
    }).catch(() => {
        showNotification("Failed to copy text", "error");
    });
}

// Text-to-speech functionality
function utterText(text, language) {
    if (!text.trim()) {
        showNotification("No text to speak", "error");
        return;
    }
    
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    utterance.rate = 0.9;
    utterance.pitch = 1;
    
    synth.speak(utterance);
    
    // Add speaking indicator
    showNotification("Speaking...", "info");
}

// Background effects
function initBackgroundEffects() {
    // Create particles
    for (let i = 0; i < 40; i++) {
        createParticle();
    }
    
    // Create gradient waves
    for (let i = 0; i < 3; i++) {
        createGradientWave();
    }
    
    // Mouse move effect
    document.addEventListener('mousemove', handleMouseMove);
}

function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 2 + 's';
    particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
    
    backgroundEffect.appendChild(particle);
    
    // Animate particle
    animateParticle(particle);
}

function createGradientWave() {
    const wave = document.createElement('div');
    wave.className = 'gradient-wave';
    wave.style.left = Math.random() * 100 + '%';
    wave.style.top = Math.random() * 100 + '%';
    wave.style.animationDelay = Math.random() * 3 + 's';
    wave.style.animationDuration = (Math.random() * 4 + 6) + 's';
    
    backgroundEffect.appendChild(wave);
    
    // Animate wave
    animateWave(wave);
}

function animateParticle(particle) {
    const animation = particle.animate([
        { transform: 'translateY(0px) scale(1)', opacity: 0.3 },
        { transform: 'translateY(-20px) scale(1.2)', opacity: 0.8 },
        { transform: 'translateY(-40px) scale(0.8)', opacity: 0.3 }
    ], {
        duration: 3000,
        iterations: Infinity,
        easing: 'ease-in-out'
    });
}

function animateWave(wave) {
    const animation = wave.animate([
        { transform: 'scale(1) rotate(0deg)', opacity: 0.1 },
        { transform: 'scale(1.5) rotate(180deg)', opacity: 0.3 },
        { transform: 'scale(1) rotate(360deg)', opacity: 0.1 }
    ], {
        duration: 8000,
        iterations: Infinity,
        easing: 'ease-in-out'
    });
}

function handleMouseMove(e) {
    const particles = document.querySelectorAll('.particle');
    
    // Move particles towards cursor
    particles.forEach((particle, index) => {
        if (index % 6 === 0) { // Only move some particles for performance
            const rect = particle.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const deltaX = e.clientX - centerX;
            const deltaY = e.clientY - centerY;
            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
            
            if (distance < 100) {
                const moveX = (deltaX / distance) * 2;
                const moveY = (deltaY / distance) * 2;
                
                particle.style.transform = `translate(${moveX}px, ${moveY}px)`;
            }
        }
    });
    
    // Create ripple effect on click
    if (e.buttons === 1) { // Left mouse button pressed
        createRipple(e.clientX, e.clientY);
    }
}

function createRipple(x, y) {
    const ripple = document.createElement('div');
    ripple.style.position = 'fixed';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.width = '0px';
    ripple.style.height = '0px';
    ripple.style.background = currentTheme === 'dark' ? 'rgba(102, 126, 234, 0.3)' : 'rgba(255, 255, 255, 0.3)';
    ripple.style.borderRadius = '50%';
    ripple.style.pointerEvents = 'none';
    ripple.style.zIndex = '5';
    
    document.body.appendChild(ripple);
    
    const animation = ripple.animate([
        { width: '0px', height: '0px', opacity: 0.8 },
        { width: '200px', height: '200px', opacity: 0 }
    ], {
        duration: 1000,
        easing: 'ease-out'
    });
    
    animation.onfinish = () => {
        ripple.remove();
    };
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .particle {
        animation: float 3s ease-in-out infinite;
    }
    
    @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-20px); }
    }
    
    .gradient-wave {
        animation: wave 8s ease-in-out infinite;
    }
    
    @keyframes wave {
        0%, 100% { transform: scale(1) rotate(0deg); }
        50% { transform: scale(1.5) rotate(180deg); }
    }
`;
document.head.appendChild(style);

// Auto-resize textareas
function autoResize(textarea) {
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 140) + 'px';
}

fromText.addEventListener('input', () => autoResize(fromText));
toText.addEventListener('input', () => autoResize(toText));

// Initialize auto-resize
autoResize(fromText);
autoResize(toText);

// Add smooth scrolling and better focus management
document.addEventListener('DOMContentLoaded', () => {
    // Smooth focus transitions
    const focusableElements = document.querySelectorAll('textarea, select, button, .action-button');
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', () => {
            element.style.transform = 'scale(1.02)';
        });
        
        element.addEventListener('blur', () => {
            element.style.transform = 'scale(1)';
        });
    });
    
    // Initialize with saved theme
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        updateThemeIcon();
    }
});