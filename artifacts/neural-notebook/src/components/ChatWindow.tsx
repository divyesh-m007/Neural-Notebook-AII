import { useEffect, useRef } from 'react';
import { ChatMessage } from './ChatMessage';
import { Loader } from './Loader';
import type { Message } from '../hooks/useChat';

interface ChatWindowProps {
  messages: Message[];
  isTyping: boolean;
}

export function ChatWindow({ messages, isTyping }: ChatWindowProps) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="flex-1 overflow-y-auto p-6 scroll-smooth custom-scrollbar">
      <div className="max-w-3xl mx-auto w-full">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        {isTyping && (
          <div className="flex w-full mb-6 justify-start">
            <div className="flex max-w-[80%] gap-4 flex-row">
              <div className="flex-shrink-0 mt-1">
                <div className="w-8 h-8 rounded-xl bg-cyan-950 neon-border glow-cyan text-cyan-400 flex items-center justify-center">
                  <span className="animate-pulse">●</span>
                </div>
              </div>
              <div className="px-5 py-3 rounded-2xl glass-panel rounded-tl-sm neon-border">
                <Loader />
              </div>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>
    </div>
  );
}