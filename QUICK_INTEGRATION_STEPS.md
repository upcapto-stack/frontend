# 🚀 Quick Integration Steps - AI Assistant Bot

## आपके AI Model को Frontend में Connect करने के लिए

### Step 1: Backend API Endpoint बनाएं

आपके `main_chatbot.py` में FastAPI endpoint add करें:

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:3000"])

@app.post("/api/chat")
async def chat(request: ChatRequest):
    # Step 1: Query Embedding
    query_vector = generate_embeddings(request.query)
    
    # Step 2: Vector Search
    chunks = search_azure_ai_search(query_vector, top_k=5)
    
    # Step 3: Prompt Augmentation
    prompt = build_prompt(chunks, request.query, request.conversation_history)
    
    # Step 4: Answer Generation
    answer = generate_answer(prompt)
    
    return {
        "answer": answer,
        "sources": chunks,
        "model": "azure-openai-gpt4o"
    }
```

### Step 2: Environment Variables

`.env.local` file में:
```env
AI_BACKEND_URL=http://localhost:8000/api/chat
AI_BACKEND_API_KEY=your-key-if-needed
```

### Step 3: Backend Start करें

```bash
# Python backend start करें
python main_chatbot.py
# या
uvicorn main_chatbot:app --host 0.0.0.0 --port 8000
```

### Step 4: Frontend Test करें

1. Dashboard खोलें: http://localhost:3000/tenant-admin
2. AI Chatbot button click करें
3. Message send करें
4. Response check करें

## ✅ Done!

आपका AI Assistant Bot अब frontend में integrated है!

---

**Files Created:**
- `packages/shell/app/api/chat/route.ts` - Frontend API route
- `BACKEND_API_EXAMPLE.py` - Backend example
- `AI_MODEL_DATA_FLOW_INTEGRATION.md` - Complete guide



