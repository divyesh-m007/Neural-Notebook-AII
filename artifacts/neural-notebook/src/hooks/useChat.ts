import { useState, useCallback } from 'react';

export type Message = {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: Date;
};

const AI_RESPONSES = [
  "Analyzing your documents... Based on the content, I can see that this document covers several key themes...",
  "Great question! Your uploaded files suggest the following insights...",
  "Based on my neural analysis of your document, here's what I found...",
  "I've processed your query against the knowledge base. Here are the key findings...",
  "Cross-referencing with your uploaded materials, the answer appears to be..."
];

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'ai',
      content: 'Neural Link established. Awaiting query input for cognitive synchronization.',
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = useCallback((content: string) => {
    const userMsg: Message = {
      id: Math.random().toString(36).substring(7),
      role: 'user',
      content,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const response = AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)];
      const aiMsg: Message = {
        id: Math.random().toString(36).substring(7),
        role: 'ai',
        content: response,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  }, []);

  return {
    messages,
    isTyping,
    sendMessage
  };
}