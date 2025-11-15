# Custom AI Model Integration Guide

## आपके Custom AI Model को Chatbot में Connect करना

यह guide आपको अपने custom AI model को chatbot component में integrate करने में help करेगा।

## 📋 Prerequisites

1. ✅ AI Chatbot component already created
2. ✅ आपका custom AI model API endpoint
3. ✅ API key (अगर required है)

## 🚀 Step-by-Step Integration

### Step 1: Environment Variables Setup

`.env.local` file में अपने AI model की details add करें:

```env
# Custom AI Model Configuration
CUSTOM_AI_MODEL_URL=https://your-ai-model-api.com/chat
CUSTOM_AI_MODEL_API_KEY=your-api-key-here

# या अगर different format है:
# CUSTOM_AI_MODEL_BASE_URL=https://api.yourmodel.com
# CUSTOM_AI_MODEL_VERSION=v1
```

### Step 2: API Route Configuration

`packages/shell/app/api/chat/route.ts` file में:

#### A. Request Format Configure करें

अपने model के request format के अनुसार `body` modify करें:

```typescript
// Example 1: Simple format
body: JSON.stringify({
  message: message,
  history: conversationHistory
})

// Example 2: With context
body: JSON.stringify({
  prompt: message,
  conversation: conversationHistory.map(msg => ({
    role: msg.role,
    content: msg.content
  })),
  context: {
    userId: user?.id,
    module: 'dashboard'
  }
})

// Example 3: Custom format (आपके model के अनुसार)
body: JSON.stringify({
  query: message,
  messages: conversationHistory,
  temperature: 0.7,
  max_tokens: 1000
})
```

#### B. Response Parsing Configure करें

अपने model के response format के अनुसार parsing modify करें:

```typescript
// Example 1: Direct response
const aiResponse = data.response

// Example 2: Nested response
const aiResponse = data.data.response || data.result.text

// Example 3: Array response
const aiResponse = data.choices[0].message.content

// Example 4: Custom format
const aiResponse = data.answer || data.text || data.message
```

### Step 3: Headers Configuration

अगर आपके model को special headers चाहिए:

```typescript
headers: {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${YOUR_API_KEY}`,
  // Custom headers
  'X-API-Key': YOUR_API_KEY,
  'X-Model-Version': 'v1',
  // etc.
}
```

## 📝 Common Integration Patterns

### Pattern 1: REST API with JSON

```typescript
const response = await fetch('https://your-model-api.com/chat', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${apiKey}`
  },
  body: JSON.stringify({
    message: message,
    history: conversationHistory
  })
})

const data = await response.json()
return data.response
```

### Pattern 2: GraphQL API

```typescript
const response = await fetch('https://your-model-api.com/graphql', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${apiKey}`
  },
  body: JSON.stringify({
    query: `
      mutation Chat($message: String!, $history: [Message!]!) {
        chat(message: $message, history: $history) {
          response
        }
      }
    `,
    variables: {
      message: message,
      history: conversationHistory
    }
  })
})
```

### Pattern 3: WebSocket (Real-time)

```typescript
// Note: WebSocket के लिए component में changes करने होंगे
const ws = new WebSocket('wss://your-model-api.com/chat')
ws.send(JSON.stringify({
  message: message,
  history: conversationHistory
}))
```

## 🔧 Component में Customization

अगर आपको component में changes करने हों:

### Custom Request Format

`packages/shared/src/components/AIChatbot.tsx` में:

```typescript
// Line 87-90 को modify करें
body: JSON.stringify({
  // अपना custom format
  query: userMessage.content,
  context: {
    userId: user?.id,
    timestamp: new Date().toISOString()
  },
  messages: messages
})
```

### Custom Response Handling

```typescript
// Line 93-100 को modify करें
const data = await response.json()

// Custom parsing
const aiResponse = data.your_custom_field || 
                  data.data?.response || 
                  data.result?.text
```

## 🧪 Testing

### 1. Test API Endpoint Directly

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hello",
    "conversationHistory": []
  }'
```

### 2. Test in Browser Console

```javascript
fetch('/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    message: 'Test message',
    conversationHistory: []
  })
})
.then(r => r.json())
.then(console.log)
```

### 3. Test in Chatbot UI

1. Dashboard खोलें
2. Chatbot button click करें
3. Message send करें
4. Response check करें

## 🐛 Troubleshooting

### Error: "Failed to process request"

**Solution:**
- API endpoint सही है या नहीं check करें
- API key valid है या नहीं check करें
- Request format सही है या नहीं verify करें
- Browser console में error देखें

### Error: "Response format mismatch"

**Solution:**
- Response parsing logic check करें
- API response structure verify करें
- Console में actual response log करें

### Error: CORS issues

**Solution:**
- Backend में CORS headers add करें
- या Next.js API route के through proxy करें

## 📋 Checklist

- [ ] Environment variables configured
- [ ] API endpoint URL correct
- [ ] API key added (if required)
- [ ] Request format matches your model
- [ ] Response parsing configured
- [ ] Headers configured correctly
- [ ] Error handling added
- [ ] Tested with sample request
- [ ] Tested in chatbot UI

## 💡 Tips

1. **Start Simple**: पहले basic request/response test करें
2. **Log Everything**: Console में requests और responses log करें
3. **Error Handling**: Proper error messages add करें
4. **Rate Limiting**: अगर जरूरी है तो rate limiting add करें
5. **Caching**: Frequently asked questions के लिए caching consider करें

## 📞 Support

अगर आपको help चाहिए:
1. API endpoint और request/response format share करें
2. Error messages share करें
3. Browser console logs share करें

---

**Note**: यह guide generic है। आपके specific model के अनुसार customize करना होगा।



