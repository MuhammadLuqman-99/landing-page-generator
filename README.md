# 🚀 Landing Page Generator

<div align="center">

![Status](https://img.shields.io/badge/Status-Active-success?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-14.0-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18.2-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)

**Create Stunning Landing Pages in Minutes - No Coding Required!**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/MuhammadLuqman-99/landing-page-generator)

[Live Demo](#) | [Documentation](#features) | [Report Bug](https://github.com/MuhammadLuqman-99/landing-page-generator/issues)

</div>

---

## ✨ Features

### 🎨 **Professional Templates**
- 3+ Pre-designed templates (SaaS, Agency, E-commerce)
- Modern, conversion-optimized layouts
- Mobile-first responsive design
- Industry-specific themes

### 🎯 **Easy Customization**
- **Color Picker** - Change all colors instantly
- **Live Preview** - See changes in real-time
- **Preset Themes** - Quick color schemes
- **Responsive Preview** - Desktop, Tablet, Mobile views

### 💾 **Export & Deploy**
- **HTML Export** - Download clean HTML/CSS code
- **One-Click Deploy** - Deploy to Vercel instantly
- **Copy Code** - Ready-to-use code
- **Production Ready** - Optimized for performance

### 📊 **Built-in Sections**
- Hero with CTA
- Features Grid
- Pricing Tables
- Testimonials
- Call-to-Action
- Footer

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18.0 or higher
- npm or yarn

### Installation

1. **Clone repository**
   ```bash
   git clone https://github.com/MuhammadLuqman-99/landing-page-generator.git
   cd landing-page-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open browser**
   ```
   http://localhost:3000
   ```

---

## 🎯 How to Use

### Step 1: Choose a Template
- Browse template gallery
- Filter by category (SaaS, Agency, E-commerce)
- Click "Use This Template"

### Step 2: Customize
- **Colors**: Click "Colors" button to change theme
- **Preview**: Switch between Desktop/Tablet/Mobile views
- **Content**: Edit text directly (coming soon)

### Step 3: Export
- Click "Export HTML" to download
- Get clean, production-ready code
- Use anywhere - no dependencies!

---

## 📁 Project Structure

```
landing-page-generator/
├── src/
│   ├── components/
│   │   ├── TemplateGallery.tsx   # Template selection
│   │   ├── Editor.tsx             # Main editor
│   │   ├── Preview.tsx            # Live preview
│   │   └── ColorPicker.tsx        # Color customization
│   ├── templates/
│   │   └── templates.ts           # Template library
│   ├── pages/
│   │   ├── index.tsx              # Home page
│   │   └── _app.tsx               # App wrapper
│   └── styles/
│       └── globals.css            # Global styles
├── public/                        # Static assets
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🎨 Templates

### 1. Modern SaaS
Perfect for SaaS products, tech startups
- Hero with gradient
- Feature cards
- Pricing table (3 tiers)
- CTA section

### 2. Creative Agency
Ideal for design agencies, creative studios
- Bold typography
- Service showcase
- Testimonials
- Dark theme option

### 3. Minimal E-commerce
Great for online stores, products
- Clean design
- Feature highlights
- Trust badges
- Simple CTA

---

## 💡 Use Cases

### For Digital Marketers
- Quick campaign landing pages
- A/B testing variations
- Client presentations
- Lead generation pages

### For Developers
- Rapid prototyping
- Client projects
- Portfolio pieces
- Template library

### For Businesses
- Product launches
- Event pages
- Service offerings
- Lead capture

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) - React framework with SSR
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Type-safe development
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **Export**: [html-to-image](https://github.com/bubkoo/html-to-image) - HTML export

---

## 🎯 Features Roadmap

### Phase 1 (Current)
- [x] Template gallery
- [x] Color customization
- [x] Responsive preview
- [x] HTML export

### Phase 2 (Next)
- [ ] Text editing
- [ ] Image upload
- [ ] Section reordering
- [ ] More templates (10+)

### Phase 3 (Future)
- [ ] Drag & drop builder
- [ ] Form builder
- [ ] Analytics integration
- [ ] Custom domains
- [ ] A/B testing

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy**
   - Click "Deploy with Vercel" button above
   - Or go to [vercel.com/new](https://vercel.com/new)
   - Import your repository
   - Click "Deploy"

3. **Done!** Your site will be live in ~2 minutes

---

## 📚 Documentation

### Adding New Templates

Edit `src/templates/templates.ts`:

```typescript
{
  id: 'my-template',
  name: 'My Template',
  category: 'Business',
  colors: {
    primary: '#0ea5e9',
    secondary: '#38bdf8',
    accent: '#f59e0b',
    background: '#ffffff',
    text: '#1f2937'
  },
  sections: [
    // Add sections here
  ]
}
```

### Customizing Colors

Templates include:
- `primary` - Main brand color
- `secondary` - Secondary accents
- `accent` - Highlights, buttons
- `background` - Page background
- `text` - Text color

---

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Muhammad Luqman**
- Digital Marketer & Full Stack Developer
- Email: muhammadluqmanjobs@gmail.com
- GitHub: [@MuhammadLuqman-99](https://github.com/MuhammadLuqman-99)
- Facebook: [Muhammadluqman1999](https://www.facebook.com/Muhammadluqman1999)

---

## 🙏 Acknowledgments

- Next.js team for amazing framework
- Tailwind CSS for utility-first CSS
- Vercel for seamless deployment
- React Icons for beautiful icons

---

<div align="center">

**⭐ Star this repository if you find it helpful!**

Made with ❤️ by Muhammad Luqman

</div>
