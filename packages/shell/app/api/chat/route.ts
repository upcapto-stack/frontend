import { NextRequest, NextResponse } from 'next/server'

/**
 * AI Assistant Bot API Integration
 * 
 * यह API route आपके custom AI model के साथ integrate करता है
 * Data Flow:
 * 1. User message → Query Embedding
 * 2. Vector Search → Azure AI Search
 * 3. Context Retrieval → Top relevant chunks
 * 4. Prompt Augmentation → System prompt + context + query
 * 5. Answer Generation → Azure OpenAI GPT-4o
 * 6. Response → Frontend
 */

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory } = await request.json()

    // ============================================
    // Your AI Model Backend Integration
    // ============================================
    
    // Backend API endpoint - आपके main_chatbot.py के साथ integrate करने के लिए
    // यह endpoint आपके Python backend को call करेगा जो:
    // 1. Query Embedding generate करेगा
    // 2. Azure AI Search में vector search करेगा
    // 3. Relevant chunks retrieve करेगा
    // 4. GPT-4o से answer generate करेगा
    const AI_BACKEND_URL = process.env.AI_BACKEND_URL || 'https://etelios-app-service-cxf6hvgjb7gah7dr.centralindia-01.azurewebsites.net/api/chat'
    const AI_API_KEY = process.env.AI_BACKEND_API_KEY || ''

    // Request format - आपके backend के अनुसार
    const response = await fetch(AI_BACKEND_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(AI_API_KEY && { 'Authorization': `Bearer ${AI_API_KEY}` }),
        // या custom headers
        // ...(AI_API_KEY && { 'X-API-Key': AI_API_KEY }),
      },
      body: JSON.stringify({
        // आपके AI model के data flow के अनुसार
        // Step 1: Query Embedding (backend में होगा)
        // Step 2: Vector Search (backend में होगा)
        // Step 3: Context Retrieval (backend में होगा)
        // Step 4: Prompt Augmentation (backend में होगा)
        // Step 5: Answer Generation (backend में होगा)
        
        query: message,  // User का question
        conversation_history: conversationHistory?.map((msg: any) => ({
          role: msg.role,
          content: msg.content
        })) || [],
        
        // Optional parameters
        top_k: 5,  // Number of chunks to retrieve from Azure AI Search
        use_voice: false,  // Frontend में text-only mode
        // temperature: 0.7,
        // max_tokens: 1000,
      })
    })

    if (!response.ok) {
      throw new Error(`AI Backend API error: ${response.statusText}`)
    }

    const data = await response.json()

    // ============================================
    // Response Parsing - आपके backend response format के अनुसार
    // ============================================
    
    // Option 1: Direct answer
    // const aiResponse = data.answer || data.response || data.text
    
    // Option 2: With context/sources
    // const aiResponse = data.answer
    // const sources = data.sources || data.context_chunks || []
    
    // Option 3: Full response object
    const aiResponse = 
      data.answer ||           // Main answer
      data.response ||          // Alternative field
      data.text ||             // Simple text
      data.message ||          // Message format
      data.data?.answer ||     // Nested answer
      data.result?.text ||     // Result format
      JSON.stringify(data)     // Fallback

    // Extract sources/context from Azure AI Search results
    const sources = data.sources || data.context_chunks || data.retrieved_chunks || []

    return NextResponse.json({
      response: aiResponse,
      // Metadata with sources from document retrieval
      metadata: {
        sources: sources,  // Retrieved document chunks
        model: data.model || 'azure-openai-gpt4o',
        tokens_used: data.usage?.total_tokens,
        retrieval_count: sources.length,
        // Data flow information
        data_flow: {
          query_embedded: true,
          vector_search_performed: true,
          context_retrieved: sources.length > 0,
          answer_generated: true
        },
        timestamp: new Date().toISOString()
      }
    })

  } catch (error: any) {
    console.error('Chat API Error:', error)
    
    return NextResponse.json(
      { 
        error: 'Failed to process request',
        message: error.message || 'Unknown error occurred',
        // Fallback response for development
        response: 'I apologize, but I encountered an error processing your request. Please try again later.'
      },
      { status: 500 }
    )
  }
}

/**
 * ============================================
 * Configuration Steps:
 * ============================================
 * 
 * 1. .env.local file में add करें:
 *    AI_BACKEND_URL=http://localhost:8000/api/chat
 *    AI_BACKEND_API_KEY=your-api-key-here
 * 
 * 2. आपके backend (main_chatbot.py) में API endpoint बनाएं:
 *    - POST /api/chat endpoint
 *    - Request: { query, conversation_history }
 *    - Response: { answer, sources, model, usage }
 * 
 * 3. Test करें!
 */
