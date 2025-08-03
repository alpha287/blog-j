
# Personal Blog Engine

A full-stack blog application built with React, TypeScript, Express, and MongoDB. Features a modern admin panel for content management and a responsive frontend for blog readers.

## Features

### Frontend
- 🏠 Modern, responsive homepage with featured posts
- 📝 Blog listing with search and filtering
- 📖 Individual blog post pages with view tracking
- 📞 Contact form for visitor inquiries
- 📱 Mobile-friendly design with dark/light theme support

### Admin Panel
- 🔐 Secure admin authentication
- ✍️ Rich text editor for creating and editing posts
- 📊 Dashboard with analytics and statistics
- 📬 Contact submission management
- 🗂️ Post status management (draft/published)
- 📈 View count tracking

### Backend
- 🚀 Express.js REST API
- 🗄️ MongoDB database with Mongoose ODM
- 🔒 Environment-based configuration
- 📝 Zod validation schemas
- 🔄 Real-time updates with hot reload

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Node.js, Express.js, TypeScript
- **Database**: MongoDB with Mongoose
- **Editor**: TinyMCE for rich text editing
- **Build Tool**: Vite
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack Query (React Query)
- **Validation**: Zod

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/            # Utility functions
├── server/                 # Express backend
│   ├── db.ts              # Database models and connection
│   ├── routes.ts          # API route definitions
│   └── index.ts           # Server entry point
├── shared/                 # Shared TypeScript types and schemas
├── posts/                  # Markdown posts (optional)
└── README.md              # This file
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB database
- A Replit account (for deployment)

### Environment Variables

Create a `.env` file in the root directory:

```bash
MONGO_URI=your_mongodb_connection_string
DB_NAME=blogDB
ADMIN_PASSWORD=your_admin_password
```

### Installation and Development

The application runs automatically on Replit. The development server will start on port 5000.

### API Endpoints

#### Public Routes
- `GET /api/posts` - Get all published posts
- `GET /api/posts/:slug` - Get single post by slug
- `POST /api/contact` - Submit contact form

#### Admin Routes
- `POST /api/admin/login` - Admin authentication
- `GET /api/admin/posts` - Get all posts (including drafts)
- `POST /api/posts` - Create new post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/admin/posts/:id` - Delete post
- `GET /api/admin/contact-submissions` - Get contact submissions
- `PATCH /api/admin/contact-submissions/:id/read` - Mark submission as read
- `GET /api/admin/stats` - Get blog statistics

## Admin Panel Usage

1. Navigate to `/admin` in your browser
2. Enter your admin password (set in environment variables)
3. Use the dashboard to:
   - Create and edit blog posts
   - Manage contact submissions
   - View blog statistics
   - Delete posts and submissions

## Database Schema

### Posts Collection
```typescript
{
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  category: string;
  tags: string[];
  status: "draft" | "published";
  imageUrl?: string;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
}
```

### Contact Submissions Collection
```typescript
{
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
}
```

## Deployment

This application is designed to run on Replit. Simply:

1. Import your code to Replit
2. Set up your environment variables in the Secrets tab
3. The application will automatically start

The app will be accessible at your Replit URL on port 5000.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please use the contact form on the website or create an issue in the repository.
