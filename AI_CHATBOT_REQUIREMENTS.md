# AI Chatbot Connection Requirements

## Overview
The HRMS frontend already has an AI chatbot component integrated. This document outlines all the requirements to connect and configure the AI chatbot.

## Architecture

The AI chatbot follows this data flow:
1. **User Message** → Query Embedding
2. **Vector Search** → Azure AI Search
3. **Context Retrieval** → Top relevant chunks
4. **Prompt Augmentation** → System prompt + context + query
5. **Answer Generation** → Azure OpenAI GPT-4o
6. **Response** → Frontend

## Requirements

### 1. Environment Variables

You need to configure the following environment variables in your `.env.local` file (or deployment environment):

```bash
# AI Backend URL - Your Python backend API endpoint
AI_BACKEND_URL=https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/chat

# AI Backend API Key (optional, for authentication)
AI_BACKEND_API_KEY=your-api-key-here
```

**For Local Development:**
```bash
AI_BACKEND_URL=http://localhost:8000/api/chat
AI_BACKEND_API_KEY=your-local-api-key
```

### 2. Backend API Requirements

Your AI backend (Python `main_chatbot.py` or similar) must provide:

#### Endpoint
- **URL**: `/api/chat`
- **Method**: `POST`
- **Content-Type**: `application/json`

#### Request Format
```json
{
  "query": "User's question here",
  "conversation_history": [
    {
      "role": "user",
      "content": "Previous user message"
    },
    {
      "role": "assistant",
      "content": "Previous assistant response"
    }
  ],
  "top_k": 5,
  "use_voice": false
}
```

#### Response Format

The backend should return one of these formats:

**Option 1: Direct Answer**
```json
{
  "answer": "The response text here"
}
```

**Option 2: With Sources/Context**
```json
{
  "answer": "The response text here",
  "sources": [
    {
      "filename": "document.pdf",
      "chunk_index": 0,
      "relevance_score": 0.95,
      "text_preview": "Preview of the chunk..."
    }
  ],
  "model": "azure-openai-gpt4o",
  "usage": {
    "total_tokens": 1500
  }
}
```

**Option 3: Alternative Field Names**
The frontend supports multiple response formats:
- `answer` or `response` or `text` or `message`
- `data.answer` or `data.response`
- `result.text`
- `choices[0].message.content` (OpenAI format)

#### Authentication

If your backend requires authentication, include the API key in the request header:
- **Header**: `Authorization: Bearer {AI_BACKEND_API_KEY}`
- Or custom header: `X-API-Key: {AI_BACKEND_API_KEY}`

### 3. Frontend Components

The chatbot is already integrated in the following locations:

#### Component Location
- **Shared Component**: `packages/shared/src/components/AIChatbot.tsx`
- **API Route**: `packages/shell/app/api/chat/route.ts`
- **Usage Example**: `packages/shell/app/dashboard/AIChatbotExample.tsx`

#### Current Integration
The chatbot is already added to the Admin Layout:
- **File**: `packages/shell/components/layout/AdminLayout.tsx`
- **Position**: Bottom-right corner
- **Title**: "Etelios Co-Founder"

### 4. Backend Services Required

Your AI backend should have:

1. **Query Embedding Service**
   - Converts user queries to vector embeddings
   - Uses Azure OpenAI embeddings or similar

2. **Vector Search Service**
   - Azure AI Search integration
   - Semantic search capabilities
   - Returns top-k relevant chunks

3. **Context Retrieval**
   - Retrieves relevant document chunks
   - Ranks by relevance score

4. **LLM Service**
   - Azure OpenAI GPT-4o (or compatible model)
   - Generates responses based on context

5. **Prompt Engineering**
   - System prompts
   - Context augmentation
   - Conversation history management

### 5. Azure Services (If Using Azure)

If you're using Azure services, you'll need:

- **Azure OpenAI Service**
  - GPT-4o model deployment
  - Embedding model deployment
  - API keys and endpoint

