import { Sidebar } from '@/components/Sidebar';
import { ChatWindow } from '@/components/ChatWindow';
import { InputBar } from '@/components/InputBar';
import { InsightsPanel } from '@/components/InsightsPanel';
import { useFiles } from '@/hooks/useFiles';
import { useChat } from '@/hooks/useChat';

export default function Home() {
  const { files, activeFileId, setActiveFileId, addFile, activeFile } = useFiles();
  const { messages, isTyping, sendMessage } = useChat();

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      {/* Background ambient effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] bg-cyan-900/20 blur-[120px] rounded-full" />
        {/* Grain overlay */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
      </div>

      {/* Main Layout */}
      <div className="flex w-full h-full relative z-10">
        <Sidebar 
          files={files} 
          activeFileId={activeFileId} 
          onUpload={addFile} 
          onSelectFile={setActiveFileId} 
        />
        
        <div className="flex-1 flex flex-col h-full bg-black/20 relative">
          <ChatWindow messages={messages} isTyping={isTyping} />
          <InputBar onSendMessage={sendMessage} disabled={isTyping} />
        </div>

        <InsightsPanel activeFile={activeFile} />
      </div>
    </div>
  );
}