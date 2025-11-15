"""
Example Backend API for AI Assistant Bot Integration
यह file आपको दिखाती है कि frontend के साथ integrate करने के लिए
backend API कैसे बनाना है
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict
import os

app = FastAPI()

# CORS configuration - Frontend से requests allow करने के लिए
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://localhost:3002",
        "http://localhost:3003",
        "http://localhost:3004",
        "http://localhost:3005",
        "http://localhost:3006",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request Model
class ChatRequest(BaseModel):
    query: str
    conversation_history: List[Dict] = []
    top_k: int = 5
    use_voice: bool = False

# Response Model
class ChatResponse(BaseModel):
    answer: str
    sources: List[Dict] = []
    model: str = "azure-openai-gpt4o"
    usage: Dict = {}

@app.post("/api/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    """
    Frontend से chat request handle करता है
    
    Data Flow:
    1. User query receive करें
    2. Query embedding generate करें
    3. Azure AI Search में vector search करें
    4. Relevant chunks retrieve करें
    5. Prompt augment करें
    6. GPT-4o से answer generate करें
    7. Response return करें
    """
    try:
        # Step 1: Query Embedding
        # आपकी existing generate_embeddings function use करें
        query_vector = generate_embeddings(request.query)
        
        # Step 2: Vector Search (Azure AI Search)
        # आपकी existing search function use करें
        relevant_chunks = search_azure_ai_search(
            query_vector=query_vector,
            top_k=request.top_k
        )
        
        # Step 3: Prompt Augmentation
        system_prompt = """You are a helpful AI assistant. 
        Answer questions based on the provided context from company documents.
        If the answer is not in the context, say so."""
        
        context_text = "\n\n".join([
            f"[Source: {chunk.get('filename', 'Unknown')}]\n{chunk.get('text', '')}"
            for chunk in relevant_chunks
        ])
        
        # Conversation history format
        conversation_context = ""
        if request.conversation_history:
            conversation_context = "\n".join([
                f"{msg.get('role', 'user')}: {msg.get('content', '')}"
                for msg in request.conversation_history[-5:]  # Last 5 messages
            ])
        
        full_prompt = f"""{system_prompt}

Context from documents:
{context_text}

Previous conversation:
{conversation_context}

User question: {request.query}

Answer:"""
        
        # Step 4: Answer Generation (GPT-4o)
        # आपकी existing generate_answer function use करें
        answer = generate_answer_with_azure_openai(
            prompt=full_prompt,
            model="gpt-4o",
            temperature=0.7,
            max_tokens=1000
        )
        
        # Step 5: Prepare Response
        sources = [
            {
                "filename": chunk.get("filename", "Unknown"),
                "chunk_index": chunk.get("chunk_index", 0),
                "relevance_score": chunk.get("score", 0.0),
                "text_preview": chunk.get("text", "")[:200] + "..."
            }
            for chunk in relevant_chunks
        ]
        
        return ChatResponse(
            answer=answer,
            sources=sources,
            model="azure-openai-gpt4o",
            usage={
                "total_tokens": estimate_token_count(full_prompt + answer),
                "prompt_tokens": estimate_token_count(full_prompt),
                "completion_tokens": estimate_token_count(answer)
            }
        )
        
    except Exception as e:
        print(f"Error in chat endpoint: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Error processing chat request: {str(e)}"
        )

# Helper functions - आपकी existing functions use करें
def generate_embeddings(text: str):
    """Generate embeddings using Azure OpenAI"""
    # आपकी existing implementation
    pass

def search_azure_ai_search(query_vector, top_k: int = 5):
    """Search Azure AI Search index"""
    # आपकी existing implementation
    pass

def generate_answer_with_azure_openai(prompt: str, model: str, temperature: float, max_tokens: int):
    """Generate answer using Azure OpenAI"""
    # आपकी existing implementation
    pass

def estimate_token_count(text: str) -> int:
    """Estimate token count"""
    return len(text.split()) * 1.3  # Rough estimate

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

"""
Usage:
1. Install dependencies:
   pip install fastapi uvicorn pydantic

2. Run server:
   python backend_api_example.py

3. Test:
   curl -X POST http://localhost:8000/api/chat \
     -H "Content-Type: application/json" \
     -d '{"query": "What were Q3 profits?", "conversation_history": []}'
"""



