import { useState } from 'react';
import { SendHorizontal } from 'lucide-react';

interface InputBarProps {
  onSendMessage: (msg: string) => void;
  disabled?: boolean;
}

export function InputBar({ onSendMessage, disabled }: InputBarProps) {
  const [input, setInput] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <div className="p-4 bg-card/30 backdrop-blur-md border-t border-white/5">
      <form
        onSubmit={handleSubmit}
        className={`relative flex items-center p-1 rounded-2xl transition-all duration-300 bg-black/40 border ${
          isFocused ? 'border-cyan-500/50 glow-cyan' : 'border-white/10'
        }`}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Transmit query to neural network..."
          disabled={disabled}
          className="flex-1 bg-transparent border-none outline-none px-4 py-3 text-sm text-white placeholder:text-white/30 focus:ring-0 disabled:opacity-50 font-mono"
        />
        <button
          type="submit"
          disabled={!input.trim() || disabled}
          className="p-3 mr-1 rounded-xl bg-cyan-500 text-black font-bold transition-all disabled:opacity-50 disabled:bg-white/10 disabled:text-white/30 hover:bg-cyan-400 hover:glow-cyan focus:outline-none"
        >
          <SendHorizontal className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}