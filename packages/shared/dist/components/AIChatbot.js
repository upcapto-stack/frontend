'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Button } from './ui/Button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { MessageSquare, X, Send, Bot, User, Loader2, Trash2, Mic, Paperclip } from 'lucide-react';
export default function AIChatbot({ position = 'bottom-right', initialMessages = [], apiEndpoint = '/api/chat', placeholder = 'Type your message...', title = 'Etelios Co-Founder', showHeader = true }) {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState(initialMessages);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [currentStep, setCurrentStep] = useState('');
    const [showDataFlow, setShowDataFlow] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);
    const chatCardRef = useRef(null);
    const fileInputRef = useRef(null);
    const recognitionRef = useRef(null);
    // Ensure component only renders on client
    useEffect(() => {
        setMounted(true);
    }, []);
    // Debug: Log when isOpen changes
    useEffect(() => {
        console.log('Chat state changed - isOpen:', isOpen);
    }, [isOpen]);
    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);
    // Focus input when chat opens
    useEffect(() => {
        if (isOpen) {
            setTimeout(() => {
                inputRef.current?.focus();
            }, 100);
        }
    }, [isOpen]);
    // Handle click outside to close
    useEffect(() => {
        if (!isOpen)
            return;
        const handleClickOutside = (event) => {
            if (chatCardRef.current && !chatCardRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        // Add event listener with a small delay to avoid immediate close
        const timeoutId = setTimeout(() => {
            document.addEventListener('mousedown', handleClickOutside);
        }, 100);
        return () => {
            clearTimeout(timeoutId);
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);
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
    const handleClose = () => {
        // Stop any active recording
        if (isRecording && recognitionRef.current) {
            recognitionRef.current.stop();
            recognitionRef.current = null;
            setIsRecording(false);
        }
        setIsOpen(false);
    };
    const handleVoiceClick = () => {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            alert('Voice recognition is not supported in your browser. Please use Chrome or Edge.');
            return;
        }
        if (isRecording) {
            // Stop recording
            if (recognitionRef.current) {
                recognitionRef.current.stop();
                recognitionRef.current = null;
            }
            setIsRecording(false);
            return;
        }
        // Start voice recognition
        const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setInput(prev => prev + (prev ? ' ' : '') + transcript);
            setIsRecording(false);
            recognitionRef.current = null;
        };
        recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            setIsRecording(false);
            recognitionRef.current = null;
            if (event.error !== 'no-speech') {
                alert('Voice recognition error. Please try again.');
            }
        };
        recognition.onend = () => {
            setIsRecording(false);
            recognitionRef.current = null;
        };
        recognitionRef.current = recognition;
        setIsRecording(true);
        recognition.start();
    };
    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };
    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            // Handle file upload - you can extend this to send file to API
            const reader = new FileReader();
            reader.onload = (event) => {
                const fileContent = event.target?.result;
                // For now, just add a message about the file
                const fileMessage = {
                    id: Date.now().toString(),
                    role: 'user',
                    content: `📎 Uploaded file: ${file.name} (${(file.size / 1024).toFixed(2)} KB)`,
                    timestamp: new Date()
                };
                setMessages(prev => [...prev, fileMessage]);
                // You can send file to API here
                // handleSendFile(file)
            };
            reader.readAsText(file);
            // Reset file input
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };
    const getPositionClasses = () => {
        switch (position) {
            case 'bottom-left':
                return 'bottom-2 left-2 sm:bottom-4 sm:left-4';
            case 'top-right':
                return 'top-2 right-2 sm:top-4 sm:right-4';
            case 'top-left':
                return 'top-2 left-2 sm:top-4 sm:left-4';
            default:
                return 'bottom-2 right-2 sm:bottom-4 sm:right-4';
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
        }, className: `fixed ${getPositionClasses()} z-[9999] w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group cursor-pointer border-2 border-white/20 backdrop-blur-sm`, "aria-label": "Open Etelios Co-Founder Chat", style: {
            position: 'fixed',
            zIndex: 9999,
            bottom: position === 'bottom-left' ? '1rem' : position === 'top-left' ? 'auto' : position === 'top-right' ? 'auto' : '1rem',
            right: position === 'bottom-right' || position === 'top-right' ? '1rem' : 'auto',
            left: position === 'bottom-left' || position === 'top-left' ? '1rem' : 'auto',
            top: position === 'top-left' || position === 'top-right' ? '1rem' : 'auto'
        }, children: [_jsx(MessageSquare, { className: "w-6 h-6 sm:w-7 sm:h-7 group-hover:scale-110 transition-transform drop-shadow-lg" }), _jsx("span", { className: "absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-red-500 rounded-full animate-pulse border-2 border-white shadow-lg" })] })) : null;
    return (_jsxs(_Fragment, { children: [typeof window !== 'undefined' && chatButton && createPortal(chatButton, document.body), typeof window !== 'undefined' && isOpen && createPortal(_jsx("div", { className: "fixed inset-0 z-[9998] pointer-events-auto", style: { zIndex: 9998 }, onClick: handleClose, children: _jsxs(Card, { ref: chatCardRef, className: "fixed z-[9999] w-[calc(100vw-1rem)] sm:w-96 h-[calc(100vh-1rem)] sm:h-[600px] max-h-[95vh] sm:max-h-[90vh] flex flex-col shadow-2xl border-2 border-blue-200 dark:border-blue-800 bg-white dark:bg-gray-900 transition-all duration-300 pointer-events-auto rounded-xl overflow-hidden relative left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 sm:left-auto sm:top-auto sm:translate-x-0 sm:translate-y-0 sm:bottom-4 sm:right-4", style: { zIndex: 9999 }, onClick: (e) => e.stopPropagation(), children: [showHeader && (_jsx(CardHeader, { className: "bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white p-3 sm:p-4 flex flex-row items-center justify-between shadow-lg", children: _jsxs("div", { className: "flex items-center space-x-2 sm:space-x-3 min-w-0 flex-1", children: [_jsx(Button, { variant: "ghost", size: "sm", onClick: (e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            handleClose();
                                        }, className: "bg-red-500 hover:bg-red-600 text-white h-8 w-8 sm:h-9 sm:w-9 p-0 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg flex-shrink-0", title: "Close chat", type: "button", children: _jsx(X, { className: "w-4 h-4" }) }), _jsx("div", { className: "w-9 h-9 sm:w-11 sm:h-11 bg-white/20 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm border border-white/10 flex-shrink-0", children: _jsx(Bot, { className: "w-5 h-5 sm:w-6 sm:h-6" }) }), _jsxs("div", { className: "min-w-0 flex-1", children: [_jsx(CardTitle, { className: "text-white text-base sm:text-lg font-bold tracking-tight truncate", children: title }), _jsx("p", { className: "text-xs text-white/90 font-medium hidden sm:block", children: "Your AI Assistant" })] })] }) })), _jsxs(_Fragment, { children: [_jsxs(CardContent, { className: "flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900", children: [messages.map((message) => (_jsxs("div", { className: `flex items-start space-x-3 ${message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`, children: [_jsx("div", { className: `w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center flex-shrink-0 ${message.role === 'user'
                                                        ? 'bg-blue-600 text-white'
                                                        : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'}`, children: message.role === 'user' ? (_jsx(User, { className: "w-3.5 h-3.5 sm:w-4 sm:h-4" })) : (_jsx(Bot, { className: "w-3.5 h-3.5 sm:w-4 sm:h-4" })) }), _jsxs("div", { className: `flex-1 rounded-lg px-3 py-2 sm:px-4 sm:py-2 max-w-[85%] sm:max-w-[80%] ${message.role === 'user'
                                                        ? 'bg-blue-600 text-white rounded-br-none'
                                                        : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-bl-none'}`, children: [_jsx("p", { className: "text-xs sm:text-sm whitespace-pre-wrap break-words", children: message.content }), message.role === 'assistant' && message.dataFlow && (_jsxs("div", { className: "mt-2 pt-2 border-t border-gray-200 dark:border-gray-600", children: [_jsxs("div", { className: "flex items-center justify-between text-xs", children: [_jsxs("span", { className: "text-gray-500 dark:text-gray-400", children: ["Model: ", message.dataFlow.model || 'azure-openai-gpt4o'] }), message.dataFlow.tokens_used && (_jsxs("span", { className: "text-gray-500 dark:text-gray-400", children: ["Tokens: ", message.dataFlow.tokens_used] }))] }), message.dataFlow.chunks_retrieved && message.dataFlow.chunks_retrieved > 0 && (_jsxs("div", { className: "text-xs text-gray-500 dark:text-gray-400 mt-1", children: ["Retrieved ", message.dataFlow.chunks_retrieved, " document chunk(s)"] }))] })), message.role === 'assistant' && message.sources && message.sources.length > 0 && (_jsxs("div", { className: "mt-2 pt-2 border-t border-gray-200 dark:border-gray-600", children: [_jsx("p", { className: "text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1", children: "Sources:" }), _jsx("div", { className: "space-y-1", children: message.sources.slice(0, 3).map((source, idx) => (_jsxs("div", { className: "text-xs text-gray-500 dark:text-gray-400 flex items-center justify-between", children: [_jsx("span", { className: "truncate flex-1", children: source.filename }), _jsxs("span", { className: "ml-2 text-gray-400", children: [(source.relevance_score * 100).toFixed(0), "%"] })] }, idx))) })] })), _jsx("p", { className: `text-xs mt-1 ${message.role === 'user' ? 'text-blue-100' : 'text-gray-500'}`, children: message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) })] })] }, message.id))), isLoading && (_jsxs("div", { className: "flex items-start space-x-3", children: [_jsx("div", { className: "w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center", children: _jsx(Bot, { className: "w-4 h-4 text-white" }) }), _jsx("div", { className: "bg-white dark:bg-gray-800 rounded-lg px-4 py-3 border border-gray-200 dark:border-gray-700 flex-1", children: currentStep ? (_jsxs("div", { className: "space-y-2", children: [_jsxs("div", { className: "flex items-center space-x-2", children: [_jsx(Loader2, { className: "w-4 h-4 animate-spin text-blue-600" }), _jsx("p", { className: "text-sm text-gray-700 dark:text-gray-300", children: currentStep })] }), _jsxs("div", { className: "flex space-x-1", children: [_jsx("div", { className: "w-2 h-2 bg-blue-400 rounded-full animate-bounce", style: { animationDelay: '0ms' } }), _jsx("div", { className: "w-2 h-2 bg-blue-400 rounded-full animate-bounce", style: { animationDelay: '150ms' } }), _jsx("div", { className: "w-2 h-2 bg-blue-400 rounded-full animate-bounce", style: { animationDelay: '300ms' } })] })] })) : (_jsxs("div", { className: "flex space-x-1", children: [_jsx("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce", style: { animationDelay: '0ms' } }), _jsx("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce", style: { animationDelay: '150ms' } }), _jsx("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce", style: { animationDelay: '300ms' } })] })) })] })), _jsx("div", { ref: messagesEndRef })] }), _jsxs("div", { className: "p-3 sm:p-4 border-t border-gray-200/50 dark:border-gray-700/50 bg-gradient-to-b from-white/80 via-gray-50/60 to-white/80 dark:from-gray-900/80 dark:via-gray-950/60 dark:to-gray-900/80 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] relative before:absolute before:inset-0 before:rounded-t-xl before:bg-gradient-to-b before:from-white/20 before:to-transparent before:pointer-events-none", children: [_jsx("input", { ref: fileInputRef, type: "file", className: "hidden", onChange: handleFileChange, accept: ".txt,.pdf,.doc,.docx,.csv,.json" }), _jsxs("div", { className: "flex items-center gap-2 sm:gap-2.5 relative z-10", children: [_jsx(Button, { variant: "ghost", size: "sm", onClick: (e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        clearChat();
                                                    }, className: "h-10 w-10 sm:h-11 sm:w-11 p-0 text-gray-500 dark:text-gray-400 hover:bg-red-50/80 dark:hover:bg-red-900/40 hover:text-red-600 dark:hover:text-red-400 hover:border-red-200 dark:hover:border-red-800 rounded-lg transition-all duration-200 border border-transparent backdrop-blur-sm flex-shrink-0", title: "Clear chat", type: "button", children: _jsx(Trash2, { className: "w-4 h-4 sm:w-5 sm:h-5" }) }), _jsx(Button, { variant: "ghost", size: "sm", onClick: (e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        handleUploadClick();
                                                    }, className: "h-10 w-10 sm:h-11 sm:w-11 p-0 text-gray-500 dark:text-gray-400 hover:bg-blue-50/80 dark:hover:bg-blue-900/40 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-blue-800 rounded-lg transition-all duration-200 border border-transparent backdrop-blur-sm flex-shrink-0", title: "Upload file", type: "button", children: _jsx(Paperclip, { className: "w-4 h-4 sm:w-5 sm:h-5" }) }), _jsx(Button, { variant: "ghost", size: "sm", onClick: (e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        handleVoiceClick();
                                                    }, className: `h-10 w-10 sm:h-11 sm:w-11 p-0 rounded-lg transition-all duration-200 border backdrop-blur-sm flex-shrink-0 ${isRecording
                                                        ? 'text-red-600 dark:text-red-400 bg-red-50/80 dark:bg-red-900/50 border-red-200 dark:border-red-800 animate-pulse shadow-md'
                                                        : 'text-gray-500 dark:text-gray-400 hover:bg-purple-50/80 dark:hover:bg-purple-900/40 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-200 dark:hover:border-purple-800 border-transparent'}`, title: isRecording ? "Stop recording" : "Start voice input", type: "button", children: _jsx(Mic, { className: "w-4 h-4 sm:w-5 sm:h-5" }) }), _jsx("div", { className: "flex-1 min-w-0", children: _jsx(Input, { ref: inputRef, value: input, onChange: (e) => setInput(e.target.value), onKeyPress: handleKeyPress, placeholder: placeholder, disabled: isLoading, className: "w-full h-10 sm:h-11 rounded-xl border-gray-300/50 dark:border-gray-600/50 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-200/50 dark:focus:ring-blue-800/50 transition-all px-3 sm:px-4 text-xs sm:text-sm shadow-inner", onClick: (e) => e.stopPropagation() }) }), _jsx(Button, { onClick: (e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        handleSend();
                                                    }, disabled: !input.trim() || isLoading, className: "h-10 w-10 sm:h-12 sm:w-12 p-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white rounded-xl shadow-[0_4px_14px_0_rgba(99,102,241,0.4)] hover:shadow-[0_6px_20px_0_rgba(99,102,241,0.5)] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center flex-shrink-0 transform hover:scale-105 active:scale-95", type: "button", title: "Send message", children: isLoading ? (_jsx(Loader2, { className: "w-5 h-5 sm:w-6 sm:h-6 animate-spin" })) : (_jsx(Send, { className: "w-5 h-5 sm:w-6 sm:h-6" })) })] })] })] })] }) }), document.body)] }));
}
