# 🌐 Smart Translator

A modern, responsive web-based language translation application with an intuitive user interface and interactive features.

![Smart Translator](https://img.shields.io/badge/Status-Complete-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)
![Version](https://img.shields.io/badge/Version-2.0-orange)

## ✨ Features

### 🎨 **Modern UI/UX**
- **Clean, minimalistic design** with glassmorphism effects
- **Dark/Light mode toggle** with smooth transitions
- **Responsive layout** that works on all devices
- **Interactive background** with particle effects and gradient waves
- **Smooth animations** and hover effects throughout

### 🔤 **Translation Capabilities**
- **100+ languages** supported via MyMemory Translation API
- **Real-time translation** with loading states
- **Language swapping** with animated exchange button
- **Smart error handling** and user feedback

### 🎵 **Audio Features**
- **Text-to-speech** for both source and translated text
- **Language-specific pronunciation** using Web Speech API
- **Audio controls** with visual feedback

### 📋 **Utility Functions**
- **Copy to clipboard** for both text areas
- **Auto-resizing textareas** that adapt to content
- **Smart notifications** for all user actions
- **Keyboard shortcuts** and accessibility features

### 🌓 **Theme System**
- **Automatic theme detection** based on system preferences
- **Persistent theme storage** using localStorage
- **Smooth theme transitions** with animated icons
- **Optimized colors** for both light and dark modes

## 🚀 Live Demo

[View Live Demo](https://anni-san.github.io/Translator/)

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: CSS Grid, Flexbox, CSS Variables
- **Animations**: CSS Animations, Web Animations API
- **APIs**: MyMemory Translation API, Web Speech API
- **Icons**: Font Awesome 6.7.2
- **Fonts**: Inter (Google Fonts)

## 📦 Installation

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software installation required

### Quick Start
1. **Clone the repository**
   ```bash
   git clone https://github.com/Anni-san/Translator.git
   cd Translator
   ```

2. **Open in browser**
   - Double-click `index.html` to open directly
   - Or use a local server for better performance:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Access the app**
   - Open your browser and navigate to `http://localhost:8000`

## 🎯 Usage

### Basic Translation
1. **Enter text** in the left textarea
2. **Select source language** from the first dropdown
3. **Select target language** from the second dropdown
4. **Click "Translate Text"** button
5. **View translation** in the right textarea

### Advanced Features
- **🔊 Listen to text**: Click the speaker icon to hear pronunciation
- **📋 Copy text**: Click the copy icon to copy text to clipboard
- **🔄 Swap languages**: Click the exchange button to switch languages
- **🌓 Toggle theme**: Click the sun/moon icon to switch themes

### Supported Languages
The app supports 100+ languages including:
- English, Spanish, French, German, Italian
- Chinese, Japanese, Korean, Hindi, Arabic
- Russian, Portuguese, Dutch, Swedish, Norwegian
- And many more...

## 🎨 Customization

### Theme Colors
The app uses CSS variables for easy customization:

```css
:root {
    --bg-primary: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --container-bg: rgba(255, 255, 255, 0.95);
    --text-primary: #1a1a1a;
    /* ... more variables */
}
```

### Adding New Languages
Edit `languages.js` to add or modify supported languages:

```javascript
const languages = {
    "en-GB": "English",
    "es-ES": "Spanish",
    "fr-FR": "French",
    // Add your language here
    "your-code": "Your Language"
}
```

## 📱 Responsive Design

The app is fully responsive with breakpoints at:
- **Desktop**: 768px and above
- **Tablet**: 480px - 767px
- **Mobile**: Below 480px

## 🔧 Browser Support

- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+
- ⚠️ Internet Explorer (Not supported)

## 🚧 Performance Features

- **Optimized animations** with reduced particle count on mobile
- **Lazy loading** of background effects
- **Efficient event handling** with debounced mouse events
- **CSS-only animations** for smooth performance

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **MyMemory Translation API** for translation services
- **Font Awesome** for beautiful icons
- **Google Fonts** for typography
- **CSS-Tricks** for design inspiration

## 📞 Support

If you have any questions or need help:
- **Create an issue** on GitHub
- **Email**: [Your Email]
- **Discord**: [Your Discord]

## 🔄 Changelog

### Version 2.0 (Current)
- ✨ Complete UI redesign with modern aesthetics
- 🌓 Dark/Light mode toggle
- 🎨 Interactive background effects
- 📱 Improved responsive design
- 🎯 Better button organization and layout

### Version 1.0
- 🔤 Basic translation functionality
- 🌐 Multiple language support
- 🔊 Text-to-speech features
- 📋 Copy to clipboard functionality

---

**Made with ❤️ by [Your Name]**

*Star this repository if you found it helpful! ⭐*
