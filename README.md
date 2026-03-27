# TechFest 3.0 - Robotic Edition

A high-end full-stack technical fest website with fluid and aesthetic robotic UI design.

## 🚀 Features

### Frontend (React + TypeScript + Vite)
- **Modern UI/UX**: Robotic-themed design with neon colors and glassmorphism effects
- **Responsive Design**: Fully responsive across all devices
- **Animations**: Smooth Framer Motion animations throughout
- **Component Library**: Reusable UI components built with Radix UI and Tailwind CSS
- **State Management**: Custom hooks for authentication and data management

### Backend (Node.js + Express + MongoDB)
- **RESTful API**: Complete API with authentication and authorization
- **Security**: JWT authentication, bcrypt password hashing, rate limiting
- **Data Validation**: Input validation and sanitization
- **Error Handling**: Comprehensive error handling middleware
- **CORS & Security**: Helmet security headers and CORS configuration

### Key Pages & Features
- **Dashboard**: Main landing page with event stats and featured events
- **Events**: Comprehensive event listing with filtering and search
- **Timeline**: Day-by-day schedule visualization
- **Authentication**: Login/Register with form validation
- **User Management**: Profile management and event registration

## 🛠 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and build
- **Tailwind CSS** for styling with custom robotic theme
- **Framer Motion** for animations
- **React Router** for navigation
- **Lucide React** for icons
- **Radix UI** for accessible components

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Helmet** for security headers
- **CORS** for cross-origin requests
- **Express Rate Limit** for API protection

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)

### Backend Setup
```bash
cd techfest-website/backend

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Update .env with your configuration
# MONGODB_URI=mongodb://localhost:27017/techfest
# JWT_SECRET=your-secret-key

# Start development server
npm run dev

# Or start production server
npm start
```

### Frontend Setup
```bash
cd techfest-website/frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000 in your browser
```

## 🏗 Project Structure

```
techfest-website/
├── frontend/                    # React frontend application
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── ui/             # Radix UI components
│   │   │   └── Layout.tsx      # Main layout component
│   │   ├── pages/              # Page components
│   │   │   ├── Dashboard.tsx   # Main dashboard
│   │   │   ├── Events.tsx      # Events listing
│   │   │   ├── Timeline.tsx    # Event timeline
│   │   │   ├── Login.tsx       # Authentication
│   │   │   └── Register.tsx    # User registration
│   │   ├── hooks/              # Custom React hooks
│   │   │   └── useAuth.ts      # Authentication hook
│   │   ├── lib/                # Utility functions
│   │   └── App.tsx             # Main app component
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
├── backend/                     # Express backend API
│   ├── models/                 # Mongoose models
│   │   ├── User.js             # User model
│   │   └── Event.js            # Event model
│   ├── routes/                 # API routes
│   │   ├── auth.js             # Authentication routes
│   │   ├── events.js           # Event routes
│   │   └── users.js            # User routes
│   ├── middleware/             # Custom middleware
│   │   └── auth.js             # Authentication middleware
│   ├── server.js               # Main server file
│   ├── package.json
│   └── .env.example            # Environment variables template
└── README.md                   # This file
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `POST /api/auth/change-password` - Change password

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get event by ID
- `POST /api/events` - Create event (admin)
- `PUT /api/events/:id` - Update event (admin)
- `DELETE /api/events/:id` - Delete event (admin)

### Users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user (admin)

## 🎨 Design System

### Color Palette
- **Primary**: `#00f2fe` (Cyan/Neon Blue)
- **Secondary**: `#0575e6` (Deep Blue)
- **Dark**: `#0b0d17` (Space Black)
- **Glass**: `rgba(255, 255, 255, 0.1)` (Glassmorphism)
- **Neon**: `#00ff88` (Lime Green)

### Typography
- **Font Family**: Segoe UI, Roboto, system fonts
- **Font Weights**: 400, 500, 600, 700
- **Text Sizes**: Responsive scaling

### Animations
- **Floating**: Gentle up/down movement
- **Glow**: Neon glow effects
- **Robotic**: Mechanical movement animations
- **Transitions**: Smooth state changes

## 🚀 Deployment

### Frontend Deployment
The frontend is built with Vite and can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Backend Deployment
The backend can be deployed to:
- Heroku
- AWS
- DigitalOcean
- Any Node.js hosting service

### Environment Variables
```env
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://your-frontend-url.com
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/techfest
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d
```

## 🤖 Robotic UI Features

### Visual Effects
- **Neon Glow**: CSS box-shadow animations
- **Glassmorphism**: Frosted glass effects
- **Floating Elements**: Subtle bobbing animations
- **Robotic Typography**: Monospace fonts for tech feel
- **Circuit Patterns**: Background SVG patterns

### Interactive Elements
- **Hover Effects**: Neon glow on hover
- **Click Animations**: Mechanical button presses
- **Loading States**: Animated spinners with robotic theme
- **Transitions**: Smooth state changes

## 📱 Responsive Design

The website is fully responsive and works on:
- **Desktop**: Full feature set with grid layouts
- **Tablet**: Adapted layouts with touch-friendly controls
- **Mobile**: Optimized single-column layouts

## 🔒 Security Features

### Frontend
- Input validation and sanitization
- Secure form handling
- Protected routes

### Backend
- JWT authentication
- Password hashing with bcrypt
- Rate limiting
- CORS configuration
- Helmet security headers
- Input validation

## 🧪 Testing

### Frontend Testing
```bash
# Run tests (when implemented)
npm test
```

### Backend Testing
```bash
# Run tests (when implemented)
npm test
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with React, Express, and MongoDB
- UI components from Radix UI
- Icons from Lucide React
- Animations with Framer Motion
- Styling with Tailwind CSS

## 📞 Support

For support, email techfest@example.com or create an issue on GitHub.

---

**TechFest 3.0** - Where Innovation Meets Robotics 🤖✨