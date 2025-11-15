# 🚀 Custom AI Model - Quick Start Guide

## आपके Custom AI Model को 3 Steps में Connect करें

### Step 1: Environment Variables

`.env.local` file में add करें:

```env
CUSTOM_AI_MODEL_URL=https://your-ai-model-api.com/chat
CUSTOM_AI_MODEL_API_KEY=your-api-key
```

### Step 2: API Route Configure करें

`packages/shell/app/api/chat/route.ts` file खोलें और:

1. **Line 15**: अपना API endpoint URL add करें
2. **Line 16**: अपना API key add करें
3. **Line 30-50**: अपने model के request format के अनुसार `body` modify करें
4. **Line 60-70**: अपने model के response format के अनुसार parsing modify करें

### Step 3: Dashboard में Use करें

```tsx
import { AIChatbot } from '@etelios/shared'

<AIChatbot 
  apiEndpoint="/api/chat"
  title="AI Assistant"
/>
```

## 📝 Common Request Formats

### Format 1: Simple
```json
{
  "message": "user message",
  "history": [...]
}
```

### Format 2: With Context
```json
{
  "prompt": "user message",
  "conversation": [...],
  "context": {...}
}
```

### Format 3: Custom
```json
{
  "query": "user message",
  "messages": [...],
  "temperature": 0.7
}
```

## 📝 Common Response Formats

Component automatically handles:
- `data.response`
- `data.answer`
- `data.text`
- `data.message`
- `data.data.response`
- `data.result.text`
- `data.choices[0].message.content`

## 🧪 Test करें

1. Dashboard खोलें
2. Chatbot button click करें
3. Message send करें
4. Response check करें

## ❓ Help चाहिए?

अगर आपको help चाहिए, तो share करें:
- आपका API endpoint URL
- Request format example
- Response format example
- कोई error messages

---

**Ready to go!** 🎉



