export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}
interface AIChatbotProps {
    position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
    initialMessages?: Message[];
    apiEndpoint?: string;
    placeholder?: string;
    title?: string;
    showHeader?: boolean;
}
export default function AIChatbot({ position, initialMessages, apiEndpoint, placeholder, title, showHeader }: AIChatbotProps): import("react/jsx-runtime").JSX.Element;
export {};
