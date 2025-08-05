# Development Setup Guide - Namdapha House Website

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- Git installed
- Firebase account (for database setup)

### 1. Clone and Install

```bash
git clone <repository-url>
cd namdapha-web-iitm
npm install
```

### 2. Firebase Setup

1. **Create Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project named "namdapha-house"
   - Enable Firestore Database
   - Enable Storage (for file uploads)

2. **Get Configuration**
   - Go to Project Settings > General
   - Scroll to "Your apps" section
   - Click "Web" icon to create web app
   - Copy the configuration object

3. **Environment Variables**
   - Copy `.env.example` to `.env.local`
   - Replace placeholder values with your Firebase config:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your-actual-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your-measurement-id
```

### 3. Firestore Database Setup

1. **Database Rules** (Go to Firestore Database > Rules):
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read access to all authenticated users
    match /{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

2. **Create Initial Collections**
   - The app will create collections automatically when data is added
   - Or manually create collections: `houseCouncil`, `teams`, `clubs`, `events`, `resources`, `applications`, `content`

### 4. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see the website.

## 📁 Project Structure

```
namdapha-web-iitm/
├── src/
│   ├── app/                     # Next.js App Router
│   │   ├── (pages)/            # Route groups for pages
│   │   ├── api/                # API routes
│   │   ├── globals.css         # Global styles
│   │   ├── layout.js           # Root layout
│   │   └── page.js             # Home page
├── components/                  # React components
│   ├── layout/                 # Layout components
│   ├── ui/                     # UI components
│   ├── animations/             # Animation components
│   └── forms/                  # Form components
├── lib/                        # Utility libraries
│   ├── firebase.js             # Firebase config
│   ├── firestore.js            # Database operations
│   └── utils.js                # Helper functions
├── constants/                   # App constants
│   ├── colors.js               # Brand colors
│   └── config.js               # App configuration
├── public/                     # Static assets
│   ├── images/                 # Images
│   └── icons/                  # Icons
└── docs/                       # Documentation
```

## 🎨 Design System

### Colors
- **Primary**: `#2F0046` (Dark Purple)
- **Secondary**: `#48006B` (Medium Purple)
- **Accent**: `#C999E1` (Light Purple)
- **Background**: `#0a0a0a` (Dark)

### Typography
- **Primary Font**: Inter (body text)
- **Display Font**: Poppins (headings)

### Components
- All components follow the design system
- Use CSS modules for styling
- Responsive design with mobile-first approach

## 🛠️ Development Workflow

### 1. Creating New Pages
```bash
# Create new page directory
mkdir src/app/new-page
touch src/app/new-page/page.js
```

### 2. Adding Components
```bash
# Create component directory
mkdir components/ui/new-component
touch components/ui/new-component/NewComponent.js
touch components/ui/new-component/NewComponent.module.css
```

### 3. API Routes
```bash
# Create API route
mkdir src/app/api/new-endpoint
touch src/app/api/new-endpoint/route.js
```

### 4. Database Operations
- Use functions from `lib/firestore.js`
- Follow the schema in `docs/FIREBASE_SCHEMA.md`
- Always handle errors appropriately

## 🧪 Testing Database Connection

Create a test file to verify Firebase connection:

```javascript
// test-firebase.js
import { db } from './lib/firebase';
import { collection, addDoc } from 'firebase/firestore';

const testConnection = async () => {
  try {
    const docRef = await addDoc(collection(db, 'test'), {
      message: 'Hello from Namdapha House!',
      timestamp: new Date()
    });
    console.log('✅ Firebase connected! Document ID:', docRef.id);
  } catch (error) {
    console.error('❌ Firebase connection failed:', error);
  }
};

testConnection();
```

Run: `node test-firebase.js`

## 📱 Responsive Breakpoints

```css
/* Mobile First Approach */
/* Default: Mobile (320px+) */

@media (min-width: 640px) {
  /* sm: Small tablets */
}

@media (min-width: 768px) {
  /* md: Tablets */
}

@media (min-width: 1024px) {
  /* lg: Small desktops */
}

@media (min-width: 1280px) {
  /* xl: Large desktops */
}
```

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on every push

### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

## 🔧 Common Issues & Solutions

### Issue: Firebase Connection Failed
- **Solution**: Check environment variables in `.env.local`
- Ensure Firebase project is properly configured
- Verify Firestore is enabled

### Issue: Module Not Found
- **Solution**: Check import paths (use relative paths)
- Ensure all dependencies are installed: `npm install`

### Issue: Styles Not Loading
- **Solution**: Check CSS module naming conventions
- Ensure proper import statements for CSS modules

### Issue: API Route Not Working
- **Solution**: Check file naming (must be `route.js`)
- Verify HTTP method exports (GET, POST, etc.)
- Check request/response formatting

## 📞 Support

For development support:
- Check existing documentation in `/docs` folder
- Review Firebase documentation
- Check Next.js documentation
- Ask team members for help

---

**Happy Coding! 🦋**