import { useState } from 'react';

export type FileType = {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedAt: Date;
  summary?: string;
  topics?: string[];
};

export function useFiles() {
  const [files, setFiles] = useState<FileType[]>([]);
  const [activeFileId, setActiveFileId] = useState<string | null>(null);

  const addFile = (file: File) => {
    const newFile: FileType = {
      id: Math.random().toString(36).substring(7),
      name: file.name,
      type: file.type || 'application/octet-stream',
      size: file.size,
      uploadedAt: new Date(),
      summary: `This document contains complex patterns and potential insights related to its core subject matter. Initial scan indicates several structural correlations that warrant deeper analysis.`,
      topics: ['Neural Networks', 'Quantum Physics', 'Cybernetics', 'Advanced Computation'].sort(() => 0.5 - Math.random()).slice(0, 3)
    };
    
    setFiles(prev => [...prev, newFile]);
    setActiveFileId(newFile.id);
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
    if (activeFileId === id) {
      setActiveFileId(null);
    }
  };

  return {
    files,
    activeFileId,
    setActiveFileId,
    addFile,
    removeFile,
    activeFile: files.find(f => f.id === activeFileId)
  };
}