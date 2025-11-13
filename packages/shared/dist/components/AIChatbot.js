'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useRef, useEffect } from 'react';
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
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);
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
        setInput('');
        setIsLoading(true);
        try {
            // Simulate API call - Replace with actual API endpoint
            const response = await fetch(apiEndpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: userMessage.content,
                    conversationHistory: messages
                })
            });
            const data = await response.json();
            // Flexible response parsing - supports multiple response formats
            // आपके custom model के response format के अनुसार automatically detect करता है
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
            const assistantMessage = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: aiResponse,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, assistantMessage]);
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
    return (_jsxs(_Fragment, { children: [!isOpen && (_jsxs("button", { onClick: () => setIsOpen(true), className: `fixed ${getPositionClasses()} z-50 w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 flex items-center justify-center group`, "aria-label": "Open AI Chatbot", children: [_jsx(MessageSquare, { className: "w-6 h-6 group-hover:scale-110 transition-transform" }), _jsx("span", { className: "absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse" })] })), isOpen && (_jsxs(Card, { className: `fixed ${getPositionClasses()} z-50 w-96 h-[600px] flex flex-col shadow-2xl border-2 border-blue-200 dark:border-blue-800 bg-white dark:bg-gray-900 transition-all duration-300 ${isMinimized ? 'h-16' : ''}`, children: [showHeader && (_jsxs(CardHeader, { className: "bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 flex flex-row items-center justify-between", children: [_jsxs("div", { className: "flex items-center space-x-2", children: [_jsx("div", { className: "w-8 h-8 bg-white/20 rounded-full flex items-center justify-center", children: _jsx(Bot, { className: "w-5 h-5" }) }), _jsx(CardTitle, { className: "text-white text-lg font-semibold", children: title })] }), _jsxs("div", { className: "flex items-center space-x-2", children: [_jsx(Button, { variant: "ghost", size: "sm", onClick: clearChat, className: "text-white hover:bg-white/20 h-8 w-8 p-0", title: "Clear chat", children: _jsx(Trash2, { className: "w-4 h-4" }) }), _jsx(Button, { variant: "ghost", size: "sm", onClick: () => setIsMinimized(!isMinimized), className: "text-white hover:bg-white/20 h-8 w-8 p-0", children: isMinimized ? _jsx(Maximize2, { className: "w-4 h-4" }) : _jsx(Minimize2, { className: "w-4 h-4" }) }), _jsx(Button, { variant: "ghost", size: "sm", onClick: () => setIsOpen(false), className: "text-white hover:bg-white/20 h-8 w-8 p-0", children: _jsx(X, { className: "w-4 h-4" }) })] })] })), !isMinimized && (_jsxs(_Fragment, { children: [_jsxs(CardContent, { className: "flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-950", children: [messages.map((message) => (_jsxs("div", { className: `flex items-start space-x-3 ${message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`, children: [_jsx("div", { className: `w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${message.role === 'user'
                                                    ? 'bg-blue-600 text-white'
                                                    : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'}`, children: message.role === 'user' ? (_jsx(User, { className: "w-4 h-4" })) : (_jsx(Bot, { className: "w-4 h-4" })) }), _jsxs("div", { className: `flex-1 rounded-lg px-4 py-2 max-w-[80%] ${message.role === 'user'
                                                    ? 'bg-blue-600 text-white rounded-br-none'
                                                    : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-bl-none'}`, children: [_jsx("p", { className: "text-sm whitespace-pre-wrap break-words", children: message.content }), _jsx("p", { className: `text-xs mt-1 ${message.role === 'user' ? 'text-blue-100' : 'text-gray-500'}`, children: message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) })] })] }, message.id))), isLoading && (_jsxs("div", { className: "flex items-start space-x-3", children: [_jsx("div", { className: "w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center", children: _jsx(Bot, { className: "w-4 h-4 text-white" }) }), _jsx("div", { className: "bg-white dark:bg-gray-800 rounded-lg px-4 py-2 border border-gray-200 dark:border-gray-700", children: _jsxs("div", { className: "flex space-x-1", children: [_jsx("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce", style: { animationDelay: '0ms' } }), _jsx("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce", style: { animationDelay: '150ms' } }), _jsx("div", { className: "w-2 h-2 bg-gray-400 rounded-full animate-bounce", style: { animationDelay: '300ms' } })] }) })] })), _jsx("div", { ref: messagesEndRef })] }), _jsxs("div", { className: "p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900", children: [_jsxs("div", { className: "flex items-center space-x-2", children: [_jsx(Input, { ref: inputRef, value: input, onChange: (e) => setInput(e.target.value), onKeyPress: handleKeyPress, placeholder: placeholder, disabled: isLoading, className: "flex-1" }), _jsx(Button, { onClick: handleSend, disabled: !input.trim() || isLoading, className: "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white", children: isLoading ? (_jsx(Loader2, { className: "w-4 h-4 animate-spin" })) : (_jsx(Send, { className: "w-4 h-4" })) })] }), _jsx("p", { className: "text-xs text-gray-500 mt-2 text-center", children: "Press Enter to send \u2022 AI may make mistakes. Verify important information." })] })] }))] }))] }));
}
