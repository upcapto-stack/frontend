'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Button } from './ui/Button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { MessageSquare, X, Send, Bot, User, Minimize2, Maximize2, Loader2, Trash2 } from 'lucide-react';
export default function AIChatbot({ position = 'bottom-right', initialMessages = [], apiEndpoint = '/api/chat', placeholder = 'Type your message...', title = 'AI Assistant', showHeader = true }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [messages, setMessages] = useState(initialMessages);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [currentStep, setCurrentStep] = useState('');
    const [showDataFlow, setShowDataFlow] = useState(false);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);
    // Ensure component only renders on client
    useEffect(() => {
        setMounted(true);
    }, []);
    // Debug: Log when isOpen changes
    useEffect(() => {
        console.log('Chat state changed - isOpen:', isOpen, 'isMinimized:', isMinimized);
    }, [isOpen, isMinimized]);
    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);
    // Focus input when chat opens
    useEffect(() => {
        if (isOpen && !isMinimized) {
            setTimeout(() => {
                inputRef.current?.focus();
            }, 100);
        }
    }, [isOpen, isMinimized]);
    const handleSend = async () => {
        if (!input.trim() || isLoading)
            return;
        const userMessage = {
            id: Date.now().toString(),
            role: 'user',
            content: input.trim(),
            timestamp: new Date()
        };
        setMessages(prev => [...prev, userMessage]);
        const userInput = input.trim();
        setInput('');
        setIsLoading(true);
        setCurrentStep('Processing your query...');
        try {
            // Step 1: Query Embedding (Backend में होगा)
            setCurrentStep('Step 1: Converting query to vector embedding...');
            // Step 2: Vector Search (Backend में होगा)
            setCurrentStep('Step 2: Searching document index...');
            // Step 3: Context Retrieval (Backend में होगा)
            setCurrentStep('Step 3: Retrieving relevant context...');
            // Step 4: Prompt Augmentation (Backend में होगा)
            setCurrentStep('Step 4: Augmenting prompt with context...');
            // Step 5: Answer Generation (Backend में होगा)
            setCurrentStep('Step 5: Generating answer with GPT-4o...');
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
                    top_k: 5 // Number of chunks to retrieve
                })
            });
            if (!response.ok) {
                throw new Error(`API error: ${response.statusText}`);
            }
            const data = await response.json();
            // Parse response with data flow information
            const aiResponse = data.response || // Standard format
                data.answer || // Alternative format
                data.text || // Simple text format
                data.message || // Message format
                data.data?.response || // Nested response
                data.result?.text || // Result format
                data.choices?.[0]?.message?.content || // OpenAI-like format
                data.results?.[0]?.text || // Array format
                (typeof data === 'string' ? data : null) || // Direct string
                'I apologize, but I encountered an error processing your request.';
            // Extract metadata and sources
            const sources = data.metadata?.sources || data.sources || [];
            const dataFlow = data.metadata?.data_flow || data.dataFlow || {};
            const assistantMessage = {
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
            };
            setMessages(prev => [...prev, assistantMessage]);
            setCurrentStep('');
        }
        catch (error) {
            console.error('Chat error:', error);
            const errorMessage = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: 'Sorry, I encountered an error. Please try again later.',
                timestamp: new Date()
            };
            setMessages(prev => [...prev, errorMessage]);
            setCurrentStep('');
        }
        finally {
            setIsLoading(false);
        }
    };
    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };
    const clearChat = () => {
        setMessages([]);
    };
    const getPositionClasses = () => {
        switch (position) {
            case 'bottom-left':
                return 'bottom-4 left-4';
            case 'top-right':
                return 'top-4 right-4';
            case 'top-left':
                return 'top-4 left-4';
            default:
                return 'bottom-4 right-4';
        }
    };
    // Welcome message
    useEffect(() => {
        if (isOpen && messages.length === 0) {
            const welcomeMessage = {
                id: 'welcome',
                role: 'assistant',
                content: 'Hello! I\'m your AI assistant. How can I help you today?',
                timestamp: new Date()
            };
            setMessages([welcomeMessage]);
        }
    }, [isOpen]);
    // Don't render on server
    if (!mounted) {
        return null;
    }
    const handleOpenChat = () => {
        console.log('Opening chat...', isOpen);
        setIsOpen(true);
    };
    const chatButton = !isOpen ? (_jsxs("button", { onClick: (e) => {
            e.preventDefault();
            e.stopPropagation();
            handleOpenChat();
        }, className: `fixed ${getPositionClasses()} z-[9999] w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 flex items-center justify-center group cursor-pointer`, "aria-label": "Open AI Chatbot", style: {
            position: 'fixed',
            zIndex: 9999,
            bottom: '1rem',
            right: '1rem'
        }, children: [_jsx(MessageSquare, { className: "w-7 h-7 group-hover:scale-110 transition-transform" }), _jsx("span", { className: "absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full animate-pulse border-2 border-white" })] })) : null;
    return (_jsxs(_Fragment, { children: [typeof window !== 'undefined' && chatButton && createPortal(chatButton, document.body), typeof window !== 'undefined' && isOpen && createPortal(_jsx("div", { className: "fixed inset-0 z-[9998] pointer-events-none", style: { zIndex: 9998 }, children: _jsxs(Card, { className: `fixed ${getPositionClasses()} z-[9999] w-96 h-[600px] flex flex-col shadow-2xl border-2 border-blue-200 dark:border-blue-800 bg-white dark:bg-gray-900 transition-all duration-300 ${isMinimized ? 'h-16' : ''} pointer-events-auto`, style: { zIndex: 9999 }, onClick: (e) => e.stopPropagation(), children: [showHeader && (_jsxs(CardHeader, { className: "bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 flex flex-row items-center justify-between", children: [_jsxs("div", { className: "flex items-center space-x-2", children: [_jsx("div", { className: "w-8 h-8 bg-white/20 rounded-full flex items-center justify-center", children: _jsx(Bot, { className: "w-5 h-5" }) }), _jsx(CardTitle, { className: "text-white text-lg font-semibold", children: title })] }), _jsxs("div", { className: "flex items-center space-x-2", children: [_jsx(Button, { variant: "ghost", size: "sm", onClick: (e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                clearChat();
                                            }, className: "text-white hover:bg-white/20 h-8 w-8 p-0", title: "Clear chat", type: "button", children: _jsx(Trash2, { className: "w-4 h-4" }) }), _jsx(Button, { variant: "ghost", size: "sm", onClick: (e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                setIsMinimized(!isMinimized);
                                            }, className: "text-white hover:bg-white/20 h-8 w-8 p-0", title: isMinimized ? "Maximize" : "Minimize", type: "button", children: isMinimized ? _jsx(Maximize2, { className: "w-4 h-4" }) : _jsx(Minimize2, { className: "w-4 h-4" }) }), _jsx(Button, { variant: "ghost", size: "sm", onClick: (e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                setIsOpen(false);
                                            }, className: "text-white hover:bg-white/20 h-8 w-8 p-0", title: "Close chat", type: "button", children: _jsx(X, { className: "w-4 h-4" }) })] })] })), !isMinimized && (_jsxs(_Fragment, { children: [_jsxs(CardContent, { className: "flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-950", children: [messages.map((message) => (_jsxs("div", { className: `flex items-start space-x-3 ${message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`, children: [_jsx("div", { className: `w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${message.role === 'user'
                                                        ? 'bg-blue-600 text-white'
                                                        : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'}`, children: message.role === 'user' ? (_jsx(User, { className: "w-4 h-4" })) : (_jsx(Bot, { className: "w-4 h-4" })) }), _jsxs("div", { className: `flex-1 rounded-lg px-4 py-2 max-w-[80%] ${message.role === 'user'
                                                        ? 'bg-blue-600 text-white rounded-br-none'
                                                        : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-bl-none'}`, children: [_jsx("p", { className: "text-sm whitespace-pre-wrap break-words", children: message.content }), message.role === 'assistant' && message.dataFlow && (_jsxs("div", { className: "mt-2 pt-2 border-t border-gray-200 dark:border-gray-600", children: [_jsxs("div", { className: "flex items-center justify-between text-xs", children: [_jsxs("span", { className: "text-gray-500 dark:text-gray-400", children: ["Model: ", message.dataFlow.model || 'azure-openai-gpt4o'] }), message.dataFlow.tokens_used && (_jsxs("span", { className: "text-gray-500 dark:text-gray-400", children: ["Tokens: ", message.dataFlow.tokens_used] }))] }), message.dataFlow.chunks_retrieved && message.dataFlow.chunks_retrieved > 0 && (_jsxs("div", { className: "text-xs text-gray-500 dark:text-gray-400 mt-1", children: ["Retrieved ", message.dataFlow.chunks_retrieved, " document chunk(s)"] }))] })), message.role === 'assistant' && message.sources && message.sources.length > 0 && (_jsxs("div", { className: "mt-2 pt-2 border-t border-gray-200 dark:border-gray-600", children: [_jsx("p", { className: "text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1", children: "Sources:" }), _jsx("div", { className: "space-y-1", children: message.sources.slice(0, 3).map((source, idx) => (_jsxs("div", { className: "text-xs text-gray-500 dark:text-gray-400 flex items-center justify-between", children: [_jsx("span", { className: "truncate flex-1", children: source.filename }), _jsxs("span", { className: "ml-2 text-gray-400", children: [(source.relevance_score * 100).toFixed(0), "%"] })] }, idx))) })] })), _jsx("p", { className: `text-xs mt-1 ${message.role === 'user' ? 'text-blue-100' : 'text-gray-500'}`, children: message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) })] })] }, message.id))), isLoading && (_jsxs("div", { className: "flex items-start space-x-3", children: [_jsx("div", { className: "w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center", children: _jsx(Bot, { className: "w-4 h-4 text-white" }) }), _jsx("div", { className: "bg-white dark:bg-gray-800 rounded-lg px-4 py-3 border border-gray-200 dark:border-gray-700 flex-1", children: currentStep ? (_jsxs("div", { className: "space-y-2", children: [_jsxs("div", { className: "flex items-center space-x-2", children: [_jsx(Loader2, { className: "w-4 h-4 animate-spin text-blue-600" }), _jsx("p", { className: "text-sm text-gray-700 dark:text-gray-300", children: currentStep })] }), _jsxs("div", { className: "flex space-x-1", children: [_jsx("div", { className: "w-2 h-2 bg-blue-400 rounded-full animate-bounce", style: { animationDelay: '0ms' } }), _jsx("div", { className: "w-2 h-2 bg-blue-400 rounded-full animate-bounce", style: { animationDelay: '150ms' } }), _jsx("div", { className: "w-2 h-2 bg-blue-400 rounded-full animate-bounce", style: { animationDelay: '300ms' } })] })] })) : (_jsxs("div", { className: "flex space-x-1", children: [_jsx("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce", style: { animationDelay: '0ms' } }), _jsx("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce", style: { animationDelay: '150ms' } }), _jsx("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce", style: { animationDelay: '300ms' } })] })) })] })), _jsx("div", { ref: messagesEndRef })] }), _jsxs("div", { className: "p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900", children: [_jsxs("div", { className: "flex items-center space-x-2", children: [_jsx(Input, { ref: inputRef, value: input, onChange: (e) => setInput(e.target.value), onKeyPress: handleKeyPress, placeholder: placeholder, disabled: isLoading, className: "flex-1" }), _jsx(Button, { onClick: (e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        handleSend();
                                                    }, disabled: !input.trim() || isLoading, className: "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white", type: "button", children: isLoading ? (_jsx(Loader2, { className: "w-4 h-4 animate-spin" })) : (_jsx(Send, { className: "w-4 h-4" })) })] }), _jsx("p", { className: "text-xs text-gray-500 mt-2 text-center", children: "Press Enter to send \u2022 AI may make mistakes. Verify important information." })] })] }))] }) }), document.body)] }));
}
