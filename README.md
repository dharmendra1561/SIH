# CMLRE Marine Research Platform

A modern, interactive web platform for the Centre for Marine Living Resources and Ecology (CMLRE), featuring AI-powered marine data visualization, species taxonomy, and environmental DNA analysis.

## 🌊 Features

### Core Functionality
- **Landing Page**: Marine-inspired hero section with animated ocean elements
- **Datasets Explorer**: Interactive cards for oceanographic, taxonomy, otoliths, and eDNA datasets
- **Visualization Dashboard**: Real-time charts, maps, and marine data analytics
- **Species Taxonomy**: Comprehensive marine species database with search and filtering
- **eDNA Analysis**: Upload and analyze environmental DNA samples
- **About & Contact**: Information about CMLRE and contact forms

### Design Features
- **Marine Theme**: Ocean waves, coral-inspired colors, blue-green gradients
- **Responsive Design**: Mobile-first approach with seamless desktop experience
- **Dark/Light Mode**: Theme switching with user preference persistence
- **Smooth Animations**: Framer Motion powered transitions and micro-interactions
- **Accessibility**: WCAG compliant design with keyboard navigation support

### Technical Features
- **Modern Framework**: Built with Next.js 15 and React 18
- **Styling**: TailwindCSS with custom marine color palette
- **Charts**: Interactive visualizations using Recharts
- **Animations**: Framer Motion for smooth transitions
- **TypeScript**: Full type safety throughout the application
- **Performance**: Optimized with Next.js app router and Turbopack

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS v4
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React
- **Theme**: next-themes
- **Build Tool**: Turbopack

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cmlre-platform
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── about/             # About page
│   ├── contact/           # Contact page  
│   ├── dashboard/         # Data visualization dashboard
│   ├── datasets/          # Datasets explorer
│   ├── edna/             # eDNA analysis module
│   ├── taxonomy/         # Species taxonomy explorer
│   ├── layout.tsx        # Root layout with navigation
│   ├── page.tsx          # Landing page
│   └── not-found.tsx     # 404 error page
├── components/            # Reusable React components
│   ├── charts/           # Chart components (Recharts)
│   ├── ui/               # UI utility components
│   ├── navigation.tsx    # Main navigation bar
│   ├── footer.tsx        # Site footer
│   └── theme-provider.tsx # Theme context provider
└── lib/                  # Utility functions
    └── utils.ts          # Common utilities
```

## 🎨 Design System

### Color Palette
- **Ocean Blue**: `#0369a1` - Primary ocean theme
- **Ocean Light**: `#0ea5e9` - Lighter ocean variant  
- **Seaweed**: `#059669` - Marine vegetation green
- **Coral**: `#f97316` - Coral reef orange
- **Pearl**: `#f8fafc` - Light neutral
- **Deep Sea**: `#1e293b` - Dark depths

### Typography
- **Font**: Inter (system font fallback)
- **Heading Scale**: 4xl to 7xl for hero sections
- **Body**: Base to lg for content
- **Micro**: xs to sm for metadata

### Animations
- **Duration**: 300ms for interactions, 600ms for page transitions
- **Easing**: ease-in-out for natural motion
- **Hover Effects**: Scale, translate, and color transitions
- **Loading States**: Pulse and fade animations

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for environment-specific configuration:

```env
NEXT_PUBLIC_API_URL=your_api_endpoint
NEXT_PUBLIC_MAPS_API_KEY=your_maps_api_key
```

### Tailwind Configuration
The custom marine theme is configured in `src/app/globals.css` with CSS custom properties for consistent theming.

## 🌍 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📱 Mobile Support

Fully responsive design with mobile-first approach:
- Touch-friendly interactions
- Optimized typography scaling
- Collapsible navigation
- Responsive charts and tables

## 🔒 Security

- XSS prevention with Next.js built-in protection
- CSRF protection for forms
- Content Security Policy headers
- Secure HTTP headers configuration

## 🚀 Performance

- Server-side rendering with Next.js
- Image optimization with next/image
- Code splitting and lazy loading
- Turbopack for fast development builds
- Bundle analysis and optimization

## 📊 Analytics

Ready for integration with:
- Google Analytics
- Plausible Analytics  
- Custom analytics solutions

## 🧪 Testing

Framework ready for:
- Jest for unit testing
- Cypress for E2E testing
- React Testing Library for component testing

## 📝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- CMLRE team for domain expertise and requirements
- Marine research community for inspiration
- Open source contributors for the amazing tools and libraries

## 📞 Support

For support and questions:
- Email: info@cmlre.gov.in
- Documentation: [Project Wiki]
- Issues: [GitHub Issues]

---

**CMLRE Marine Research Platform** - Advancing ocean science through innovative data visualization and analysis tools.