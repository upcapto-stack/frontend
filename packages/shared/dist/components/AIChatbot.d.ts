export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
    sources?: Array<{
        filename: string;
        chunk_index: number;
        relevance_score: number;
        text_preview?: string;
    }>;
    dataFlow?: {
        query_embedded?: boolean;
        vector_search_performed?: boolean;
        context_retrieved?: boolean;
        answer_generated?: boolean;
        chunks_retrieved?: number;
        model?: string;
        tokens_used?: number;
    };
}
interface AIChatbotProps {
    position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
    initialMessages?: Message[];
    apiEndpoint?: string;
    placeholder?: string;
    title?: string;
    showHeader?: boolean;
}
export default function AIChatbot({ position, initialMessages, apiEndpoint, placeholder, title, showHeader }: AIChatbotProps): import("react/jsx-runtime").JSX.Element | null;
export {};
