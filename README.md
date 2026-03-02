# Kripio - Pearl

Modern web application built with React + Vite, featuring a professional contact form with backend integration.

## Features

- ⚡️ Built with **React + Vite** for fast development
- 🎨 Modern UI/UX design
- 📝 Contact form with full backend integration
- 🔒 Secure data storage with MongoDB
- 🌐 CORS-enabled API for cross-origin requests
- ✨ Real-time form validation

## Tech Stack

### Frontend
- React 18
- Vite
- CSS3 with custom animations
- Multi-language support

### Backend
- Node.js + Express
- MongoDB with Mongoose
- Deployed on Vercel
- Rate limiting and security features

## Setup Instructions

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=https://backend-umber-delta-34.vercel.app
```

### Development

```bash
# Run frontend dev server
npm run dev

# Run backend dev server (in backend folder)
cd backend
npm run dev
```

### Production Build

```bash
# Build frontend
npm run build

# Preview production build
npm run preview
```

## Contact Form Integration

The contact form in this application is fully integrated with a backend API. When users fill out and submit the form:

1. Data is validated on the client side
2. Sent via POST request to the backend API
3. Stored securely in MongoDB
4. Success/error message displayed to the user

### API Endpoint
- **Production**: `https://backend-umber-delta-34.vercel.app/api/contact`
- **Method**: POST
- **Headers**: `Content-Type: application/json`

### Form Fields
- Full Name (required)
- Email (required)
- Phone Number (optional)
- Company (optional)
- Build Type (dropdown)
- Budget (dropdown)
- Timeline (dropdown)
- Project Details (required)

## Backend API

See [backend/README.md](backend/README.md) for detailed backend documentation.

## Deployment

### Frontend (Vercel)
```bash
vercel
```

### Backend
Already deployed at: https://backend-umber-delta-34.vercel.app

## Project Structure

```
Pearl/
├── src/
│   ├── components/
│   │   ├── ContactForm.jsx     # Contact form with API integration
│   │   ├── HeroSection.jsx
│   │   └── ...
│   ├── pages/
│   ├── context/
│   └── App.jsx
├── backend/
│   ├── server.js               # Express server
│   ├── routes/
│   │   └── contact.js          # Contact API routes
│   ├── models/
│   │   └── ContactSubmission.js
│   └── package.json
├── .env                        # Environment variables (not in git)
├── .env.example                # Example env file
└── package.json
```

## License

All rights reserved.
