# Training Module Setup Guide

## ✅ Implementation Complete

The Trainer Dashboard has been fully implemented according to the Etelios Trainer Dashboard UI/UX Wireframe Spec.

## 📍 Access Points

### Trainer Dashboard
- **Main Dashboard**: http://localhost:3002/training
- **Create Lesson**: http://localhost:3002/training/create
- **Assignments**: http://localhost:3002/training/assign
- **Track Progress**: http://localhost:3002/training/track
- **Certifications**: http://localhost:3002/training/certifications
- **Settings**: http://localhost:3002/training/settings

### Learner View
- **My Trainings**: http://localhost:3002/training/learner

## 🚀 Quick Start

1. **Start the development server:**
   ```bash
   cd packages/hrms-mfe
   npm run dev
   ```

2. **Access the Trainer Dashboard:**
   - Navigate to http://localhost:3002/training

3. **Configure API (Optional):**
   - Create `.env.local` in `packages/hrms-mfe/`
   - Add: `NEXT_PUBLIC_TRAINING_API_URL=http://your-api-url.com/training`
   - If not set, mock data will be used automatically

## 📋 Features Implemented

### ✅ Global Layout
- Header with Etelios logo + "Trainer Dashboard" label
- Center search bar
- Profile dropdown (avatar, name, role)
- Left sidebar navigation with icons
- Responsive design (Desktop/Tablet/Mobile)

### ✅ Dashboard Overview
- 4 Header Cards (Assigned Lessons, Active Trainees, Avg Completion Rate, Certificates)
- Completion Funnel visualization
- Top 5 Stores Leaderboard
- Recent Activity Feed

### ✅ Create Lesson Flow (4-Step Wizard)
- Step 1: Lesson Details (Title, Description, Track, Sub-track, Duration, Level, Language, Dates, Tags)
- Step 2: Upload Media (Drag & drop, supports .mp4, .pdf, .pptx, .jpg)
- Step 3: Quiz Builder (Add questions, MCQ, True/False, Reorder, Hotspot)
- Step 4: Preview & Publish (Mobile preview, tabs, require 75% watch toggle)

### ✅ Assignment Screen
- Header with Quick Filters (Store, Role, Lesson, Status)
- Main Table with all assignment details
- Assign Modal with multi-select, date pickers, notification channels
- Success toasts

### ✅ Track Progress Screen
- Top Filters (Lesson, Store, Status, Date Range)
- KPIs Section (Completion % gauge, Average Score bar, Watch Progress donut)
- Data Table with employee details
- Export CSV, Bulk Nudge buttons

### ✅ Certifications
- Certificate cards with download/share
- Score and issue date display

### ✅ Settings
- General settings (Pass mark, watch threshold)
- Notification preferences

### ✅ Learner View
- My Trainings grid (Masonry layout)
- Progress bars and status badges
- Start/Continue training buttons
- Certificate view

## 🎨 Design System

- **Primary Color**: `#0062FF` (Buttons, CTAs)
- **Secondary Color**: `#FFC107` (Highlights)
- **Success**: `#4CAF50` (Pass states)
- **Error**: `#E53935` (Fail states)
- **Background**: `#F8FAFC` (Neutral gray)
- **Font**: Poppins / SF Pro Display (Weight 400-600)
- **Components**: Rounded-xl, soft shadows

## 🔌 API Integration

### Mock Data Mode (Default)
- Automatically uses mock data from `/api/training/*` routes
- No configuration needed
- Perfect for development and testing

### Real API Mode
1. Set environment variable: `NEXT_PUBLIC_TRAINING_API_URL`
2. API automatically switches to real endpoints
3. Falls back to mock data if API fails

### API Endpoints Available

All endpoints support automatic fallback:

- `GET /api/training/stats` - Dashboard statistics
- `GET /api/training/activity` - Recent activity
- `GET /api/training/leaderboard` - Store leaderboard

## 📱 Responsive Design

- **Desktop (≥1280px)**: Full dashboard layout with sidebar
- **Tablet (768-1279px)**: Sidebar collapses to icons
- **Mobile (≤767px)**: Stack layout, single column cards

## 🛠️ Technical Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: TailwindCSS
- **Components**: shadcn/ui
- **Icons**: lucide-react
- **State Management**: React hooks
- **API**: Next.js API routes with mock data fallback

## 📝 Next Steps

1. **Connect to Real API**: Set `NEXT_PUBLIC_TRAINING_API_URL` in `.env.local`
2. **Add Authentication**: Integrate JWT tokens in API requests
3. **Add Analytics**: Integrate PostHog events
4. **Customize**: Adjust colors, fonts, and styles as needed

## 🐛 Troubleshooting

**Issue**: Mock data not showing
- **Solution**: Check that API routes exist in `/app/api/training/`

**Issue**: API not working
- **Solution**: Check environment variable is set correctly in `.env.local`

**Issue**: Styling issues
- **Solution**: Ensure TailwindCSS is configured correctly and components are imported properly

## 📚 Documentation

See `/app/training/README.md` for detailed documentation.

