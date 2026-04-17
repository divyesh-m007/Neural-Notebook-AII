import { FileText, Image as ImageIcon, FileArchive, File, BrainCircuit } from 'lucide-react';
import { UploadZone } from './UploadZone';
import { motion } from 'framer-motion';
import type { FileType } from '../hooks/useFiles';

interface SidebarProps {
  files: FileType[];
  activeFileId: string | null;
  onUpload: (file: File) => void;
  onSelectFile: (id: string) => void;
}

export function Sidebar({ files, activeFileId, onUpload, onSelectFile }: SidebarProps) {
  const getFileIcon = (type: string) => {
    if (type.includes('image')) return <ImageIcon className="w-4 h-4 text-purple-400" />;
    if (type.includes('pdf')) return <FileArchive className="w-4 h-4 text-red-400" />;
    if (type.includes('text') || type.includes('markdown')) return <FileText className="w-4 h-4 text-blue-400" />;
    return <File className="w-4 h-4 text-gray-400" />;
  };

  return (
    <div className="w-72 h-full flex flex-col border-r border-white/5 bg-card/50 backdrop-blur-xl">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-cyan-950 flex items-center justify-center neon-border glow-cyan">
          <BrainCircuit className="w-6 h-6 text-cyan-400" />
        </div>
        <div>
          <h1 className="text-base font-bold tracking-wider text-white">NEURAL</h1>
          <h2 className="text-xs font-mono text-cyan-400 tracking-[0.2em] uppercase">Notebook AI</h2>
        </div>
      </div>

      <div className="px-4 py-2 flex-1 overflow-y-auto custom-scrollbar">
        <div className="mb-6">
          <h3 className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-3 px-2">Data Links</h3>
          <UploadZone onUpload={onUpload} />
        </div>

        <div className="space-y-2">
          {files.map((file, i) => (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              key={file.id}
              onClick={() => onSelectFile(file.id)}
              className={`group flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                activeFileId === file.id
                  ? 'bg-cyan-950/30 neon-border glow-cyan'
                  : 'hover:bg-white/5 border border-transparent'
              }`}
            >
              <div className={`p-2 rounded-lg ${activeFileId === file.id ? 'bg-cyan-900/50' : 'bg-black/30'}`}>
                {getFileIcon(file.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white/90 truncate">{file.name}</p>
                <p className="text-xs text-white/40 font-mono">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            </motion.div>
          ))}
          {files.length === 0 && (
            <div className="text-center p-4 text-sm text-white/30 font-mono">
              No active data nodes
            </div>
          )}
        </div>
      </div>
    </div>
  );
}