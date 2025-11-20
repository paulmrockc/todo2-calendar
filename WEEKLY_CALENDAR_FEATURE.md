# Weekly Calendar with Drag & Drop - Feature Documentation

## Overview
Transformed the calendar view into a beautiful, interactive weekly calendar with drag-and-drop functionality. Users can now visually schedule tasks by dragging them onto specific time slots throughout the week.

## 🎯 Key Features

### 1. Weekly Grid View
- **7-day week layout** (Sunday - Saturday)
- **Time slots from 8 AM to 10 PM** (14 hours)
- **80px height per hour** for comfortable viewing
- **Today highlighted** with blue accent
- **Responsive grid** that adapts to screen size

### 2. Drag & Drop Scheduling
- **Drag tasks** from unscheduled sidebar to any time slot
- **Drop to schedule** - tasks snap to hourly time slots
- **Visual feedback** during drag with overlay and rotation effect
- **Smooth animations** for all interactions
- **Automatic rescheduling** when dropping on different times/dates

### 3. Unscheduled Tasks Sidebar
- **Left sidebar** shows all tasks without scheduled times
- **Grab handle icon** (⋮⋮) indicates draggable items
- **Compact card design** with priority colors
- **Empty state** when all tasks are scheduled

### 4. Task Cards Design
- **Priority-based colors:**
  - 🔵 Blue = Low priority
  - 🟡 Yellow = Medium priority
  - 🔴 Red = High priority
- **Left border** (4px) for quick priority identification
- **White text** on colored background for readability
- **Duration display** shows time commitment
- **Grip handle** for drag interaction
- **Shadow effects** for depth and hover states

### 5. Enhanced Task Creation
- **Date picker** for scheduling
- **Time picker** for specific times
- **Duration selector** (30min, 1hr, 1.5hr, 2hr)
- **All fields optional** - can add unscheduled tasks
- **Schedule information** displayed in task list

### 6. Week Navigation
- **Previous/Next week** buttons
- **"Today" button** to jump back to current week
- **Week range display** (e.g., "Week of Nov 3 - Nov 9")
- **Month/year header** for context

## 🎨 Visual Design

### Modern UI Elements
```
┌─────────────────────────────────────────────────────┐
│  Time  │  Sun  │  Mon  │  Tue  │  Wed  │  Thu  ...│
├─────────────────────────────────────────────────────┤
│ 9:00 AM│       │  🔴   │       │       │       ...│
│        │       │ Team  │       │       │       ...│
│        │       │Meeting│       │       │       ...│
├─────────────────────────────────────────────────────┤
│10:00 AM│       │       │       │       │       ...│
├─────────────────────────────────────────────────────┤
```

### Color Palette
- **Background**: Gradient slate-50 to slate-100
- **Cards**: White with subtle shadows
- **Borders**: Slate-200 with hover states
- **Today**: Blue-50 background accent
- **Hover**: Slate-50 on cells for drop feedback

### Task Card Styling
- **Rounded corners** (8px) for modern look
- **Colored borders** for priority
- **Semi-transparent backgrounds** (90% opacity)
- **Hover effects** increase opacity
- **Drag overlay** with rotation effect (3deg)
- **Shadow elevation** for active states

## 📐 Technical Implementation

### Task Interface Updates
```typescript
export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  createdAt: Date;
  scheduledDate?: Date;      // NEW
  scheduledTime?: string;    // NEW (HH:mm format)
  duration?: number;         // NEW (minutes)
}
```

### Drag & Drop Implementation
- **Library**: `@dnd-kit/core` v6+
- **Sensors**: PointerSensor with 8px activation distance
- **Droppable zones**: Each time slot is a drop target
- **Draggable items**: All task cards
- **Drop ID format**: `yyyy-MM-dd_HH:mm` (e.g., "2025-11-03_14:00")

### Core Functions

#### Task Filtering
```typescript
// Get tasks for specific time slot
getTasksForSlot(date: Date, time: string)

// Get unscheduled tasks
getUnscheduledTasks()
```

#### Drag Handlers
```typescript
handleDragStart(event: DragStartEvent)
- Set active task for overlay

handleDragEnd(event: DragEndEvent)
- Parse drop location
- Update task schedule
- Clear active task
```

#### Week Navigation
```typescript
nextWeek() - Add 7 days
prevWeek() - Subtract 7 days
goToToday() - Reset to current week
```

## 🎯 User Experience Features

### Drag Feedback
1. **Cursor changes** to grabbing on drag start
2. **Task becomes semi-transparent** (50% opacity)
3. **Overlay shows** rotated task card following cursor
4. **Drop zones highlight** on hover
5. **Smooth snap** to slot on drop

### Visual Hierarchy
- **Time labels**: Small, muted text
- **Day headers**: Bold with dates
- **Tasks**: Prominent with colors
- **Grid lines**: Subtle borders
- **Today column**: Accented background

### Responsive Behaviors
- **Minimum width** enforced for readability
- **Horizontal scroll** for smaller screens
- **Sticky headers** keep day/time visible
- **Touch-friendly** drag targets

## 📱 Layout Structure

### Main Components
1. **Header Section**
   - Week title and range
   - Navigation controls

2. **Left Sidebar** (256px fixed)
   - Unscheduled tasks
   - Scrollable if needed

