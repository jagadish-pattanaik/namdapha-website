# 🌲 Namdapha House Website - IIT Madras

> **A magical forest journey awaits!** Welcome to the official website of Namdapha House, featuring an immersive jungle-themed experience with top-notch UI/UX design.

[![Next.js](https://img.shields.io/badge/Next.js-15.4.5-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.1.0-blue)](https://reactjs.org/)
[![Firebase](https://img.shields.io/badge/Firebase-10.7.1-orange)](https://firebase.google.com/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-10.16.16-pink)](https://www.framer.com/motion/)

## 🎨 Design Philosophy

**Namdapha House** represents a unique journey through an enchanted forest, where every scroll takes you deeper into a magical world. Our design combines:

- **🌙 Dark Theme** throughout the entire experience
- **🦋 Butterfly Transitions** between pages for seamless navigation
- **🌳 Parallax Forest** scrolling that immerses users in nature
- **🎨 Purple Gradient Brand** colors from our house logo
- **📱 Mobile-First** responsive design

### Brand Colors
- **Primary Dark**: `#2F0046` - Deep purple from logo center
- **Medium Purple**: `#48006B` - Balanced brand color  
- **Light Purple**: `#C999E1` - Accent color from logo edges

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- Firebase account for database setup

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd namdapha-web-iitm

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
# Add your Firebase configuration to .env.local

# Start development server
npm run dev
```

Visit `http://localhost:3000` to see the website in action!

## 📐 Site Architecture

### 🏠 Pages Structure
```
├── Home (/) - Hero section with forest journey preview
├── House Council (/house-council) - UHC & RC leadership
├── Teams (/teams) - Web-ops, PR, Outreach, Multimedia
├── House Clubs (/house-clubs) - Club details & membership
├── House Events (/house-events) - Past & upcoming events
├── Resource Hub (/resource-hub) - Notes, papers, resources
└── Join Us (/join-us) - House verification & contact
```

### 🎭 Key Features (Planned)
- **Interactive Group Photo** - Cartoon faces reveal real photos on hover
- **Parallax Forest Road** - Trees move toward you as you scroll deeper
- **Sleeping Tiger Footer** - Majestic conclusion to the forest journey
- **Smooth Animations** - Every interaction feels magical and smooth
- **Responsive Experience** - Beautiful on all devices

## 🛠️ Tech Stack

### Core Technologies
- **Framework**: Next.js 15.4.5 (App Router)
- **React**: 19.1.0 with modern hooks
- **Styling**: Plain CSS with CSS Modules
- **Database**: Firebase Firestore
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Fonts**: Inter (body) + Poppins (headings)

### Architecture Highlights
- **🗄️ Firebase Integration** - Complete Firestore setup with type-safe operations
- **🎨 Design System** - Comprehensive CSS variables and component library
- **📱 Responsive Design** - Mobile-first approach with fluid scaling
- **⚡ Performance First** - Optimized fonts, images, and animations
- **🔧 Developer Experience** - Hot reload, TypeScript-ready, modular structure

## 📁 Project Structure

```
namdapha-web-iitm/
├── src/app/                    # Next.js App Router
│   ├── api/                   # API routes for data operations
│   ├── globals.css           # Design system & global styles
│   ├── layout.js             # Root layout with navbar & transitions
│   └── page.js               # Home page
├── components/                 # React components
│   ├── layout/               # Navigation & layout components
│   ├── animations/           # Page transitions & effects
│   └── ui/                   # Reusable UI components (coming soon)
├── lib/                       # Utility libraries
│   ├── firebase.js           # Firebase configuration
   └── firestore.js          # Database operations
├── constants/                 # App constants
│   └── colors.js             # Brand colors & CSS variables
├── public/                    # Static assets
└── docs/                      # Comprehensive documentation
    ├── PROJECT_OVERVIEW.md   # Complete project vision
    ├── FIREBASE_SCHEMA.md    # Database structure & API design
    ├── DEVELOPMENT_SETUP.md  # Developer onboarding guide
    └── PROGRESS_LOG.md       # Development timeline & achievements
```

## 🎯 Current Status

### ✅ **Phase 1: Foundation (COMPLETED)**
- [x] Firebase integration & database setup
- [x] Design system with Namdapha brand colors
- [x] Responsive navigation with smooth animations
- [x] Beautiful hero section with gradient text
- [x] Butterfly page transition component
- [x] Complete documentation system
- [x] API routes structure planning

### ✅ **Phase 2: Magical Forest Experience (COMPLETED)**
- [x] **3D Forest Path Journey** - Revolutionary perspective scrolling
- [x] **Interactive Group Photo** - Hover reveal with hole effect
- [x] **Sleeping Tiger Footer** - Animated conclusion to forest journey  
- [x] **Multi-layered Parallax** - Depth and atmospheric effects
- [x] **Performance Optimization** - Smooth 60fps animations
- [x] **Mobile Responsiveness** - Perfect scaling on all devices

### 🚧 **Phase 3: Content Pages (Next)**
- [ ] Individual page creation (Council, Teams, Clubs, Events)
- [ ] Firebase data integration
- [ ] Form components for applications
- [ ] Admin dashboard capabilities

## 🔥 Standout Features

### 🌲 **3D Forest Path Experience** ⭐ **NEW!**
Revolutionary 3D scrolling that makes users feel like they're walking down a forest path into the screen. Features multi-layered depth, perspective transforms, and atmospheric effects including floating particles and light rays.

### 🖼️ **Interactive Group Photo** ⭐ **NEW!** 
Unique hover reveal system where a cartoon team photo transforms to show real faces through a movable "hole" that follows your mouse cursor. Ready for your team photos!

### 🐅 **Animated Sleeping Tiger Footer** ⭐ **NEW!**
Beautiful conclusion to the forest journey featuring a CSS-animated sleeping tiger with breathing effects, floating sleep particles, and multi-layered forest environment.

### 🦋 **Butterfly Page Transitions**
Magical white butterfly flies diagonally across screen during page navigation, creating seamless transitions between sections.

### 🎨 **Stunning Visual Design**
- Massive gradient NAMDAPHA text in hero section
- Purple brand theme with dark mode throughout  
- Smooth animations powered by Framer Motion
- Professional card designs with glassmorphism effects
- Industry-level CSS 3D transformations

### ⚡ **Performance Excellence**
- Smooth 60fps animations on all devices
- GPU-accelerated transforms for optimal performance
- Mobile-first responsive design that scales perfectly
- Efficient scroll listeners and optimized rendering
- Clean, maintainable React architecture

## 📚 Documentation

Our comprehensive documentation includes:

- **[PROJECT_OVERVIEW.md](docs/PROJECT_OVERVIEW.md)** - Complete project vision and requirements
- **[FIREBASE_SCHEMA.md](docs/FIREBASE_SCHEMA.md)** - Database structure and API design
- **[DEVELOPMENT_SETUP.md](docs/DEVELOPMENT_SETUP.md)** - Developer onboarding guide
- **[PROGRESS_LOG.md](docs/PROGRESS_LOG.md)** - Development timeline and achievements

## 🤝 Contributing

1. Review the documentation in the `/docs` folder
2. Follow the setup guide in `DEVELOPMENT_SETUP.md`
3. Check the Firebase schema before making database changes
4. Maintain the established design system and component patterns
5. Test responsiveness on multiple device sizes

## 🌟 Future Enhancements

- **Admin Dashboard** - Content management system
- **Real-time Updates** - Live event updates and notifications
- **Advanced Animations** - More complex scroll-triggered animations
- **Progressive Web App** - Offline functionality and app-like experience
- **Accessibility Improvements** - Enhanced screen reader support

## 📞 Support

For development questions or support:
- Check the documentation in `/docs`
- Review component patterns in existing code
- Test Firebase connection using the guide
- Reach out to the Namdapha Web Team

---

**Built with ❤️ by Namdapha House Web Team**

*"Enter the forest, discover the magic, become part of the journey."* 🌲🦋