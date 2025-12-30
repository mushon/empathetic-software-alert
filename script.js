// Alert configurations
const alertConfigs = {
    yellow: {
        title: "⚠️ Caution",
        message: "Please be aware that this action requires your attention. Take a moment to review the details before proceeding.",
        icon: "⚠️",
        duration: 5000,
        sound: true,
        soundFrequency: 440 // A4 note
    },
    red: {
        title: "🚨 Critical Alert",
        message: "This is an urgent matter that needs immediate action. Please address this issue as soon as possible.",
        icon: "🚨",
        duration: 6000,
        sound: true,
        soundFrequency: 880 // A5 note
    },
    blue: {
        title: "ℹ️ Information",
        message: "Here's some useful information for you. This is just a friendly notification to keep you informed.",
        icon: "ℹ️",
        duration: 4000,
        sound: true,
        soundFrequency: 523 // C5 note
    },
    green: {
        title: "✅ Success",
        message: "Great job! Your action was completed successfully. Everything is working as expected.",
        icon: "✅",
        duration: 4000,
        sound: true,
        soundFrequency: 659 // E5 note
    }
};

// Sound generation using Web Audio API
class AlertSound {
    constructor() {
        this.audioContext = null;
    }

    initAudio() {
        if (!this.audioContext) {
            try {
                this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            } catch (e) {
                console.log('Web Audio API not supported');
            }
        }
    }

    play(frequency, duration) {
        this.initAudio(); // Initialize lazily on first use
        if (!this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';

        // Envelope for smoother sound
        gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.3, this.audioContext.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    }

    playAlertSequence(type) {
        const config = alertConfigs[type];
        if (!config || !config.sound) return;

        const baseFreq = config.soundFrequency;
        
        // Different sound patterns for different alert types
        switch(type) {
            case 'yellow':
                // Two tone warning
                this.play(baseFreq, 0.2);
                setTimeout(() => this.play(baseFreq * 0.9, 0.2), 250);
                break;
            case 'red':
                // Urgent triple beep
                this.play(baseFreq, 0.15);
                setTimeout(() => this.play(baseFreq, 0.15), 200);
                setTimeout(() => this.play(baseFreq, 0.15), 400);
                break;
            case 'blue':
                // Gentle notification
                this.play(baseFreq, 0.3);
                break;
            case 'green':
                // Success chime (ascending)
                this.play(baseFreq, 0.15);
                setTimeout(() => this.play(baseFreq * 1.25, 0.15), 150);
                setTimeout(() => this.play(baseFreq * 1.5, 0.2), 300);
                break;
        }
    }
}

// Alert Manager
class AlertManager {
    constructor() {
        this.overlay = document.getElementById('alert-overlay');
        this.modal = document.getElementById('alert-modal');
        this.iconElement = document.getElementById('alert-icon');
        this.titleElement = document.getElementById('alert-title');
        this.messageElement = document.getElementById('alert-message');
        this.progressBar = document.getElementById('alert-progress-bar');
        this.closeButton = document.getElementById('close-alert');
        this.soundManager = new AlertSound();
        this.currentTimeout = null;

        this.initEventListeners();
    }

    initEventListeners() {
        // Close button
        this.closeButton.addEventListener('click', () => this.hideAlert());

        // Click outside to close
        this.overlay.addEventListener('click', (e) => {
            if (e.target === this.overlay) {
                this.hideAlert();
            }
        });

        // ESC key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.overlay.classList.contains('active')) {
                this.hideAlert();
            }
        });

        // Alert buttons
        document.querySelectorAll('.alert-button').forEach(button => {
            button.addEventListener('click', () => {
                const alertType = button.getAttribute('data-alert-type');
                this.showAlert(alertType);
            });
        });
    }

    showAlert(type) {
        const config = alertConfigs[type];
        if (!config) return;

        // Clear any existing timeout
        if (this.currentTimeout) {
            clearTimeout(this.currentTimeout);
        }

        // Update modal content
        this.iconElement.textContent = config.icon;
        this.titleElement.textContent = config.title;
        this.messageElement.textContent = config.message;

        // Reset and update modal classes
        this.modal.className = 'alert-modal ' + type;

        // Reset progress bar animation using CSS class toggle
        this.progressBar.classList.remove('active');
        void this.progressBar.offsetWidth; // Force reflow
        this.progressBar.classList.add('active');
        this.progressBar.style.animationDuration = `${config.duration}ms`;

        // Show overlay
        this.overlay.classList.add('active');

        // Play sound
        if (config.sound) {
            this.soundManager.playAlertSequence(type);
        }

        // Auto-hide after duration
        this.currentTimeout = setTimeout(() => {
            this.hideAlert();
        }, config.duration);
    }

    hideAlert() {
        this.overlay.classList.remove('active');
        if (this.currentTimeout) {
            clearTimeout(this.currentTimeout);
            this.currentTimeout = null;
        }
    }
}

// Initialize the alert system when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new AlertManager();
    console.log('Empathetic Software Alert System initialized');
    console.log('Available alert types:', Object.keys(alertConfigs));
});

// Export for customization
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { alertConfigs, AlertManager, AlertSound };
}