3. **Calendar Grid** (flex-1)
   - Day headers (sticky)
   - Time slots grid
   - Scrollable content

### Grid System
- **8 columns**: Time label + 7 days
- **14 rows**: One per hour (8 AM - 10 PM)
- **CSS Grid** for precise alignment
- **Gap**: 2px between cells

## 🔧 Configuration Options

### Time Range
Currently set to 8 AM - 10 PM (14 hours)
- Modify `timeSlots` generation for different ranges
- Adjust `.slice(8, 22)` parameters

### Default Duration
Set to 60 minutes (1 hour)
- Change in task creation form
- Affects visual height of tasks

### Week Start Day
Currently Sunday (0)
- Modify `startOfWeek` options
- Change to Monday: `{ weekStartsOn: 1 }`

## 💡 Usage Instructions

### Scheduling a Task

**Method 1: Drag and Drop**
1. Go to "Weekly Calendar" tab
2. Find task in left sidebar
3. Drag task card to desired time slot
4. Drop to schedule

**Method 2: Create with Schedule**
1. Go to "Tasks" tab
2. Fill in task title
3. Select date, time, and duration
4. Click "Add Task"
5. View in calendar

### Rescheduling Tasks
1. Drag task from current slot
2. Drop on new time/date
3. Task automatically updates

### Navigating Weeks
- Click **◀** to view previous week
- Click **▶** to view next week
- Click **Today** to return to current week

## 🎨 Priority Colors Reference

### Low Priority (Blue)
- Background: `bg-blue-500/90`
- Hover: `hover:bg-blue-600`
- Border: `border-blue-600`
- Text: White

### Medium Priority (Yellow)
- Background: `bg-yellow-500/90`
- Hover: `hover:bg-yellow-600`
- Border: `border-yellow-600`
- Text: White

### High Priority (Red)
- Background: `bg-red-500/90`
- Hover: `hover:bg-red-600`
- Border: `border-red-600`
- Text: White

## 📦 Files Created/Modified

### New Files
- `/components/WeeklyCalendar.tsx` - Main calendar component
- `WEEKLY_CALENDAR_FEATURE.md` - This documentation

### Modified Files
- `/types/task.ts` - Added scheduling fields
- `/app/page.tsx` - Integrated weekly calendar and scheduling

### Dependencies Added
```json
{
  "@dnd-kit/core": "^6.x",
  "@dnd-kit/sortable": "^8.x",
  "@dnd-kit/utilities": "^3.x"
}
```

## 🚀 Performance Optimizations

### Efficient Rendering
- Only renders visible week (7 days)
- Memoized slot calculations
- Minimal re-renders on drag

### Smooth Animations
- CSS transitions for hover effects
- Transform-based drag movement
- GPU-accelerated animations

### State Management
- Single source of truth for tasks
- Optimistic updates on drop
- No unnecessary state copies

## ♿ Accessibility

- **Keyboard support**: (Coming soon)
- **Screen reader labels**: Proper ARIA labels
- **Focus indicators**: Visible on navigation
- **High contrast**: Color + border indicators
- **Touch targets**: Minimum 44x44px

## 🔮 Future Enhancements

### Planned Features
1. **Recurring tasks** - Weekly/daily repeats
2. **Task resizing** - Adjust duration by dragging edges
3. **Multi-day tasks** - Span across multiple days
4. **Time zone support** - Handle different time zones
5. **Conflict detection** - Warning for overlapping tasks
6. **Calendar sync** - Google/Outlook integration
7. **Custom time ranges** - User-defined hours
8. **Dark mode** - Full dark theme support
9. **Mobile optimizations** - Touch gestures
10. **Undo/redo** - Revert scheduling changes

### Potential Improvements
- **Color customization** - User-defined colors
- **View options** - Day/Month views
- **Task templates** - Quick add common tasks
- **Time blocking** - Reserve focus time
- **Analytics** - Time tracking insights
- **Collaboration** - Share calendars
- **Notifications** - Upcoming task reminders
- **Search/filter** - Find tasks quickly

## 🐛 Known Limitations

1. **Time Slot Granularity**: Currently hourly slots only
2. **Overlapping Tasks**: Multiple tasks can occupy same slot
3. **Touch Devices**: May need gesture adjustments
4. **Long Task Titles**: Truncated in small cells
5. **Timezone**: Uses local browser timezone only

## 📊 Metrics

### Visual Stats
- **Grid cells**: 98 (7 days × 14 hours)
- **Sidebar width**: 256px (16rem)
- **Time slot height**: 80px
- **Card padding**: 8px
- **Border width**: 4px (left priority indicator)

### Component Size
- **WeeklyCalendar.tsx**: ~300 lines
- **Sub-components**: 4 (Calendar, Slot, Card, Sidebar)
- **Dependencies**: 3 new packages

## 🎓 Learning Resources

### Libraries Used
- **dnd-kit**: Modern drag & drop for React
- **date-fns**: Date manipulation utilities
- **lucide-react**: Modern icon system
- **Tailwind CSS**: Utility-first styling

### Key Concepts
- React hooks (useState, sensors)
- CSS Grid layouts
- Drag and drop patterns
- Date/time handling
- Component composition

## 📝 Notes

- All scheduling is client-side (in-memory)
- No database persistence yet
- Data resets on page refresh
- Ready for backend integration
- Optimized for desktop/tablet first
