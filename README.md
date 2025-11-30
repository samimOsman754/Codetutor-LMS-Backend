# CodeTutor LMS Backend Server

This is the backend server for the CodeTutor Learning Management System (LMS) project. It provides the API endpoints and business logic for managing courses, users, enrollments, and other LMS features.

## Tech Stack

- Node.js
- Express.js
- TypeScript
- MongoDB
- Redis (for caching)
- Cloudinary (for media storage)

## Prerequisites

Before running this project, make sure you have:

- Node.js (v16 or higher)
- MongoDB installed and running
- Redis server installed and running
- Cloudinary account for media storage

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd backend-server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory with the following variables:
   ```env
   PORT=8000
   MONGODB_URI=your_mongodb_uri
   JWT_SECRET=your_jwt_secret
   REDIS_URL=your_redis_url
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   # Enable Claude Haiku model for AI features (default: enabled)
   CLAUDE_HAIKU_ENABLED=true
   # Model identifier to use for Claude Haiku
   CLAUDE_HAIKU_MODEL=claude-haiku-4.5
   ```

## Development

To start the development server:

```bash
npm run dev
```

The server will start on the port specified in your `.env` file (default: 8000).

## Build

To build the project:

```bash
npm run build
```

The compiled files will be in the `dist` directory.

## Project Structure

```
src/
├── config/          # Configuration files
├── middlewares/     # Custom middleware functions
├── modules/         # Feature modules (users, courses, etc.)
├── utils/          # Utility functions and helpers
├── app.ts          # Express app setup
└── server.ts       # Server entry point
```

## API Modules

- Users: Authentication and user management
- Courses: Course CRUD and management
- Chapters: Course chapter management
- Lectures: Video lecture management
- Enrollments: Course enrollment handling
- Reviews: Course review system
- Discussions: Course discussion forum
- Quizzes: Assessment system
- Certificates: Course completion certificates
- Notifications: User notification system

## Scripts

- `npm run dev`: Start development server with hot reload
- `npm run build`: Build the project
- `npm start`: Start production server
- `npm run lint`: Run ESLint
- `npm test`: Run tests

## Contributing

1. Create a new branch for your feature
2. Make your changes
3. Submit a pull request

## License

[MIT License](LICENSE)
# Codetutor-LMS-Backend
