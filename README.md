# Skill Exchange Platform

An open-source skill exchange platform where users can share skills they offer and request exchanges with others. Built with React, TypeScript, Tailwind CSS, and Supabase.

## Features
Link : https://skillswap-bjuv.bolt.host/
### Core Functionality
- **No Authentication Required**: Direct access to the main dashboard for all users
- **Add Skills**: Users can add skills they want to share with the community
- **Browse Skills**: View all skills shared by others with search and filter capabilities
- **Request Exchange**: Send skill exchange requests to skill providers
- **Status Tracking**: Track and update request status (pending, accepted, declined)
- **Real-time Updates**: All changes are immediately reflected in the database

### User Interface
- **Clean, Modern Design**: Beautiful gradient-based UI with smooth transitions
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile devices
- **Search & Filter**: Find skills by keyword or filter by category
- **Status Badges**: Visual indicators for request status
- **Interactive Cards**: Hover effects and clear call-to-action buttons

## Project Structure

```
src/
├── components/
│   ├── Dashboard.tsx           # Main dashboard with tabs and search/filter
│   ├── SkillCard.tsx           # Individual skill display card
│   ├── AddSkillModal.tsx       # Modal for adding new skills
│   ├── RequestExchangeModal.tsx # Modal for sending skill requests
│   └── RequestsView.tsx        # View and manage all skill requests
├── lib/
│   ├── supabase.ts             # Supabase client initialization
│   ├── database.types.ts       # TypeScript types for database tables
│   └── skillService.ts         # Database operations and business logic
├── App.tsx                      # Main app component
├── main.tsx                     # App entry point
└── index.css                    # Global styles with Tailwind
```

## Database Schema

### Skills Table
Stores all skills offered by users:
- `id` (uuid, primary key)
- `user_name` (text) - Name of the person offering the skill
- `skill_title` (text) - Title/name of the skill
- `description` (text) - Detailed description
- `category` (text) - Skill category
- `created_at` (timestamp) - When the skill was added

### Skill Requests Table
Stores all skill exchange requests:
- `id` (uuid, primary key)
- `skill_id` (uuid, foreign key) - Reference to the skill
- `requester_name` (text) - Name of the requester
- `requester_email` (text) - Contact email
- `message` (text) - Request message
- `status` (text) - Current status (pending/accepted/declined)
- `created_at` (timestamp) - When the request was created
- `updated_at` (timestamp) - Last update time

### Security
- Row Level Security (RLS) enabled on all tables
- Public read and write access for open platform
- Foreign key constraints for data integrity
- Indexes for optimized query performance

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety and developer experience
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Supabase** - Backend as a service (PostgreSQL database)
- **Lucide React** - Beautiful icon library

## Key Components

### Dashboard Component
The main hub of the application with two tabs:
1. **Browse Skills**: Display all skills with search and category filter
2. **Exchange Requests**: View and manage all skill exchange requests

### Skill Service
Centralized service for all database operations:
- `getAllSkills()` - Fetch all skills
- `addSkill()` - Add a new skill
- `getSkillRequests()` - Get requests for a specific skill
- `getAllRequests()` - Get all requests
- `createRequest()` - Create a new skill exchange request
- `updateRequestStatus()` - Update request status

## Categories

The platform supports the following skill categories:
- Programming
- Design
- Writing
- Music
- Languages
- Cooking
- Photography
- Marketing
- Business
- Teaching
- Other

## How It Works

1. **Adding a Skill**
   - Click "Add Your Skill" button
   - Fill in your name, skill title, category, and description
   - Submit to add your skill to the platform

2. **Browsing Skills**
   - View all available skills in a card layout
   - Use the search bar to find specific skills
   - Filter by category using the dropdown

3. **Requesting an Exchange**
   - Click "Request Exchange" on any skill card
   - Fill in your name, email, and a message
   - Submit to send your request

4. **Managing Requests**
   - Switch to the "Exchange Requests" tab
   - View all incoming skill exchange requests
   - Accept or decline requests
   - Reset status to pending if needed

## Development

### Prerequisites
- Node.js 18+ installed
- Supabase account and project

### Environment Variables
Create a `.env` file with:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Check TypeScript types

## Design Philosophy

- **Simplicity First**: No authentication barriers, instant access
- **Community Driven**: Open platform for knowledge sharing
- **User-Friendly**: Intuitive interface with clear actions
- **Production Ready**: Complete feature set with error handling
- **Scalable**: Clean architecture for easy feature additions

## Future Enhancements

Possible features for community contribution:
- User profiles with optional authentication
- Skill ratings and reviews
- In-app messaging system
- Advanced search with multiple filters
- Skill matching algorithm
- Email notifications for requests
- Export/import functionality
- Analytics dashboard

## License

This is an open-source project. Feel free to use, modify, and distribute as needed.

## Contributing

Contributions are welcome! The codebase is structured for easy extension:
- Add new skill categories in AddSkillModal.tsx
- Extend database schema in the migration file
- Add new features following the existing component structure
- Enhance UI/UX with additional Tailwind styles

---

Built with care for the open-source community.
