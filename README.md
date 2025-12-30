# Empathetic Software Alert 🎨

An expressive alert message system prototype with customizable text, sounds, animations, and design.

## Features

- **4 Standard Alert Types**: Yellow (Warning), Red (Critical), Blue (Information), and Green (Success)
- **Dynamic Animations**: Smooth slide-in, bounce, and progress bar animations
- **Sound Effects**: Generated using Web Audio API with distinct patterns for each alert type
- **Fully Customizable**: Easy to modify colors, text, animations, sounds, and durations
- **Responsive Design**: Works on desktop and mobile devices
- **Accessible**: Keyboard navigation (ESC to close) and semantic HTML

## Quick Start

Simply open `index.html` in a web browser. No build process required!

```bash
# Clone the repository
git clone https://github.com/mushon/empathetic-software-alert.git
cd empathetic-software-alert

# Open in browser
open index.html  # macOS
# or
xdg-open index.html  # Linux
# or just double-click index.html in Windows
```

## Customization Guide

### 1. Changing Alert Text

Edit the `alertConfigs` object in `script.js`:

```javascript
const alertConfigs = {
    yellow: {
        title: "Your Custom Title",
        message: "Your custom message here",
        icon: "🎨",  // Change emoji or use text
        duration: 5000,  // Duration in milliseconds
        sound: true,  // Enable/disable sound
        soundFrequency: 440  // Sound frequency in Hz
    }
};
```

### 2. Customizing Colors

Modify CSS variables in `styles.css`:

```css
:root {
    /* Yellow Alert Colors */
    --yellow-primary: #fbbf24;      /* Main color */
    --yellow-secondary: #fef3c7;    /* Background */
    --yellow-dark: #d97706;         /* Gradient end */
    --yellow-text: #78350f;         /* Text color */
}
```

### 3. Adjusting Animations

**Change animation duration:**
```css
.alert-modal {
    animation: slideIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}
```

**Create custom animations:**
```css
@keyframes myCustomAnimation {
    from { opacity: 0; transform: scale(0); }
    to { opacity: 1; transform: scale(1); }
}
```

### 4. Modifying Sounds

**Change sound patterns in `script.js`:**
```javascript
playAlertSequence(type) {
    const baseFreq = config.soundFrequency;
    
    // Create your own pattern
    this.play(baseFreq, 0.2);  // frequency, duration
    setTimeout(() => this.play(baseFreq * 1.5, 0.3), 250);
}
```

**Disable sound for specific alerts:**
```javascript
yellow: {
    // ... other config
    sound: false  // No sound for this alert
}
```

### 5. Adding New Alert Types

1. Add button in `index.html`:
```html
<button class="alert-button purple-button" data-alert-type="purple">
    <span class="button-icon">💜</span>
    <span class="button-text">Purple Alert</span>
</button>
```

2. Add configuration in `script.js`:
```javascript
const alertConfigs = {
    // ... existing configs
    purple: {
        title: "💜 Special Notice",
        message: "This is a special purple alert",
        icon: "💜",
        duration: 5000,
        sound: true,
        soundFrequency: 700
    }
};
```

3. Add styling in `styles.css`:
```css
:root {
    --purple-primary: #a855f7;
    --purple-secondary: #f3e8ff;
    --purple-dark: #7e22ce;
    --purple-text: #581c87;
}

.purple-button {
    background: linear-gradient(135deg, var(--purple-primary), var(--purple-dark));
    color: white;
}

.alert-modal.purple {
    border-top: 6px solid var(--purple-primary);
    background: var(--purple-secondary);
}

.alert-modal.purple .alert-progress-bar {
    color: var(--purple-primary);
}
```

### 6. Using Custom Images Instead of Emojis

Replace emoji icons with images:
```html
<div class="alert-icon">
    <img src="your-icon.svg" alt="Alert Icon" />
</div>
```

### 7. Adding External Sound Files

Replace Web Audio API sounds with audio files:
```javascript
play(soundFile) {
    const audio = new Audio(soundFile);
    audio.play();
}
```

## File Structure

```
empathetic-software-alert/
├── index.html      # Main HTML structure
├── styles.css      # All styling and animations
├── script.js       # Alert logic and sound generation
└── README.md       # Documentation
```

## Browser Support

- Modern browsers with ES6 support
- Web Audio API for sound generation
- CSS Grid and Flexbox for layout
- CSS animations and transitions

## License

MIT License - Feel free to use and modify for your projects!

## Contributing

Contributions are welcome! Feel free to:
- Add new alert types
- Improve animations
- Enhance accessibility
- Add new sound patterns
- Create themes

## Acknowledgments

Created as a prototype for empathetic and expressive software notifications.