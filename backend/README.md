# Kripio Backend API

Backend API for Kripio website contact form and team management.

## Features

- Contact form submission handling
- MongoDB database integration
- Rate limiting and security measures
- File upload support (images)
- CORS enabled for all origins
- Input validation and sanitization

## Tech Stack

- **Node.js** with Express
- **MongoDB** with Mongoose
- **Security**: Helmet, CORS, Rate Limiting
- **Validation**: express-validator
- **File Uploads**: Multer

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file in the backend directory:

```env
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/kripio
PORT=5000
NODE_ENV=production
```

## Running the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

### Health Check
- `GET /` - Check if API is running

### Contact Submissions
- `POST /api/contact` - Submit a contact form
- `GET /api/contact` - Get all submissions (admin)
- `PATCH /api/contact/:id/status` - Update submission status
- `DELETE /api/contact/:id` - Delete a submission

## Deployment

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Set environment variables in Vercel dashboard

### Other Platforms (Heroku, Railway, Render, etc.)
1. Set environment variables
2. Deploy using platform-specific commands
3. Ensure MongoDB URI is accessible from deployment

## Security Features

- Helmet for security headers
- CORS configured to allow all origins
- Rate limiting (100 requests per 15 minutes globally)
- Contact form rate limiting (10 submissions per hour)
- Input validation and sanitization
- File size limits (5MB)

## Database Schema

### ContactSubmission
- fullName (required)
- email (required)
- countryCode
- phone
- company
- buildType
- budget
- timeline
- details (required)
- status (new/read/replied)

## Notes

- The server automatically creates an `uploads` directory for file uploads
- MongoDB connection is required for the server to start
- All origins are allowed in CORS configuration
