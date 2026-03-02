# Kripio Admin Dashboard

Beautiful, responsive admin dashboard to view and manage contact form submissions from the Kripio website.

## Features

✨ **Modern UI** - Clean and professional design with gradient backgrounds
📊 **Real-time Stats** - Overview of total, new, read, and replied submissions
🔍 **Search & Filter** - Easily find submissions by name, email, or company
📱 **Responsive** - Works perfectly on desktop, tablet, and mobile
🎨 **Status Management** - Update submission status (new/read/replied) with one click
🗑️ **Delete** - Remove unwanted submissions
🔄 **Live Refresh** - Fetch latest data with refresh button

## Tech Stack

- **React** 18
- **Vite** 6
- **Vanilla CSS** with modern animations
- **RESTful API** integration

## Live Demo

🔗 **Production URL**: https://admin-dashboard-xi-gold-72.vercel.app

## API Integration

- **Backend API**: https://backend-umber-delta-34.vercel.app
- **Endpoints Used**:
  - `GET /api/contact` - Fetch all submissions
  - `PATCH /api/contact/:id/status` - Update submission status
  - `DELETE /api/contact/:id` - Delete submission

## Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

The app will run on `http://localhost:3000`

## Environment Variables

Create a `.env` file:

```env
VITE_API_URL=https://backend-umber-delta-34.vercel.app
```

## Build for Production

```bash
npm run build
npm run preview
```

## Deployment

### Vercel (Recommended)

```bash
vercel
```

Set environment variable in Vercel:
- `VITE_API_URL` = `https://backend-umber-delta-34.vercel.app`

## Project Structure

```
admin-dashboard/
├── src/
│   ├── App.jsx          # Main dashboard component
│   ├── App.css          # Styles
│   └── main.jsx         # Entry point
├── index.html
├── package.json
├── vite.config.js
└── vercel.json
```

## Features Breakdown

### Dashboard Stats
- Total submissions count
- New submissions (green)
- Read submissions (orange)
- Replied submissions (blue)

### Filtering
- Filter by status: All, New, Read, Replied
- Search by name, email, or company name
- Real-time filtering as you type

### Submission Cards
Each card displays:
- Full name and status badge
- Submission date/time
- Email (clickable mailto link)
- Phone number
- Company name
- Build type (Web Dev, App Dev, etc.)
- Budget range
- Timeline
- Project details

### Actions
- Change status via dropdown
- Delete submission with confirmation
- Refresh to fetch latest data

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

All rights reserved.
