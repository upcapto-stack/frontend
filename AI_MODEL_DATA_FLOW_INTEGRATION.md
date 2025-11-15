# AI Assistant Bot - Data Flow Integration Guide

## 📋 Overview

यह guide आपके AI Assistant Bot के data flow को frontend chatbot component के साथ integrate करने के लिए है।

## 🔄 Data Flow Summary

### Part 1: Offline Data Ingestion Flow
```
Documents → Text Extraction → Chunking → Embedding → Azure AI Search Index
```

### Part 2: Online Conversational Flow
```
User Query → Speech-to-Text → Query Embedding → Vector Search → 
Context Retrieval → Prompt Augmentation → GPT-4o → Answer → Text-to-Speech
```

## 🔌 Frontend Integration

### Step 1: Backend API Setup

आपके `main_chatbot.py` में एक HTTP API endpoint बनाएं:

```python
# main_chatbot.py में add करें
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI()

class ChatRequest(BaseModel):
    query: str
    conversation_history: List[dict] = []
    top_k: int = 5
    use_voice: bool = False  # Frontend में text-only

class ChatResponse(BaseModel):
    answer: str
    sources: List[dict] = []
    model: str = "azure-openai-gpt4o"
    usage: dict = {}

@app.post("/api/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    try:
        # Step 1: Query Embedding
        query_vector = generate_embeddings(request.query)
        
        # Step 2: Vector Search (Azure AI Search)
        relevant_chunks = search_index(query_vector, top_k=request.top_k)
        
        # Step 3: Prompt Augmentation
        prompt = build_prompt(
            system_instructions=SYSTEM_PROMPT,
            context_chunks=relevant_chunks,
            user_query=request.query,
            conversation_history=request.conversation_history
        )
        
        # Step 4: Answer Generation (GPT-4o)
        answer = generate_answer(prompt)
        
        return ChatResponse(
            answer=answer,
            sources=[chunk.metadata for chunk in relevant_chunks],
            model="azure-openai-gpt4o",
            usage={"total_tokens": get_token_count(prompt)}
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
```

### Step 2: Environment Variables

`.env.local` file में add करें:

```env
# AI Backend Configuration
AI_BACKEND_URL=http://localhost:8000/api/chat
AI_BACKEND_API_KEY=your-api-key-if-needed

# Azure Services (अगर directly use कर रहे हैं)
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com
AZURE_OPENAI_API_KEY=your-key
AZURE_AI_SEARCH_ENDPOINT=https://your-search.search.windows.net
AZURE_AI_SEARCH_API_KEY=your-key
AZURE_SPEECH_KEY=your-key
AZURE_SPEECH_REGION=your-region
```

### Step 3: Frontend API Route

`packages/shell/app/api/chat/route.ts` file already configured है:
- ✅ Request format: `{ query, conversation_history }`
- ✅ Response parsing: Multiple formats support
- ✅ Error handling: Graceful fallbacks

### Step 4: Test Integration

```bash
# Backend start करें
python main_chatbot.py

# Frontend start करें
pnpm run dev:all

# Test करें
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What were the Q3 profits?",
    "conversationHistory": []
  }'
```

## 📊 Request/Response Format

### Request Format
```json
{
  "message": "What were the Q3 profits?",
  "conversationHistory": [
    {
      "id": "1",
      "role": "user",
      "content": "Hello",
      "timestamp": "2024-01-15T10:00:00Z"
    },
    {
      "id": "2",
      "role": "assistant",
      "content": "Hello! How can I help?",
      "timestamp": "2024-01-15T10:00:01Z"
    }
  ]
}
```

### Expected Response Format
```json
{
  "response": "According to the Q3 financial report, the profits were ₹2.4 crores...",
  "metadata": {
    "sources": [
      {
        "filename": "Q3_Report.pdf",
        "chunk_index": 5,
        "relevance_score": 0.95
      }
    ],
    "model": "azure-openai-gpt4o",
    "tokens_used": 1250,
    "retrieval_count": 3
  }
}
```

## 🔧 Backend Integration Options

### Option 1: FastAPI Backend (Recommended)

```python
# FastAPI endpoint
@app.post("/api/chat")
async def chat(request: ChatRequest):
    # Your existing flow
    query_vector = generate_embeddings(request.query)
    chunks = search_index(query_vector)
    answer = generate_answer(chunks, request.query)
    return {"answer": answer, "sources": chunks}
```

### Option 2: Flask Backend

```python
# Flask endpoint
@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.json
    query = data['query']
    # Your existing flow
    return jsonify({"answer": answer})
```

### Option 3: Direct Azure Services

अगर आप directly Azure services use करना चाहते हैं, तो API route में directly integrate करें:

```typescript
// Direct Azure OpenAI + AI Search integration
const queryVector = await generateEmbedding(message)
const chunks = await searchAzureAISearch(queryVector)
const answer = await callAzureOpenAI(chunks, message)
```

## 🎯 Integration Checklist

- [ ] Backend API endpoint created (`/api/chat`)
- [ ] Request format matches frontend expectations
- [ ] Response format matches frontend expectations
- [ ] Environment variables configured
- [ ] CORS enabled on backend (if different origin)
- [ ] Error handling implemented
- [ ] Tested with sample queries
- [ ] Sources/context extraction working
- [ ] Conversation history handling

## 🐛 Troubleshooting

### CORS Error
**Solution**: Backend में CORS enable करें:
```python
from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:3000"])
```

### Connection Refused
**Solution**: 
- Backend running है या नहीं check करें
- Port number सही है या नहीं verify करें
- Firewall settings check करें

### Response Format Mismatch
**Solution**: 
- Backend response structure check करें
- API route में parsing logic update करें

## 📝 Next Steps

1. ✅ Frontend API route configured
2. ⏳ Backend API endpoint create करें
3. ⏳ Environment variables set करें
4. ⏳ Test करें
5. ⏳ Production deployment

---

**Note**: यह integration guide आपके specific backend implementation के अनुसार customize करना होगा।



