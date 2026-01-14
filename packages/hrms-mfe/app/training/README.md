# Trainer Dashboard - Training Module

## Overview

Complete Trainer Dashboard implementation based on Etelios Trainer Dashboard UI/UX Wireframe Spec.

## Routes

- `/training` - Dashboard Overview (Landing Page)
- `/training/create` - Create Lesson (4-step wizard)
- `/training/assign` - Assignments Management
- `/training/track` - Track Progress
- `/training/certifications` - Certifications
- `/training/settings` - Settings
- `/training/learner` - Learner View (Employee/Employee Dashboard)

## API Configuration

The training module uses a smart API configuration with automatic fallback to mock data.

### Environment Variables

Add to `.env.local`:

```bash
# Training API URL (optional - if not set, uses mock data)
NEXT_PUBLIC_TRAINING_API_URL=http://your-api-url.com/training

# API Timeout (optional, default: 30000ms)
NEXT_PUBLIC_API_TIMEOUT=30000
```

### How It Works

1. **If `NEXT_PUBLIC_TRAINING_API_URL` is set**: Uses real API
2. **If not set**: Automatically falls back to mock data from `/api/training/*` routes

No code changes needed - just set the environment variable!

## Features

### 1. Dashboard Overview
- 4 KPI cards (Assigned Lessons, Active Trainees, Avg Completion Rate, Certificates)
- Completion Funnel (Assigned → Watched → Quiz Passed → Certified)
- Top 5 Stores Leaderboard
- Recent Activity Feed

### 2. Create Lesson (4-Step Wizard)
- **Step 1**: Lesson Details (Title, Description, Track, Level, Language, Dates, Tags)
- **Step 2**: Upload Media (Drag & drop, supports .mp4, .pdf, .pptx, .jpg)
- **Step 3**: Quiz Builder (Add questions, MCQ, True/False, etc.)
- **Step 4**: Preview & Publish (Mobile preview, tabs for Lesson/Quiz/Certificate)

### 3. Assignments
- Table view with filters (Store, Role, Lesson, Status)
- Assign Modal (Select lesson, audience, dates, notification channels)
- Status badges (Assigned, In Progress, Completed)

### 4. Track Progress
- KPIs: Completion %, Average Score, Watch Progress
- Filters: Lesson, Store, Status, Date Range
- Progress table with employee details
- Export CSV, Bulk Nudge

### 5. Certifications
- Certificate cards with download/share
- Score and issue date
- Filter by employee/lesson

### 6. Settings
- General settings (Pass mark, watch threshold)
- Notification preferences

### 7. Learner View
- My Trainings grid (Masonry layout)
- Progress bars and status badges
- Start/Continue training buttons
- Certificate view

## Design System

- **Primary Color**: `#0062FF`
- **Secondary Color**: `#FFC107`
- **Success**: `#4CAF50`
- **Error**: `#E53935`
- **Background**: `#F8FAFC`
- **Font**: Poppins / SF Pro Display
- **Components**: Rounded-xl, soft shadows

## API Endpoints (Mock)

All endpoints are available at `/api/training/*`:

- `GET /api/training/stats` - Dashboard statistics
- `GET /api/training/activity` - Recent activity
- `GET /api/training/leaderboard` - Store leaderboard
- More endpoints can be added as needed

## Usage

```typescript
import { trainingApiRequest } from '@/lib/config/training-api-config'

// Automatically uses real API or mock data
const stats = await trainingApiRequest('/stats')
```

## Responsive Design

- **Desktop (≥1280px)**: Full dashboard layout
- **Tablet (768-1279px)**: Sidebar collapses to icons
- **Mobile (≤767px)**: Stack layout, single column

## Notes

- All components use shadcn/ui
- Mock data is automatically provided when API is not available
- JWT authentication can be added to API requests
- PostHog analytics hooks can be added for tracking

