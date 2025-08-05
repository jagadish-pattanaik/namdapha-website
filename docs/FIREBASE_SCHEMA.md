# Firebase Database Schema - Namdapha House

## 🗄️ Collections Structure

### 1. `houseCouncil`
**Purpose**: Store information about UHC and RC positions

```javascript
// Document ID: 'uhc' or 'rc'
{
  id: string,
  position: 'UHC' | 'RC',
  name: string,
  email: string,
  phone: string,
  year: string,
  department: string,
  bio: string,
  profileImage: string, // URL to image
  achievements: string[],
  responsibilities: string[],
  socialLinks: {
    linkedin: string,
    instagram: string,
    github: string
  },
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### 2. `teams`
**Purpose**: Store team information and members

```javascript
// Document ID: 'web-ops', 'pr', 'outreach', 'multimedia'
{
  id: string,
  name: string, // 'Web-ops', 'PR', 'Outreach', 'Multimedia'
  description: string,
  teamLead: {
    name: string,
    email: string,
    profileImage: string
  },
  members: [
    {
      name: string,
      email: string,
      role: string,
      year: string,
      department: string,
      profileImage: string,
      skills: string[],
      joinedAt: timestamp
    }
  ],
  achievements: string[],
  currentProjects: string[],
  recruitmentOpen: boolean,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### 3. `clubs`
**Purpose**: Store house club information

```javascript
// Document ID: auto-generated or club slug
{
  id: string,
  name: string,
  description: string,
  category: string, // 'sports', 'cultural', 'technical', 'social'
  clubLead: {
    name: string,
    email: string,
    phone: string,
    profileImage: string
  },
  members: [
    {
      name: string,
      email: string,
      year: string,
      department: string,
      joinedAt: timestamp
    }
  ],
  events: string[], // References to event IDs
  meetingSchedule: {
    day: string,
    time: string,
    location: string
  },
  membershipRequirements: string[],
  isActive: boolean,
  socialLinks: {
    instagram: string,
    whatsapp: string
  },
  images: string[], // Club photos
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### 4. `events`
**Purpose**: Store past and upcoming events

```javascript
// Document ID: auto-generated
{
  id: string,
  title: string,
  description: string,
  type: 'past' | 'upcoming',
  category: string, // 'sports', 'cultural', 'technical', 'social', 'academic'
  date: timestamp,
  endDate: timestamp, // for multi-day events
  location: string,
  organizer: {
    type: 'house' | 'club' | 'team',
    name: string,
    id: string // reference to club/team
  },
  participants: number,
  maxParticipants: number,
  registrationOpen: boolean,
  registrationDeadline: timestamp,
  images: string[], // Event photos
  highlights: string[],
  results: string[], // For completed events
  prizes: [
    {
      position: string,
      winner: string,
      prize: string
    }
  ],
  tags: string[],
  featured: boolean, // For homepage display
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### 5. `resources`
**Purpose**: Store academic and useful resources

```javascript
// Document ID: auto-generated
{
  id: string,
  title: string,
  description: string,
  type: 'notes' | 'research-paper' | 'book' | 'github' | 'link',
  category: string, // subject or topic
  semester: number,
  subject: string,
  fileUrl: string, // For downloadable resources
  externalUrl: string, // For external links
  author: {
    name: string,
    email: string,
    year: string
  },
  uploadedBy: {
    name: string,
    email: string,
    role: string // 'member', 'team', 'council'
  },
  tags: string[],
  downloads: number,
  rating: number,
  reviews: [
    {
      reviewer: string,
      rating: number,
      comment: string,
      date: timestamp
    }
  ],
  verified: boolean, // Quality check
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### 6. `applications`
**Purpose**: Store house verification/joining applications

```javascript
// Document ID: auto-generated
{
  id: string,
  applicantInfo: {
    name: string,
    email: string,
    phone: string,
    rollNumber: string,
    year: number,
    department: string,
    roomNumber: string,
    hostel: string
  },
  applicationData: {
    whyJoinHouse: string,
    interests: string[],
    skills: string[],
    previousExperience: string,
    availability: string,
    preferredTeams: string[], // clubs/teams they want to join
  },
  status: 'pending' | 'approved' | 'rejected' | 'under-review',
  reviewedBy: {
    name: string,
    role: string,
    comments: string
  },
  submittedAt: timestamp,
  reviewedAt: timestamp,
  documents: string[], // URLs to uploaded documents
  priority: number, // For sorting applications
}
```

### 7. `content`
**Purpose**: Store dynamic content for the website

```javascript
// Document ID: content type (e.g., 'home-hero', 'about-us', 'history')
{
  id: string,
  type: string, // 'hero', 'about', 'history', 'vision', 'legacy'
  title: string,
  content: string, // Main content/description
  sections: [
    {
      heading: string,
      text: string,
      images: string[],
      order: number
    }
  ],
  images: {
    hero: string,
    gallery: string[],
    featured: string
  },
  metadata: {
    author: string,
    lastModified: timestamp,
    version: number
  },
  isPublished: boolean,
  displayOrder: number
}
```

### 8. `settings` (Future Admin Use)
**Purpose**: Store website configuration

```javascript
// Document ID: 'general'
{
  siteName: string,
  welcomeMessage: string,
  contactInfo: {
    email: string,
    phone: string,
    address: string
  },
  socialLinks: {
    instagram: string,
    facebook: string,
    linkedin: string
  },
  recruitmentStatus: {
    isOpen: boolean,
    deadline: timestamp,
    message: string
  },
  announcments: [
    {
      title: string,
      message: string,
      type: 'info' | 'warning' | 'success',
      isActive: boolean,
      expiresAt: timestamp
    }
  ]
}
```

## 🔗 API Routes Structure

### Planned API Endpoints

```
/api/
├── house-council/
│   ├── route.js (GET all council members)
│   └── [id]/route.js (GET specific member)
├── teams/
│   ├── route.js (GET all teams, POST new member)
│   └── [teamId]/route.js (GET, PUT, DELETE team)
├── clubs/
│   ├── route.js (GET all clubs, POST new club)
│   └── [clubId]/route.js (GET, PUT, DELETE club)
├── events/
│   ├── route.js (GET all events, POST new event)
│   ├── past/route.js (GET past events)
│   ├── upcoming/route.js (GET upcoming events)
│   └── [eventId]/route.js (GET, PUT, DELETE event)
├── resources/
│   ├── route.js (GET all resources, POST new resource)
│   ├── [category]/route.js (GET by category)
│   └── [id]/route.js (GET, PUT, DELETE resource)
├── applications/
│   ├── route.js (GET all applications, POST new application)
│   └── [id]/route.js (GET, PUT application status)
└── content/
    ├── route.js (GET all content)
    └── [type]/route.js (GET, PUT content by type)
```

## 🔒 Security Rules (Firebase)

```javascript
// Basic security rules structure
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Public read access for most content
    match /{document=**} {
      allow read: if true;
      allow write: if request.auth != null; // Authenticated users only
    }
    
    // Applications - users can only edit their own
    match /applications/{applicationId} {
      allow read, write: if request.auth != null && 
        request.auth.token.email == resource.data.applicantInfo.email;
    }
  }
}
```

---
*This schema will evolve as we implement features and gather requirements.*