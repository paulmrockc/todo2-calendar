# To-Do + Calendar App - Setup Documentation

## Project Overview
A minimal Next.js 15 (App Router) To-Do application with task management capabilities. This is the first step in building a full To-Do + Calendar application.

## Features Implemented (Step 1)
✅ Display a list of tasks (in-memory state)
✅ Add new tasks with title input and button
✅ Mark tasks as complete with checkboxes
✅ Beautiful UI with Tailwind CSS + shadcn/ui
✅ Responsive design with dark mode support

## Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: React useState (client-side only)

## Project Structure
```
todo-calendar/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Main tasks page
│   └── globals.css        # Global styles
├── components/            # React components
│   └── ui/               # shadcn/ui components
│       ├── button.tsx
│       ├── input.tsx
│       ├── checkbox.tsx
│       └── card.tsx
├── lib/                   # Utility functions
│   └── utils.ts          # shadcn/ui utilities
├── types/                 # TypeScript types
│   └── task.ts           # Task interface
└── public/               # Static assets
```

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation
```bash
cd todo-calendar
npm install
```

### Development
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the app.

### Build for Production
```bash
npm run build
npm start
```

## Current State
- ✅ Tasks are stored in component state (in-memory)
- ✅ Data resets on page refresh
- ✅ No database integration yet
- ✅ No API routes yet

## Next Steps (Future Enhancements)
1. **Database Integration**
   - Set up Prisma ORM
   - Connect to PostgreSQL database
   - Create Task model and migrations

2. **API Routes**
   - Create CRUD endpoints for tasks
   - Implement server actions for data mutations

3. **Calendar Integration**
   - Add calendar view component
   - Task date/time selection
   - Calendar-task synchronization

4. **Additional Features**
   - Task categories/tags
   - Task priority levels
   - Due dates and reminders
   - Task filtering and sorting
   - User authentication

## Key Files

### `/app/page.tsx`
Main tasks page with:
- Task list display
- Add task functionality
- Checkbox toggle for completion
- Client-side state management

### `/types/task.ts`
Task interface definition:
```typescript
export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
}
```

### `/components/ui/*`
Reusable UI components from shadcn/ui:
- Button: Action buttons
- Input: Text input fields
- Checkbox: Task completion toggles
- Card: Content containers

## Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Styling
The app uses a modern, clean design with:
- Gradient backgrounds
- Card-based layout
- Hover effects
- Dark mode support
- Responsive design

## Notes
- This is a minimal implementation focused on core functionality
- Database integration is intentionally omitted for this step
- The project structure is ready for Prisma + Postgres integration
- All components are fully typed with TypeScript
