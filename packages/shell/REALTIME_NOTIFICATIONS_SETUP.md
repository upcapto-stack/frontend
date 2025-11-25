# Real-Time Notifications Setup Guide

## Overview

Real-time notifications system `http://localhost:3000/tenant-admin` page में implement kiya gaya hai. Backend se jab bhi notifications aayengi, wo automatically UI mein dikh jayengi.

## Features

✅ **Real-time WebSocket Connection** - Socket.IO client se backend se connect
✅ **Toast Notifications** - Instant toast messages
✅ **Notification Center** - All notifications ka centralized view
✅ **Unread Count Badge** - Real-time unread count
✅ **Connection Status** - Live connection status indicator
✅ **Auto Reconnect** - Automatic reconnection on disconnect

## Architecture

```
NotificationProvider (Root Layout)
    ↓
useSocket Hook (WebSocket Connection)
    ↓
useNotifications Hook (Event Listeners)
    ↓
Tenant Admin Page (UI Integration)
```

## Setup

### 1. Environment Variables

`.env.local` file mein add karein:

```env
# WebSocket Server URL
NEXT_PUBLIC_WS_URL=http://localhost:8000
# OR
NEXT_PUBLIC_WS_SERVER_URL=ws://localhost:8000
```

**Note:** Agar environment variable set nahi hai, to default `http://localhost:8000` use hoga.

### 2. Backend Requirements

Backend server ko support karna chahiye:

1. **Socket.IO Server** - Socket.IO server running hona chahiye
2. **Authentication** - JWT token based authentication
3. **Tenant Rooms** - Tenant-specific rooms/channels

### 3. Backend Event Format

Backend se events is format mein aane chahiye:

```typescript
// General Notification
socket.emit('tenant:notification', {
  type: 'success' | 'error' | 'warning' | 'info',
  category: 'order' | 'customer' | 'inventory' | 'system' | 'finance' | 'employee' | 'sales',
  title: 'Notification Title',
  message: 'Notification message',
  actionable: true/false,
  actionLabel: 'View',
  actionUrl: '/path/to/action',
  metadata: { /* optional data */ }
})

// Employee Events
socket.emit('tenant:employee:new', { ... })
socket.emit('tenant:employee:update', { ... })
socket.emit('tenant:employee:delete', { ... })

// Sales Events
socket.emit('tenant:sales:new', { ... })
socket.emit('tenant:sales:update', { ... })

// Inventory Events
socket.emit('tenant:inventory:alert', { ... })
socket.emit('tenant:inventory:low_stock', { ... })
socket.emit('tenant:inventory:out_of_stock', { ... })

// Financial Events
socket.emit('tenant:financial:update', { ... })
socket.emit('tenant:financial:payment', { ... })

// System Events
socket.emit('tenant:system:alert', { ... })
socket.emit('tenant:system:update', { ... })
```

## How It Works

### 1. Connection Flow

```
Page Load → NotificationProvider Mounts
    ↓
useSocket Hook → Connect to WebSocket Server
    ↓
Authentication → JWT Token + Tenant ID
    ↓
Join Tenant Room → Listen for tenant-specific events
    ↓
Ready to Receive Notifications
```

### 2. Notification Flow

```
Backend Event → WebSocket → useNotifications Hook
    ↓
Parse Notification → Add to State
    ↓
Show Toast → Update UI
    ↓
Add to NotificationCenter
```

### 3. UI Components

- **Notification Button** - Header mein bell icon with unread count
- **Connection Status** - Live/Connecting/Disconnected indicator
- **NotificationCenter** - Side panel with all notifications
- **Toast Messages** - Instant popup notifications

## Usage in Other Pages

Agar aap kisi aur page mein bhi real-time notifications chahiye:

```typescript
'use client'

import { useNotificationContext } from '@/context/NotificationContext'

export default function YourPage() {
  const {
    notifications,
    unreadCount,
    isConnected,
    markAsRead,
    markAllAsRead
  } = useNotificationContext()

  return (
    <div>
      {/* Your page content */}
      {unreadCount > 0 && (
        <div>You have {unreadCount} unread notifications</div>
      )}
    </div>
  )
}
```

## Testing Without Backend

Agar backend ready nahi hai, to aap manually test kar sakte hain:

```typescript
// Browser Console mein run karein:
const socket = io('http://localhost:8000', {
  auth: { token: 'your-jwt-token' }
})

socket.emit('tenant:notification', {
  type: 'success',
  category: 'order',
  title: 'Test Notification',
  message: 'This is a test notification from browser console'
})
```

## Troubleshooting

### Connection Not Working?

1. **Check WebSocket URL** - Environment variable sahi hai?
2. **Check Backend** - Backend server running hai?
3. **Check Authentication** - JWT token valid hai?
4. **Check Browser Console** - Koi errors dikh rahe hain?

### Notifications Not Showing?

1. **Check Connection Status** - "Live" dikh raha hai?
2. **Check Event Names** - Backend se sahi event names emit ho rahe hain?
3. **Check Browser Console** - Events receive ho rahe hain?

### Reconnection Issues?

- Automatic reconnection enabled hai
- Agar manual reconnect chahiye, to "Reconnect" button click karein
- Connection timeout 20 seconds hai

## Files Created

1. **`hooks/useSocket.ts`** - WebSocket connection management
2. **`hooks/useNotifications.ts`** - Real-time notification handling
3. **`context/NotificationContext.tsx`** - Global notification state
4. **`app/layout.tsx`** - NotificationProvider integration
5. **`app/tenant-admin/page.tsx`** - UI integration

## Next Steps

1. ✅ Frontend implementation complete
2. ⏳ Backend WebSocket server setup
3. ⏳ Backend event emitters implementation
4. ⏳ Testing with real backend

## Support

Agar koi issue ho ya question ho, to:
- Check browser console for errors
- Verify WebSocket connection in Network tab
- Check backend logs for event emission









