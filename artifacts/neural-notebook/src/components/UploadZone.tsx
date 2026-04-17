import { useState, useCallback } from 'react';
import { UploadCloud } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface UploadZoneProps {
  onUpload: (file: File) => void;
}

export function UploadZone({ onUpload }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onUpload(e.dataTransfer.files[0]);
    }
  }, [onUpload]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onUpload(e.target.files[0]);
    }
  }, [onUpload]);

  return (
    <div
      className={`relative w-full rounded-2xl border-2 border-dashed transition-colors duration-300 overflow-hidden cursor-pointer ${
        isDragging ? 'border-cyan-400 bg-cyan-950/20' : 'border-white/10 hover:border-white/20 bg-black/20'
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        type="file"
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        onChange={handleFileInput}
        accept=".pdf,image/*,.txt,.md,.doc,.docx"
      />
      
      <div className="flex flex-col items-center justify-center p-6 text-center">
        <UploadCloud className={`w-8 h-8 mb-3 transition-colors ${isDragging ? 'text-cyan-400' : 'text-white/40'}`} />
        <p className="text-sm font-medium text-white/80 mb-1">Upload Data Core</p>
        <p className="text-xs text-white/40">Drag & drop or click to select</p>
      </div>

      <AnimatePresence>
        {isDragging && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none glow-cyan-strong mix-blend-screen"
          />
        )}
      </AnimatePresence>
    </div>
  );
}