- **Azure AI Search** (formerly Cognitive Search)
  - Search service instance
  - Index with vector fields
  - API keys

- **Azure App Service** (for hosting backend)
  - Python runtime
  - Environment variables configured
  - CORS enabled for frontend domain

### 6. Configuration Steps

#### Step 1: Set Environment Variables
Create or update `.env.local` in the `packages/shell/` directory:

```bash
AI_BACKEND_URL=your-backend-url
AI_BACKEND_API_KEY=your-api-key
```

#### Step 2: Verify Backend API
Test your backend API endpoint:

```bash
curl -X POST https://your-backend-url/api/chat \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your-api-key" \
  -d '{
    "query": "Hello",
    "conversation_history": [],
    "top_k": 5
  }'
```

#### Step 3: Test Frontend Integration
1. Start the development server:
   ```bash
   pnpm dev:shell
   ```

2. Navigate to any admin page
3. Look for the chatbot icon in the bottom-right corner
4. Click to open and test the chatbot

### 7. Optional Features

The chatbot component supports:

- **Custom Position**: `bottom-right`, `bottom-left`, `top-right`, `top-left`
- **Custom Title**: Change the chatbot title
- **Custom Placeholder**: Change input placeholder text
- **Initial Messages**: Pre-populate with welcome messages
- **Data Flow Visualization**: Shows processing steps
- **Source Citations**: Displays document sources
- **Voice Input**: Speech-to-text (if enabled in backend)

### 8. Troubleshooting

#### Chatbot Not Appearing
- Check if you're on an admin page (requires admin role)
- Verify the component is imported correctly
- Check browser console for errors

#### API Connection Errors
- Verify `AI_BACKEND_URL` is correct
- Check if backend is running and accessible
- Verify CORS settings on backend
- Check API key if authentication is required

#### Response Parsing Issues
- Ensure backend returns one of the supported response formats
- Check browser console for response structure
- Verify response includes `answer`, `response`, or `text` field

### 9. Example Backend Implementation

Your Python backend should implement something like:

```python
from fastapi import FastAPI, Header
from pydantic import BaseModel

app = FastAPI()

class ChatRequest(BaseModel):
    query: str
    conversation_history: list
    top_k: int = 5

@app.post("/api/chat")
async def chat(request: ChatRequest, authorization: str = Header(None)):
    # 1. Generate query embedding
    query_embedding = generate_embedding(request.query)
    
    # 2. Vector search in Azure AI Search
    relevant_chunks = search_vectors(query_embedding, top_k=request.top_k)
    
    # 3. Augment prompt with context
    augmented_prompt = build_prompt(request.query, relevant_chunks, request.conversation_history)
    
    # 4. Generate answer with GPT-4o
    answer = generate_answer(augmented_prompt)
    
    # 5. Return response
    return {
        "answer": answer,
        "sources": relevant_chunks,
        "model": "azure-openai-gpt4o",
        "usage": {"total_tokens": 1500}
    }
```

### 10. Security Considerations

- **API Keys**: Never commit API keys to version control
- **CORS**: Configure CORS on backend to allow only your frontend domain
- **Rate Limiting**: Implement rate limiting on backend
- **Input Validation**: Validate and sanitize user inputs
- **Authentication**: Use secure authentication methods

## Summary

**Minimum Requirements:**
1. ✅ Environment variables configured (`AI_BACKEND_URL`, `AI_BACKEND_API_KEY`)
2. ✅ Backend API endpoint at `/api/chat` accepting POST requests
3. ✅ Backend returns response in supported format
4. ✅ Backend accessible from frontend (CORS configured)

**Recommended:**
- Azure OpenAI GPT-4o deployment
- Azure AI Search for vector search
- Proper error handling and logging
- Rate limiting and authentication

The frontend chatbot component is already integrated and ready to use once the backend is configured!

