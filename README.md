# Typing Speed Test 🚀

A modern, interactive typing speed test application built with Next.js, TypeScript, and Tailwind CSS. Test your typing skills with random paragraphs and get detailed performance statistics.

![Typing Speed Test](https://img.shields.io/badge/Next.js-15.5.6-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

### 🎯 Core Functionality
- **Random Paragraphs**: 10 diverse, engaging paragraphs that rotate for each test
- **Live WPM Calculation**: Real-time words per minute tracking using industry-standard formula
- **Accuracy Tracking**: Live accuracy percentage based on correct vs incorrect characters
- **Timer**: Real-time stopwatch with precise timing

### 📊 Live Statistics
- **WPM Counter**: Current typing speed display
- **Accuracy Percentage**: Real-time accuracy calculation
- **Timer**: Live seconds elapsed counter
- **Correct Characters**: Count of accurately typed characters

### 🎨 Visual Experience
- **Progress Bar**: Animated gradient progress bar showing completion percentage
- **Character Highlighting**: 
  - 🟢 Green for correct characters
  - 🔴 Red for incorrect characters  
  - 🔵 Blue with pulse animation for current position
- **Modern UI**: Beautiful gradient backgrounds and smooth animations
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Dark Mode Support**: Automatic theme detection

### 🏆 Results & Analysis
- **Final Score Modal**: Comprehensive results display with celebration
- **Detailed Statistics**: WPM, accuracy, time, correct characters, and errors
- **Test Management**: Easy restart functionality with new random paragraphs

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- pnpm or ppnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd typing
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   ppnpm install
   ```

3. **Start the development server**
   ```bash
   pnpm run dev
   # or
   ppnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) (or the port shown in your terminal)

## 🛠️ Available Scripts

```bash
# Development
pnpm run dev          # Start development server with Turbopack
pnpm run build        # Build for production
pnpm run start        # Start production server

# Code Quality
pnpm run lint         # Run Biome linter
pnpm run format       # Format code with Biome
```

## 🏗️ Technical Stack

- **Framework**: Next.js 15.5.6 with App Router
- **Language**: TypeScript 5.0
- **Styling**: Tailwind CSS 4.0
- **Linting**: Biome 2.2.0
- **Runtime**: React 19.1.0

## 📱 How to Use

1. **Start Typing**: Click in the input area and begin typing the displayed paragraph
2. **Track Progress**: Watch your live WPM, accuracy, and progress bar update in real-time
3. **Complete Test**: Finish typing the entire paragraph to see your final results
4. **View Results**: Review your detailed statistics in the completion modal
5. **Try Again**: Click "Try Again" for a new random paragraph and fresh start

## 🎯 WPM Calculation

The application uses the industry-standard WPM formula:
```
WPM = (Correct Characters ÷ 5) ÷ (Time in Minutes)
```

- **Correct Characters**: Only accurately typed characters count toward WPM
- **Time**: Measured from first keystroke to completion
- **Accuracy**: Percentage of correct characters vs total typed characters

## 🎨 Design Features

- **Gradient Backgrounds**: Beautiful blue-to-indigo gradients with dark mode variants
- **Card-based Layout**: Clean, modern interface with subtle shadows
- **Smooth Animations**: CSS transitions for progress bars and hover effects
- **Typography**: Geist Sans and Geist Mono fonts for optimal readability
- **Color Coding**: Intuitive color system for different states and feedback

## 🔧 Customization

### Adding New Paragraphs
Edit the `PARAGRAPHS` array in `src/app/page.tsx`:

```typescript
const PARAGRAPHS = [
  "Your custom paragraph here...",
  "Another engaging paragraph...",
  // Add more paragraphs as needed
];
```

### Styling Modifications
The application uses Tailwind CSS classes. Key styling files:
- `src/app/page.tsx` - Main component styles
- `src/app/globals.css` - Global styles and CSS variables

## 📊 Performance Features

- **Optimized Re-rendering**: Efficient React hooks usage
- **Memory Management**: Proper cleanup of intervals and refs
- **Type Safety**: Full TypeScript coverage with interfaces
- **Responsive Design**: Mobile-first approach with responsive breakpoints

## 🌟 Key Technical Implementations

### Real-time Statistics
```typescript
const calculateStats = useCallback((input: string, paragraph: string, timeElapsed: number): TypingStats => {
  // Efficient character-by-character comparison
  // Real-time WPM and accuracy calculations
}, []);
```

### Character Highlighting
```typescript
const renderParagraph = () => {
  return currentParagraph.split('').map((char, index) => {
    // Dynamic className assignment based on typing state
    // Visual feedback for correct, incorrect, and current positions
  });
};
```

### Progress Tracking
```typescript
const progress = currentParagraph.length > 0 ? (userInput.length / currentParagraph.length) * 100 : 0;
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

### Other Platforms
```bash
pnpm run build
pnpm run start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Fonts by [Vercel](https://vercel.com/font)
- Icons and emojis for enhanced user experience

---

**Happy Typing! 🎯** Test your speed, improve your accuracy, and have fun with this interactive typing experience!