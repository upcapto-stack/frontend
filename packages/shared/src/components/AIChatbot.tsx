'use client'

import React, { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Button } from './ui/Button'
import { Input } from './ui/input'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { 
  MessageSquare, 
  X, 
  Send, 
  Bot, 
  User, 
  Loader2,
  Sparkles,
  Trash2,
  Mic,
  Paperclip
} from 'lucide-react'

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  sources?: Array<{
    filename: string
    chunk_index: number
    relevance_score: number
    text_preview?: string
  }>
  dataFlow?: {
    query_embedded?: boolean
    vector_search_performed?: boolean
    context_retrieved?: boolean
    answer_generated?: boolean
    chunks_retrieved?: number
    model?: string
    tokens_used?: number
  }
}

interface AIChatbotProps {
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'
  initialMessages?: Message[]
  apiEndpoint?: string
  placeholder?: string
  title?: string
  showHeader?: boolean
}

export default function AIChatbot({
  position = 'bottom-right',
  initialMessages = [],
  apiEndpoint = '/api/chat',
  placeholder = 'Type your message...',
  title = 'Etelios Co-Founder',
  showHeader = true
}: AIChatbotProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [currentStep, setCurrentStep] = useState<string>('')
  const [showDataFlow, setShowDataFlow] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const chatCardRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const recognitionRef = useRef<any>(null)

  // Ensure component only renders on client
  useEffect(() => {
    setMounted(true)
  }, [])

  // Debug: Log when isOpen changes
  useEffect(() => {
    console.log('Chat state changed - isOpen:', isOpen)
  }, [isOpen])


  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus()
      }, 100)
    }
  }, [isOpen])

  // Handle click outside to close
  useEffect(() => {
    if (!isOpen) return

    const handleClickOutside = (event: MouseEvent) => {
      if (chatCardRef.current && !chatCardRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    // Add event listener with a small delay to avoid immediate close
    const timeoutId = setTimeout(() => {
      document.addEventListener('mousedown', handleClickOutside)
    }, 100)

    return () => {
      clearTimeout(timeoutId)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    const userInput = input.trim()
    setInput('')
    setIsLoading(true)
    setCurrentStep('Processing your query...')

    try {
      // Step 1: Query Embedding (Backend में होगा)
      setCurrentStep('Step 1: Converting query to vector embedding...')
      
      // Step 2: Vector Search (Backend में होगा)
      setCurrentStep('Step 2: Searching document index...')
      
      // Step 3: Context Retrieval (Backend में होगा)
      setCurrentStep('Step 3: Retrieving relevant context...')
      
      // Step 4: Prompt Augmentation (Backend में होगा)
      setCurrentStep('Step 4: Augmenting prompt with context...')
      
      // Step 5: Answer Generation (Backend में होगा)
      setCurrentStep('Step 5: Generating answer with GPT-4o...')

      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: userInput,
          conversation_history: messages.map(msg => ({
            role: msg.role,
            content: msg.content
          })),
          top_k: 5  // Number of chunks to retrieve
        })
      })

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`)
      }

      const data = await response.json()

      // Parse response with data flow information
      const aiResponse = 
        data.response ||           // Standard format
        data.answer ||             // Alternative format
        data.text ||               // Simple text format
        data.message ||            // Message format
        data.data?.response ||     // Nested response
        data.result?.text ||       // Result format
        data.choices?.[0]?.message?.content || // OpenAI-like format
        data.results?.[0]?.text || // Array format
        (typeof data === 'string' ? data : null) || // Direct string
        'I apologize, but I encountered an error processing your request.'

      // Extract metadata and sources
      const sources = data.metadata?.sources || data.sources || []
      const dataFlow = data.metadata?.data_flow || data.dataFlow || {}

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date(),
        sources: sources,
        dataFlow: {
          query_embedded: dataFlow.query_embedded ?? true,
          vector_search_performed: dataFlow.vector_search_performed ?? true,
          context_retrieved: dataFlow.context_retrieved ?? (sources.length > 0),
          answer_generated: dataFlow.answer_generated ?? true,
          chunks_retrieved: data.metadata?.retrieval_count || sources.length,
          model: data.metadata?.model || data.model || 'azure-openai-gpt4o',
          tokens_used: data.metadata?.tokens_used || data.usage?.total_tokens
        }
      }

      setMessages(prev => [...prev, assistantMessage])
      setCurrentStep('')
    } catch (error) {
      console.error('Chat error:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again later.',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
      setCurrentStep('')
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const clearChat = () => {
    setMessages([])
  }

  const handleClose = () => {
    // Stop any active recording
    if (isRecording && recognitionRef.current) {
      recognitionRef.current.stop()
      recognitionRef.current = null
      setIsRecording(false)
    }
    setIsOpen(false)
  }

  const handleVoiceClick = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice recognition is not supported in your browser. Please use Chrome or Edge.')
      return
    }

    if (isRecording) {
      // Stop recording
      if (recognitionRef.current) {
        recognitionRef.current.stop()
        recognitionRef.current = null
      }
      setIsRecording(false)
      return
    }

    // Start voice recognition
    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
    const recognition = new SpeechRecognition()
    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = 'en-US'

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript
      setInput(prev => prev + (prev ? ' ' : '') + transcript)
      setIsRecording(false)
      recognitionRef.current = null
    }

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error)
      setIsRecording(false)
      recognitionRef.current = null
      if (event.error !== 'no-speech') {
        alert('Voice recognition error. Please try again.')
      }
    }

    recognition.onend = () => {
      setIsRecording(false)
      recognitionRef.current = null
    }

    recognitionRef.current = recognition
    setIsRecording(true)
    recognition.start()
  }

  const handleUploadClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Handle file upload - you can extend this to send file to API
      const reader = new FileReader()
      reader.onload = (event) => {
        const fileContent = event.target?.result as string
        // For now, just add a message about the file
        const fileMessage: Message = {
          id: Date.now().toString(),
          role: 'user',
          content: `📎 Uploaded file: ${file.name} (${String(Math.round(((Number(file.size) || 0) / 1024) * 100) / 100)} KB)`,
          timestamp: new Date()
        }
        setMessages(prev => [...prev, fileMessage])
        
        // You can send file to API here
        // handleSendFile(file)
      }
      reader.readAsText(file)
      
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const getPositionClasses = () => {
    switch (position) {
      case 'bottom-left':
        return 'bottom-2 left-2 sm:bottom-4 sm:left-4'
      case 'top-right':
        return 'top-2 right-2 sm:top-4 sm:right-4'
      case 'top-left':
        return 'top-2 left-2 sm:top-4 sm:left-4'
      default:
        return 'bottom-2 right-2 sm:bottom-4 sm:right-4'
    }
  }

  // Welcome message
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage: Message = {
        id: 'welcome',
        role: 'assistant',
        content: 'Hello! I\'m your AI assistant. How can I help you today?',
        timestamp: new Date()
      }
      setMessages([welcomeMessage])
    }
  }, [isOpen])

  // Don't render on server
  if (!mounted) {
    return null
  }

  const handleOpenChat = () => {
    console.log('Opening chat...', isOpen)
    setIsOpen(true)
  }

  const chatButton = !isOpen ? (
    <button
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        handleOpenChat()
      }}
      className={`fixed ${getPositionClasses()} z-[9999] w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group cursor-pointer border-2 border-white/20 backdrop-blur-sm`}
      aria-label="Open Etelios Co-Founder Chat"
      style={{ 
        position: 'fixed',
        zIndex: 9999,
        bottom: position === 'bottom-left' ? '1rem' : position === 'top-left' ? 'auto' : position === 'top-right' ? 'auto' : '1rem',
        right: position === 'bottom-right' || position === 'top-right' ? '1rem' : 'auto',
        left: position === 'bottom-left' || position === 'top-left' ? '1rem' : 'auto',
        top: position === 'top-left' || position === 'top-right' ? '1rem' : 'auto'
      }}
    >
      <MessageSquare className="w-6 h-6 sm:w-7 sm:h-7 group-hover:scale-110 transition-transform drop-shadow-lg" />
      <span className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-red-500 rounded-full animate-pulse border-2 border-white shadow-lg"></span>
    </button>
  ) : null

  return (
    <>
      {/* Render button using portal to ensure it's on top */}
      {typeof window !== 'undefined' && chatButton && createPortal(
        chatButton,
        document.body
      )}

      {/* Chat Window - Also render via portal */}
      {typeof window !== 'undefined' && isOpen && createPortal(
        <div 
          className="fixed inset-0 z-[9998] pointer-events-auto"
          style={{ zIndex: 9998 }}
          onClick={handleClose}
        >
          <Card 
            ref={chatCardRef}
            className="fixed z-[9999] w-[calc(100vw-1rem)] sm:w-96 h-[calc(100vh-1rem)] sm:h-[600px] max-h-[95vh] sm:max-h-[90vh] flex flex-col shadow-2xl border-2 border-blue-200 dark:border-blue-800 bg-white dark:bg-gray-900 transition-all duration-300 pointer-events-auto rounded-xl overflow-hidden relative left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 sm:left-auto sm:top-auto sm:translate-x-0 sm:translate-y-0 sm:bottom-4 sm:right-4"
            style={{ zIndex: 9999 }}
            onClick={(e) => e.stopPropagation()}
          >
          {showHeader && (
            <CardHeader className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white p-3 sm:p-4 flex flex-row items-center justify-between shadow-lg">
              <div className="flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1">
                {/* Close Button - Left side of header */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    handleClose()
                  }}
                  className="bg-red-500 hover:bg-red-600 text-white h-8 w-8 sm:h-9 sm:w-9 p-0 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg flex-shrink-0"
                  title="Close chat"
                  type="button"
                >
                  <X className="w-4 h-4" />
                </Button>
                <div className="w-9 h-9 sm:w-11 sm:h-11 bg-white/20 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm border border-white/10 flex-shrink-0">
                  <Bot className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <CardTitle className="text-white text-base sm:text-lg font-bold tracking-tight truncate">{title}</CardTitle>
                  <p className="text-xs text-white/90 font-medium hidden sm:block">Your AI Assistant</p>
                </div>
              </div>
            </CardHeader>
          )}

          <>
            {/* Messages Area */}
              <CardContent className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex items-start space-x-3 ${
                      message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                    }`}
                  >
                    <div
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        message.role === 'user'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                      }`}
                    >
                      {message.role === 'user' ? (
                        <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      ) : (
                        <Bot className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      )}
                    </div>
                    <div
                      className={`flex-1 rounded-lg px-3 py-2 sm:px-4 sm:py-2 max-w-[85%] sm:max-w-[80%] ${
                        message.role === 'user'
                          ? 'bg-blue-600 text-white rounded-br-none'
                          : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-bl-none'
                      }`}
                    >
                      <p className="text-xs sm:text-sm whitespace-pre-wrap break-words">
                        {message.content}
                      </p>
                      
                      {/* Data Flow Information */}
                      {message.role === 'assistant' && message.dataFlow && (
                        <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-600">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-gray-500 dark:text-gray-400">
                              Model: {message.dataFlow.model || 'azure-openai-gpt4o'}
                            </span>
                            {message.dataFlow.tokens_used && (
                              <span className="text-gray-500 dark:text-gray-400">
                                Tokens: {message.dataFlow.tokens_used}
                              </span>
                            )}
                          </div>
                          {message.dataFlow.chunks_retrieved && message.dataFlow.chunks_retrieved > 0 && (
                            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                              Retrieved {message.dataFlow.chunks_retrieved} document chunk(s)
                            </div>
                          )}
                        </div>
                      )}
                      
                      {/* Sources */}
                      {message.role === 'assistant' && message.sources && message.sources.length > 0 && (
                        <div className="mt-2 pt-2 border-t border-gray-200 dark:border-gray-600">
                          <p className="text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1">Sources:</p>
                          <div className="space-y-1">
                            {message.sources.slice(0, 3).map((source, idx) => (
                              <div key={idx} className="text-xs text-gray-500 dark:text-gray-400 flex items-center justify-between">
                                <span className="truncate flex-1">{source.filename}</span>
                                <span className="ml-2 text-gray-400">
                                  {(() => {
                                    const r = Number(source?.relevance_score)
                                    if (!Number.isFinite(r)) return '0%'
                                    const pct = r <= 1 ? Math.round(r * 100) : Math.round(r)
                                    return `${pct}%`
                                  })()}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      <p className={`text-xs mt-1 ${
                        message.role === 'user' ? 'text-blue-100' : 'text-gray-500'
                      }`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}

                {/* Loading Indicator with Data Flow Steps */}
                {isLoading && (
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg px-4 py-3 border border-gray-200 dark:border-gray-700 flex-1">
                      {currentStep ? (
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                            <p className="text-sm text-gray-700 dark:text-gray-300">{currentStep}</p>
                          </div>
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </CardContent>

              {/* Input Area */}
              <div className="p-3 sm:p-4 border-t border-gray-200/50 dark:border-gray-700/50 bg-gradient-to-b from-white/80 via-gray-50/60 to-white/80 dark:from-gray-900/80 dark:via-gray-950/60 dark:to-gray-900/80 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] relative before:absolute before:inset-0 before:rounded-t-xl before:bg-gradient-to-b before:from-white/20 before:to-transparent before:pointer-events-none">
                {/* Hidden file input */}
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  onChange={handleFileChange}
                  accept=".txt,.pdf,.doc,.docx,.csv,.json"
                />
                
                <div className="flex items-center gap-2 sm:gap-2.5 relative z-10">
                  {/* Delete/Clear Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      clearChat()
                    }}
                    className="h-10 w-10 sm:h-11 sm:w-11 p-0 text-gray-500 dark:text-gray-400 hover:bg-red-50/80 dark:hover:bg-red-900/40 hover:text-red-600 dark:hover:text-red-400 hover:border-red-200 dark:hover:border-red-800 rounded-lg transition-all duration-200 border border-transparent backdrop-blur-sm flex-shrink-0"
                    title="Clear chat"
                    type="button"
                  >
                    <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                  </Button>

                  {/* Upload Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      handleUploadClick()
                    }}
                    className="h-10 w-10 sm:h-11 sm:w-11 p-0 text-gray-500 dark:text-gray-400 hover:bg-blue-50/80 dark:hover:bg-blue-900/40 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-blue-800 rounded-lg transition-all duration-200 border border-transparent backdrop-blur-sm flex-shrink-0"
                    title="Upload file"
                    type="button"
                  >
                    <Paperclip className="w-4 h-4 sm:w-5 sm:h-5" />
                  </Button>

                  {/* Voice Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      handleVoiceClick()
                    }}
                    className={`h-10 w-10 sm:h-11 sm:w-11 p-0 rounded-lg transition-all duration-200 border backdrop-blur-sm flex-shrink-0 ${
                      isRecording 
                        ? 'text-red-600 dark:text-red-400 bg-red-50/80 dark:bg-red-900/50 border-red-200 dark:border-red-800 animate-pulse shadow-md' 
                        : 'text-gray-500 dark:text-gray-400 hover:bg-purple-50/80 dark:hover:bg-purple-900/40 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-200 dark:hover:border-purple-800 border-transparent'
                    }`}
                    title={isRecording ? "Stop recording" : "Start voice input"}
                    type="button"
                  >
                    <Mic className="w-4 h-4 sm:w-5 sm:h-5" />
                  </Button>

                  {/* Input Field */}
                  <div className="flex-1 min-w-0">
                    <Input
                      ref={inputRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder={placeholder}
                      disabled={isLoading}
                      className="w-full h-10 sm:h-11 rounded-xl border-gray-300/50 dark:border-gray-600/50 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-200/50 dark:focus:ring-blue-800/50 transition-all px-3 sm:px-4 text-xs sm:text-sm shadow-inner"
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>

                  {/* Send Button */}
                  <Button
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      handleSend()
                    }}
                    disabled={!input.trim() || isLoading}
                    className="h-10 w-10 sm:h-12 sm:w-12 p-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white rounded-xl shadow-[0_4px_14px_0_rgba(99,102,241,0.4)] hover:shadow-[0_6px_20px_0_rgba(99,102,241,0.5)] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center flex-shrink-0 transform hover:scale-105 active:scale-95"
                    type="button"
                    title="Send message"
                  >
                    {isLoading ? (
                      <Loader2 className="w-5 h-5 sm:w-6 sm:h-6 animate-spin" />
                    ) : (
                      <Send className="w-5 h-5 sm:w-6 sm:h-6" />
                    )}
                  </Button>
                </div>
              </div>
          </>
        </Card>
        </div>,
        document.body
      )}
    </>
  )
}

