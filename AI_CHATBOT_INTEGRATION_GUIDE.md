# AI Chatbot Integration Guide - Dashboard में AI Chatbot जोड़ने के लिए Complete Guide

## 📋 Overview

यह guide dashboard में AI chatbot integrate करने के लिए complete frontend details देता है।

## 🎨 Features

- ✅ Modern, Beautiful UI with animations
- ✅ Real-time typing indicators
- ✅ Message history
- ✅ Minimize/Maximize functionality
- ✅ Dark mode support
- ✅ Responsive design
- ✅ Auto-scroll to latest message
- ✅ Keyboard shortcuts (Enter to send)
- ✅ Loading states
- ✅ Error handling

## 📦 Component Structure

```
packages/shared/src/components/
├── AIChatbot.tsx          # Main chatbot component
└── ui/                    # UI components (already exists)
    ├── button.tsx
    ├── input.tsx
    ├── card.tsx
    └── ...
```

## 🚀 Quick Integration

### Step 1: Import Component in Dashboard

```tsx
// packages/shell/app/dashboard/page.tsx
import AIChatbot from '@shared/components/AIChatbot'

export default function DashboardPage() {
  return (
    <Layout>
      {/* Your existing dashboard content */}
      
      {/* Add AI Chatbot */}
      <AIChatbot 
        position="bottom-right"
        title="AI Assistant"
        apiEndpoint="/api/chat"
      />
    </Layout>
  )
}
```

### Step 2: Create API Endpoint (Optional - for real AI integration)

```tsx
// app/api/chat/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory } = await request.json()
    
    // Replace with your AI service (OpenAI, Anthropic, etc.)
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [
          ...conversationHistory.map((msg: any) => ({
            role: msg.role,
            content: msg.content
          })),
          { role: 'user', content: message }
        ]
      })
    })
    
    const data = await response.json()
    
    return NextResponse.json({
      response: data.choices[0].message.content
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    )
  }
}
```

## 🎯 Usage Examples

### Basic Usage

```tsx
<AIChatbot />
```

### Custom Position

```tsx
<AIChatbot 
  position="bottom-left"  // Options: bottom-right, bottom-left, top-right, top-left
/>
```

### With Custom API Endpoint

```tsx
<AIChatbot 
  apiEndpoint="/api/custom-chat"
  placeholder="Ask me anything..."
  title="Custom AI Assistant"
/>
```

### With Initial Messages

```tsx
<AIChatbot 
  initialMessages={[
    {
      id: '1',
      role: 'assistant',
      content: 'Welcome! How can I help?',
      timestamp: new Date()
    }
  ]}
/>
```

### Hide Header

```tsx
<AIChatbot 
  showHeader={false}
/>
```

## 🎨 Customization Options

### Props Interface

```typescript
interface AIChatbotProps {
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'
  initialMessages?: Message[]
  apiEndpoint?: string
  placeholder?: string
  title?: string
  showHeader?: boolean
}
```

### Styling Customization

Component uses Tailwind CSS. You can customize by:

1. **Colors**: Edit gradient classes in component
   - Button: `from-blue-600 to-purple-600`
   - Bot avatar: `from-purple-500 to-pink-500`
   - User message: `bg-blue-600`

2. **Size**: Change width/height in Card className
   - Default: `w-96 h-[600px]`

3. **Position**: Use `position` prop

## 📱 Responsive Design

Component automatically adapts to:
- Mobile devices
- Tablets
- Desktop screens
- Dark mode

## 🔧 Advanced Integration

### With Context/State Management

```tsx
import { useState, useEffect } from 'react'
import AIChatbot from '@shared/components/AIChatbot'

export default function DashboardPage() {
  const [chatHistory, setChatHistory] = useState([])
  
  // Load chat history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('chatHistory')
    if (saved) {
      setChatHistory(JSON.parse(saved))
    }
  }, [])
  
  // Save chat history
  const handleMessage = (messages: Message[]) => {
    setChatHistory(messages)
    localStorage.setItem('chatHistory', JSON.stringify(messages))
  }
  
  return (
    <AIChatbot 
      initialMessages={chatHistory}
      // Add callback to save messages
    />
  )
}
```

### With Authentication

```tsx
import { useAuth } from '@/hooks/useAuth'
import AIChatbot from '@shared/components/AIChatbot'

export default function DashboardPage() {
  const { user } = useAuth()
  
  return (
    <>
      {/* Dashboard content */}
      {user && (
        <AIChatbot 
          apiEndpoint={`/api/chat?userId=${user.id}`}
        />
      )}
    </>
  )
}
```

## 🎭 UI Features Explained

### 1. Chat Button
- Floating action button
- Gradient background (blue to purple)
- Pulse animation
- Hover effects

### 2. Chat Window
- Card-based design
- Gradient header
- Minimize/Maximize functionality
- Close button

### 3. Messages
- User messages: Blue background, right-aligned
- AI messages: White background, left-aligned
- Timestamps
- Smooth animations

### 4. Typing Indicator
- Animated dots
- Shows when AI is processing

### 5. Input Area
- Text input with send button
- Enter key to send
- Disabled state during loading
- Helper text

## 🔌 API Integration Examples

### OpenAI Integration

```typescript
const response = await fetch('/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    message: userMessage,
    conversationHistory: messages,
    model: 'gpt-4',
    temperature: 0.7
  })
})
```

### Anthropic Claude Integration

```typescript
const response = await fetch('/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    message: userMessage,
    conversationHistory: messages,
    model: 'claude-3-opus-20240229'
  })
})
```

### Custom Backend Integration

```typescript
const response = await fetch('/api/chat', {
  method: 'POST',
  headers: { 
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    message: userMessage,
    context: {
      userId: user.id,
      module: 'dashboard',
      timestamp: new Date().toISOString()
    }
  })
})
```

## 🎨 Design Specifications

### Colors
- Primary: Blue (#2563eb) to Purple (#9333ea)
- User Message: Blue (#2563eb)
- AI Message: White/Gray
- Background: Gray-50 (light) / Gray-900 (dark)

### Typography
- Title: text-lg font-semibold
- Messages: text-sm
- Timestamps: text-xs

### Spacing
- Padding: 16px (p-4)
- Gap between messages: 16px (space-y-4)
- Border radius: 8px (rounded-lg)

### Animations
- Button hover: scale-110
- Message appearance: smooth scroll
- Typing indicator: bounce animation

## 📝 Best Practices

1. **Error Handling**: Always handle API errors gracefully
2. **Loading States**: Show loading indicators during API calls
3. **Message History**: Save important conversations
4. **Rate Limiting**: Implement rate limiting for API calls
5. **Security**: Validate and sanitize user inputs
6. **Accessibility**: Add proper ARIA labels
7. **Performance**: Lazy load component if needed

## 🐛 Troubleshooting

### Chat not opening?
- Check z-index (should be z-50)
- Verify component is not hidden by other elements

### Messages not sending?
- Check API endpoint is correct
- Verify network requests in browser console
- Check CORS settings

### Styling issues?
- Ensure Tailwind CSS is configured
- Check dark mode classes are working
- Verify component imports

## 📚 Additional Resources

- [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction)
- [OpenAI API Docs](https://platform.openai.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 🎉 Next Steps

1. ✅ Component created
2. ⏳ Add to dashboard
3. ⏳ Configure API endpoint
4. ⏳ Test functionality
5. ⏳ Customize styling
6. ⏳ Add analytics (optional)

---

**Note**: यह component reusable है और किसी भी page में use किया जा सकता है। Real AI integration के लिए API endpoint setup करना होगा।



