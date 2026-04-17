import { FileType } from '../hooks/useFiles';
import { motion } from 'framer-motion';
import { Brain, Cpu, Database, Activity } from 'lucide-react';

interface InsightsPanelProps {
  activeFile?: FileType;
}

export function InsightsPanel({ activeFile }: InsightsPanelProps) {
  if (!activeFile) {
    return (
      <div className="w-80 h-full border-l border-white/5 bg-card/50 backdrop-blur-xl p-6 flex flex-col items-center justify-center text-center">
        <Activity className="w-12 h-12 text-white/10 mb-4" />
        <p className="text-white/40 text-sm font-mono">No data core selected</p>
      </div>
    );
  }

  return (
    <div className="w-80 h-full border-l border-white/5 bg-card/50 backdrop-blur-xl flex flex-col">
      <div className="p-6 border-b border-white/5">
        <h3 className="text-xs font-semibold text-white/40 uppercase tracking-widest flex items-center gap-2">
          <Database className="w-4 h-4 text-cyan-500" />
          Active Core Analysis
        </h3>
      </div>

      <div className="p-6 flex-1 overflow-y-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          key={`meta-${activeFile.id}`}
        >
          <div className="glass-panel p-4 rounded-xl border-purple-500/20 glow-purple mb-6">
            <h4 className="text-white font-medium mb-1 truncate">{activeFile.name}</h4>
            <div className="flex items-center gap-2 text-xs font-mono text-white/50">
              <span className="px-2 py-0.5 rounded bg-black/50">{activeFile.type}</span>
              <span>{(activeFile.size / 1024 / 1024).toFixed(2)} MB</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          key={`summary-${activeFile.id}`}
        >
          <h4 className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Brain className="w-4 h-4 text-purple-400" />
            Neural Summary
          </h4>
          <p className="text-sm text-white/70 leading-relaxed bg-white/5 p-4 rounded-xl border border-white/5">
            {activeFile.summary}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          key={`topics-${activeFile.id}`}
        >
          <h4 className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-blue-400" />
            Extracted Nodes
          </h4>
          <div className="flex flex-wrap gap-2">
            {activeFile.topics?.map((topic, i) => (
              <span
                key={i}
                className="px-3 py-1.5 text-xs font-mono text-cyan-300 bg-cyan-950/30 border border-cyan-500/20 rounded-lg"
              >
                {topic}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}