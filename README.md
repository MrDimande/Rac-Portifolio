# Rabeca Comé Portfolio

A futuristic and elegant web portfolio built with Next.js, React, TailwindCSS, and Framer Motion.

![Portfolio Preview](./public/og-image.jpg)

## 🌟 Features

- **Glassmorphism Design**: Modern glass-like UI elements with backdrop blur effects
- **Smooth Animations**: Beautiful page transitions and scroll animations powered by Framer Motion
- **Responsive Layout**: Fully responsive design that works on all devices
- **Performance Optimized**: Built with Next.js for optimal performance
- **Interactive Elements**: Hover effects, animated badges, and dynamic content
- **Neon Theme**: Futuristic neon accents with gradient glows
- **Particle Effects**: Ambient floating particles for enhanced visual appeal

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/rabeca-portfolio.git
cd rabeca-portfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
rabeca-portfolio/
├── public/                 # Static assets
│   ├── favicon.ico
│   └── og-image.jpg
├── src/
│   ├── components/         # React components
│   │   ├── AboutMe.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Expertise.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroSection.jsx
│   │   ├── Languages.jsx
│   │   ├── Particles.jsx
│   │   ├── Skills.jsx
│   │   └── index.js
│   ├── pages/              # Next.js pages
│   │   ├── _app.jsx
│   │   ├── _document.jsx
│   │   └── index.jsx
│   ├── styles/             # Global styles
│   │   └── globals.css
│   └── utils/              # Utility functions
│       └── animations.js
├── tailwind.config.js      # Tailwind configuration
├── postcss.config.js       # PostCSS configuration
├── next.config.js          # Next.js configuration
└── package.json
```

## 🎨 Customization

### Colors

Edit the color palette in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    // Your custom primary colors
  },
  accent: {
    cyan: '#22d3ee',
    violet: '#8b5cf6',
    rose: '#fb7185',
  },
}
```

### Animations

Customize animations in `src/utils/animations.js`. Available animation variants include:
- `fadeIn`, `fadeInUp`, `fadeInDown`, `fadeInLeft`, `fadeInRight`
- `scaleIn`, `scaleInRotate`
- `staggerContainer`, `staggerItem`
- `glowPulse`, `floatAnimation`
- And more...

### Content

Update personal information in each component:
- `HeroSection.jsx` - Name, title, and introduction
- `AboutMe.jsx` - Biography and highlights
- `Experience.jsx` - Work history
- `Education.jsx` - Academic background
- `Skills.jsx` - Technical proficiencies
- `Contact.jsx` - Contact information

## 🔧 Optimizations

### Performance Tips

1. **Image Optimization**: Use Next.js `<Image>` component for automatic optimization
2. **Font Loading**: Fonts are preconnected in `_document.jsx`
3. **CSS**: Tailwind purges unused styles in production
4. **Lazy Loading**: Components animate on scroll using `useInView`

### SEO

- Meta tags are configured in `_document.jsx`
- Open Graph tags for social sharing
- Semantic HTML structure

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy with one click

### Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Create new site from Git
4. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Deploy

### Manual Build

```bash
# Build for production
npm run build

# Start production server
npm run start
```

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [TailwindCSS](https://tailwindcss.com/) - Utility-first CSS
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Lucide Icons](https://lucide.dev/) - Icon library

---

Made with ❤️ by mr. Dimande
