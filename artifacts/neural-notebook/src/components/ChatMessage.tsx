import { motion } from 'framer-motion';
import { BrainCircuit, User } from 'lucide-react';
import type { Message } from '../hooks/useChat';

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isAi = message.role === 'ai';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex w-full mb-6 ${isAi ? 'justify-start' : 'justify-end'}`}
    >
      <div className={`flex max-w-[80%] gap-4 ${isAi ? 'flex-row' : 'flex-row-reverse'}`}>
        <div className="flex-shrink-0 mt-1">
          <div
            className={`w-8 h-8 rounded-xl flex items-center justify-center ${
              isAi
                ? 'bg-cyan-950 neon-border glow-cyan text-cyan-400'
                : 'bg-purple-900/50 border border-purple-500/30 text-purple-400'
            }`}
          >
            {isAi ? <BrainCircuit className="w-5 h-5" /> : <User className="w-5 h-5" />}
          </div>
        </div>

        <div
          className={`px-5 py-4 rounded-2xl text-sm leading-relaxed ${
            isAi
              ? 'glass-panel text-white/90 rounded-tl-sm neon-border'
              : 'bg-gradient-to-br from-purple-900/40 to-blue-900/40 border border-purple-500/20 text-white rounded-tr-sm glow-purple'
          }`}
        >
          {message.content}
        </div>
      </div>
    </motion.div>
  );
}