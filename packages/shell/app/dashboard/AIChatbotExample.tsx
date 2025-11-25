'use client'

/**
 * Example: Dashboard में AI Chatbot कैसे integrate करें
 * 
 * इस file को देखकर आप समझ सकते हैं कि dashboard में
 * AI chatbot कैसे add करना है
 */

import AIChatbot from '@etelios/shared/components/AIChatbot'
// या direct import:
// import { AIChatbot } from '@etelios/shared'

export default function DashboardWithChatbot() {
  return (
    <div>
      {/* Your existing dashboard content */}
      
      {/* AI Chatbot - Bottom Right Corner */}
      <AIChatbot 
        position="bottom-right"
        title="AI Assistant"
        apiEndpoint="/api/chat"
        placeholder="Ask me anything about your dashboard..."
      />
    </div>
  )
}

/**
 * Usage Examples:
 * 
 * 1. Basic Usage:
 *    <AIChatbot />
 * 
 * 2. Custom Position:
 *    <AIChatbot position="bottom-left" />
 * 
 * 3. With Custom API:
 *    <AIChatbot apiEndpoint="/api/custom-chat" />
 * 
 * 4. With Initial Messages:
 *    <AIChatbot 
 *      initialMessages={[
 *        {
 *          id: '1',
 *          role: 'assistant',
 *          content: 'Welcome!',
 *          timestamp: new Date()
 *        }
 *      ]}
 *    />
 */






