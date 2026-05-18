"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { AnimatedAIChat } from "@/components/AnimatedAIChat";

export default function Home() {
  const [threadTrigger, setThreadTrigger] = useState<string | null>(null);

  // Sync callbacks to connect the Sidebar memory with our Chat brain
  const handleSelectThread = (title: string) => {
    setThreadTrigger(`SELECT_THREAD_${title}`);
  };

  const handleNewChat = () => {
    setThreadTrigger(`NEW_CHAT_${Date.now()}`);
  };

  return (
    <main className="relative h-screen w-screen bg-[#050505] text-[#ededed] overflow-hidden flex flex-row select-none">
      
      {/* 1. Cyberpunk Stark Dot-Grid Background Overlay */}
      <div className="stark-grid" />

      {/* 2. Floating Ambient Neon Plasma Blurs */}
      <div className="absolute top-[-25%] left-[-25%] w-[65vw] h-[65vw] rounded-full bg-neon-cyan/5 blur-[140px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-[-25%] right-[-25%] w-[65vw] h-[65vw] rounded-full bg-electric-blue/5 blur-[140px] animate-pulse-slower pointer-events-none" />

      {/* 3. Left Collapsible Sidebar Column */}
      <Sidebar onNewChat={handleNewChat} onSelectThread={handleSelectThread} />

      {/* 4. Right Chat Portal Column */}
      <div className="flex-grow h-full flex items-center justify-center p-3 md:p-5 lg:p-6 xl:p-8 relative z-10 overflow-hidden">
        <AnimatedAIChat threadTrigger={threadTrigger} />
      </div>
      
    </main>
  );
}
