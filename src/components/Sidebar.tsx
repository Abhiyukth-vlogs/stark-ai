"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  MessageSquare,
  Cpu,
  Layers,
  Code2,
  Activity,
  ChevronLeft,
  ChevronRight,
  Settings,
  User,
  Power,
  Menu,
  X,
  Flame,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatThread {
  id: string;
  title: string;
  category: "reactor" | "code" | "design" | "sync";
  date: string;
}

interface SidebarProps {
  onNewChat?: () => void;
  onSelectThread?: (threadTitle: string) => void;
}

export function Sidebar({ onNewChat, onSelectThread }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [selectedThreadId, setSelectedThreadId] = useState("thread-1");

  // Recent Chats Mock Data
  const recentThreads: ChatThread[] = [
    {
      id: "thread-1",
      title: "Reactor Plasma Flow Refactor",
      category: "reactor",
      date: "10 mins ago",
    },
    {
      id: "thread-2",
      title: "Next.js SaaS Layout Setup",
      category: "code",
      date: "1 hour ago",
    },
    {
      id: "thread-3",
      title: "Figma Web Component Vectors",
      category: "design",
      date: "4 hours ago",
    },
    {
      id: "thread-4",
      title: "containment-shield-control.sh",
      category: "sync",
      date: "Yesterday",
    },
    {
      id: "thread-5",
      title: "Arc Core Sync Protocol",
      category: "reactor",
      date: "2 days ago",
    },
  ];

  const getCategoryIcon = (category: ChatThread["category"]) => {
    switch (category) {
      case "reactor":
        return <Flame className="w-4 h-4 text-orange-400" />;
      case "code":
        return <Code2 className="w-4 h-4 text-cyan-400" />;
      case "design":
        return <Layers className="w-4 h-4 text-purple-400" />;
      case "sync":
        return <Activity className="w-4 h-4 text-emerald-400" />;
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#050505] text-[#ededed] border-r border-cyan-500/10 relative select-none">
      
      {/* 1. Header Block */}
      <div className={cn(
        "h-16 border-b border-cyan-500/10 flex items-center px-4 shrink-0 justify-between bg-black/40",
        isCollapsed && !isMobileOpen ? "justify-center" : ""
      )}>
        {(!isCollapsed || isMobileOpen) ? (
          <div className="flex items-center space-x-3">
            {/* Pulsing Arc Reactor Mini Widget */}
            <div className="relative w-6 h-6 flex items-center justify-center shrink-0">
              <motion.div
                className="absolute inset-0 rounded-full border border-dashed border-cyan-400/80"
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              />
              <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_6px_#00f0ff]" />
            </div>
            <span className="text-sm font-black tracking-widest font-mono text-white">
              STARK <span className="text-cyan-400">MEM</span>
            </span>
          </div>
        ) : (
          <div className="relative w-7 h-7 flex items-center justify-center">
            <motion.div
              className="absolute inset-0 rounded-full border border-dashed border-cyan-400/80"
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            />
            <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_6px_#00f0ff]" />
          </div>
        )}

        {/* Collapsing arrow on desktop */}
        {(!isCollapsed || isMobileOpen) && (
          <button
            onClick={() => setIsCollapsed(true)}
            className="hidden md:flex p-1 rounded bg-cyan-500/5 border border-cyan-500/10 hover:bg-cyan-500/15 hover:text-cyan-400 transition cursor-pointer text-zinc-400"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* 2. New Chat Action Button */}
      <div className="p-4 shrink-0">
        {(!isCollapsed || isMobileOpen) ? (
          <button
            onClick={() => {
              if (onNewChat) onNewChat();
              setIsMobileOpen(false);
            }}
            className="w-full py-3 px-4 rounded-xl border border-cyan-500/25 bg-cyan-500/5 hover:bg-cyan-500/15 hover:border-cyan-500/60 transition flex items-center justify-center space-x-2.5 cursor-pointer group shadow-[0_0_15px_rgba(0,240,255,0.02)]"
          >
            <Plus className="w-4 h-4 text-cyan-400 group-hover:rotate-90 transition-transform duration-200" />
            <span className="text-xs font-bold font-mono tracking-wider text-cyan-400">NEW SYSTEM INDEX</span>
          </button>
        ) : (
          <button
            onClick={() => {
              if (onNewChat) onNewChat();
            }}
            className="w-full p-3 rounded-xl border border-cyan-500/25 bg-cyan-500/5 hover:bg-cyan-500/15 hover:border-cyan-500/60 transition flex items-center justify-center cursor-pointer text-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.02)]"
            title="New Chat"
          >
            <Plus className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* 3. Recent Chats Navigation list */}
      <div className="flex-grow overflow-y-auto scrollbar-none px-3 py-1 space-y-1.5 select-text">
        {(!isCollapsed || isMobileOpen) && (
          <span className="block text-[9px] font-bold tracking-widest text-cyan-500/60 uppercase px-3 mb-2 font-mono">
            RECENT COGNITIVE INDEX
          </span>
        )}

        {recentThreads.map((thread) => {
          const isActive = selectedThreadId === thread.id;
          return (
            <button
              key={thread.id}
              onClick={() => {
                setSelectedThreadId(thread.id);
                if (onSelectThread) onSelectThread(thread.title);
                setIsMobileOpen(false);
              }}
              className={cn(
                "w-full flex items-center rounded-xl p-3 border transition cursor-pointer text-left font-mono",
                isActive
                  ? "bg-cyan-500/10 border-cyan-500/25 text-white shadow-[inset_0_0_10px_rgba(0,240,255,0.03)]"
                  : "border-transparent text-zinc-400 hover:bg-zinc-900/50 hover:text-zinc-200",
                isCollapsed && !isMobileOpen ? "justify-center" : "space-x-3"
              )}
            >
              {/* Category indicator icon */}
              <div className={cn(
                "p-1 rounded shrink-0",
                isActive ? "bg-cyan-950/20 border border-cyan-500/10" : "bg-zinc-950 border border-zinc-900"
              )}>
                {getCategoryIcon(thread.category)}
              </div>

              {(!isCollapsed || isMobileOpen) && (
                <div className="flex-grow min-w-0">
                  <span className="block text-[11px] font-bold truncate leading-normal">
                    {thread.title}
                  </span>
                  <span className="block text-[8px] text-zinc-500 mt-0.5 leading-normal">
                    {thread.date}
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* 4. Bottom User Profile settings drawer */}
      <div className="border-t border-cyan-500/10 p-4 shrink-0 bg-black/30">
        {(!isCollapsed || isMobileOpen) ? (
          <div className="space-y-4">
            {/* User core details */}
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center shrink-0 shadow-[0_0_8px_rgba(0,240,255,0.1)]">
                <span className="text-[11px] font-black font-mono text-cyan-400 tracking-wider">TS</span>
              </div>
              <div className="min-w-0 flex-grow">
                <span className="block text-xs font-black text-white leading-normal tracking-wide">TONY STARK</span>
                <span className="block text-[9px] text-zinc-500 leading-normal font-mono uppercase tracking-wider">
                  PRINCIPAL ARCHITECT
                </span>
              </div>
            </div>

            {/* Sub-actions settings */}
            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 bg-zinc-950/80 p-2 px-3 rounded-lg border border-cyan-500/5">
              <div className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                <span>GRID: <span className="text-white">LIVE</span></span>
              </div>
              <div className="flex items-center space-x-3.5 text-zinc-500">
                <button className="hover:text-cyan-400 cursor-pointer transition">
                  <Settings className="w-3.5 h-3.5" />
                </button>
                <button className="hover:text-cyan-400 cursor-pointer transition">
                  <Power className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-4">
            <div 
              className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center cursor-pointer shadow-[0_0_8px_rgba(0,240,255,0.1)]"
              title="Tony Stark"
            >
              <span className="text-[11px] font-black font-mono text-cyan-400 tracking-wider">TS</span>
            </div>
            
            <button className="text-zinc-500 hover:text-cyan-400 cursor-pointer transition" title="System Settings">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

    </div>
  );

  return (
    <>
      {/* A. Desktop Sidebar Panel */}
      <motion.div
        animate={{ width: isCollapsed ? "76px" : "280px" }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="hidden md:block shrink-0 h-full overflow-hidden z-20"
      >
        <div className="w-full h-full">
          {sidebarContent}
        </div>
      </motion.div>

      {/* Floating expander button when collapsed on desktop */}
      {isCollapsed && (
        <button
          onClick={() => setIsCollapsed(false)}
          className="hidden md:flex absolute top-4 left-[75px] z-30 p-1 rounded-r-lg bg-[#050505] border border-y-cyan-500/10 border-r-cyan-500/10 hover:text-cyan-400 transition cursor-pointer text-zinc-400 shadow-md"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      )}

      {/* B. Mobile Floating Menu Trigger */}
      <div className="md:hidden fixed top-3 left-4 z-40">
        <button
          onClick={() => setIsMobileOpen(true)}
          className="p-2.5 rounded-lg bg-black/60 border border-cyan-500/15 text-zinc-400 hover:text-cyan-400 hover:bg-black/95 transition cursor-pointer flex items-center justify-center backdrop-blur-md"
        >
          <Menu className="w-4 h-4" />
        </button>
      </div>

      {/* C. Mobile Overlay slideout drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop cover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="md:hidden fixed inset-0 bg-black/75 z-45 backdrop-blur-sm"
            />

            {/* Sidebar drawer body */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="md:hidden fixed inset-y-0 left-0 w-[280px] z-50 shadow-2xl h-full"
            >
              {sidebarContent}

              {/* Mobile close button */}
              <button
                onClick={() => setIsMobileOpen(false)}
                className="absolute top-4 right-[-45px] p-2 rounded bg-black/60 border border-cyan-500/15 text-zinc-400 hover:text-cyan-400 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
