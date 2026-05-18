"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Terminal,
  Sparkles,
  Code,
  Layout,
  Layers,
  RefreshCw,
  Cpu,
  Check,
  Copy,
  Info,
  Flame,
  Shield,
  Activity,
  User,
  Zap,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Slash Command Interface
interface SlashCommand {
  key: string;
  label: string;
  description: string;
  icon: React.ReactNode;
}

// Chat Message Interface
interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: Date;
}

// Telemetry Log Interface
interface TelemetryLog {
  time: string;
  text: string;
  type: "info" | "success" | "warn";
}

interface AnimatedAIChatProps {
  threadTrigger?: string | null;
}

export function AnimatedAIChat({ threadTrigger }: AnimatedAIChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "initial-jarvis-handshake",
      sender: "ai",
      text: `### 🤖 STARK AI CORE: JARVIS VERSION 8.4 ONLINE
Uplink handshake established. Stark Industries central network access: APPROVED.

Type a standard prompt or press \`/\` to load high-frequency design command parameters:
*   \`/clone\` - Pull Stark repository schemas.
*   \`/figma\` - Import vectors to interactive components.
*   \`/page\` - Generate boilerplate landing page layouts.
*   \`/improve\` - Refactor performance and sync socket protocols.`,
      timestamp: new Date(),
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showSlashPalette, setShowSlashPalette] = useState(false);
  const [selectedCommandIdx, setSelectedCommandIdx] = useState(0);

  // Telemetry real-time stats
  const [coreTemp, setCoreTemp] = useState(42.5);
  const [neuralSync, setNeuralSync] = useState(99.87);
  const [bandwidth, setBandwidth] = useState(4.82);
  const [workload, setWorkload] = useState(1.2);
  const [telemetryLogs, setTelemetryLogs] = useState<TelemetryLog[]>([
    { time: "11:20:02", text: "STARK-NET ENCRYPTION HANDSHAKE ACTIVE", type: "info" },
    { time: "11:20:05", text: "NEURAL NETWORK BACKPLANE DETECTED", type: "success" },
    { time: "11:20:06", text: "ARC REACTOR SYNC FREQUENCY: 60.00Hz", type: "info" },
  ]);

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // References
  const chatEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // 1. Listen to parent thread triggers (New Chat or Thread Select from Sidebar)
  useEffect(() => {
    if (!threadTrigger) return;

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;

    if (threadTrigger.startsWith("NEW_CHAT_")) {
      // Clear thread
      setMessages([
        {
          id: "initial-jarvis-handshake",
          sender: "ai",
          text: `### 🤖 STARK AI CORE: JARVIS VERSION 8.4 ONLINE
Uplink handshake established. Stark Industries central network access: APPROVED.

Type a standard prompt or press \`/\` to load high-frequency design command parameters:
*   \`/clone\` - Pull Stark repository schemas.
*   \`/figma\` - Import vectors to interactive components.
*   \`/page\` - Generate boilerplate landing page layouts.
*   \`/improve\` - Refactor performance and sync socket protocols.`,
          timestamp: new Date(),
        },
      ]);
      setTelemetryLogs((prev) => [
        { time: timeStr, text: "UPLINK FLUSHED: NEW COGNITIVE SESSION STARTED", type: "success" },
        ...prev,
      ]);
    } else if (threadTrigger.startsWith("SELECT_THREAD_")) {
      const topic = threadTrigger.replace("SELECT_THREAD_", "");
      setMessages([
        {
          id: "thread-handshake-" + Date.now(),
          sender: "ai",
          text: `### 📡 COGNITIVE INDEX LOADED: ${topic.toUpperCase()}
Neural sync link connected to Stark context database. 

We have successfully retrieved the active telemetry thread history for \`${topic}\`. Core status has been calibrated. How shall we proceed?`,
          timestamp: new Date(),
        },
      ]);
      setTelemetryLogs((prev) => [
        { time: timeStr, text: `CONTEXT INDEX LOADED: "${topic.substring(0, 15)}..."`, type: "info" },
        ...prev,
      ]);
    }
  }, [threadTrigger]);

  // 2. Mouse-following glow coordinate setter
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    containerRef.current.style.setProperty("--mouse-x", `${x}px`);
    containerRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  // 3. Real-time telemetry stats jitter (makes UI feel alive)
  useEffect(() => {
    const interval = setInterval(() => {
      setCoreTemp((prev) => +(prev + (Math.random() * 0.4 - 0.2)).toFixed(2));
      setNeuralSync((prev) => +(Math.min(100, Math.max(99, prev + (Math.random() * 0.04 - 0.02)))).toFixed(2));
      setBandwidth((prev) => +(Math.max(4.0, prev + (Math.random() * 0.2 - 0.1))).toFixed(2));
      setWorkload((prev) => +(Math.max(0.5, prev + (Math.random() * 0.6 - 0.3))).toFixed(1));

      // Occasional logs
      if (Math.random() > 0.85) {
        const types: Array<"info" | "success" | "warn"> = ["info", "success", "warn"];
        const logs = [
          "PLASMA FIELD CONTAINER ALIGNED",
          "QUANTUM CHANNEL RESYNC SUCCESSFUL",
          "THERMAL GRID ENVELOPE FLUCTUATION DETECTED",
          "DECRYPTION ROTATION CODE RENEWED",
          "CORE TELEMETRY BROADCAST ONLINE",
        ];
        const logText = logs[Math.floor(Math.random() * logs.length)];
        const logType = types[Math.floor(Math.random() * types.length)];
        const now = new Date();
        const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
        
        setTelemetryLogs((prev) => [
          { time: timeStr, text: logText, type: logType },
          ...prev.slice(0, 7),
        ]);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // 4. Scroll to chat bottom smoothly
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // 5. Auto-resize input text area
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(200, textareaRef.current.scrollHeight)}px`;
    }
  }, [inputVal]);

  // Slash commands data
  const commands: SlashCommand[] = useMemo(
    () => [
      {
        key: "/clone",
        label: "/clone",
        description: "Pull & sync Stark AI Core remote repository schemas.",
        icon: <Terminal className="w-4 h-4 text-cyan-400" />,
      },
      {
        key: "/figma",
        label: "/figma",
        description: "Import Figma design vectors into fully structured React views.",
        icon: <Layers className="w-4 h-4 text-cyan-400" />,
      },
      {
        key: "/page",
        label: "/page",
        description: "Generate highly responsive Stark Landing Layout boilerplate.",
        icon: <Layout className="w-4 h-4 text-cyan-400" />,
      },
      {
        key: "/improve",
        label: "/improve",
        description: "Diagnose and optimize database and sync socket buffers.",
        icon: <Sparkles className="w-4 h-4 text-cyan-400" />,
      },
    ],
    []
  );

  // Filter commands based on input
  const filteredCommands = useMemo(() => {
    if (!inputVal.includes("/")) return [];
    const parts = inputVal.split("/");
    const query = parts[parts.length - 1].toLowerCase();
    return commands.filter((c) => c.key.toLowerCase().includes("/" + query));
  }, [inputVal, commands]);

  // Show/Hide Slash Command Palette
  useEffect(() => {
    const lastWord = inputVal.split(/\s+/).pop() || "";
    if (lastWord.startsWith("/")) {
      setShowSlashPalette(true);
      setSelectedCommandIdx(0);
    } else {
      setShowSlashPalette(false);
    }
  }, [inputVal]);

  // Handle Command selection
  const handleSelectCommand = (command: SlashCommand) => {
    const words = inputVal.split(/\s+/);
    words.pop(); // Remove the typed slash
    const prefix = words.join(" ");
    setInputVal((prefix ? prefix + " " : "") + command.key + " ");
    setShowSlashPalette(false);
    textareaRef.current?.focus();
  };

  // Keyboard navigation inside input text area
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (showSlashPalette && filteredCommands.length > 0) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedCommandIdx((prev) => (prev + 1) % filteredCommands.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedCommandIdx((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        handleSelectCommand(filteredCommands[selectedCommandIdx]);
      } else if (e.key === "Escape") {
        e.preventDefault();
        setShowSlashPalette(false);
      }
    } else {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage();
      }
    }
  };

  // Send message operation
  const handleSendMessage = async (textToSend?: string) => {
    const finalVal = textToSend || inputVal;
    if (!finalVal.trim() || isLoading) return;

    const userMessage: Message = {
      id: Math.random().toString(36).substring(7),
      sender: "user",
      text: finalVal,
      timestamp: new Date(),
    };

    // Construct the context history array BEFORE we append the new user message to state,
    // so we don't accidentally send the user message twice (once in 'message' and once in 'history').
    const historyPayload = messages.map((m) => ({
      sender: m.sender,
      text: m.text,
    }));

    setMessages((prev) => [...prev, userMessage]);
    setInputVal("");
    setIsLoading(true);

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
    setTelemetryLogs((prev) => [
      { time: timeStr, text: `UPLINK REQ: "${finalVal.substring(0, 15)}..." SENT`, type: "info" },
      ...prev,
    ]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: finalVal,
          history: historyPayload, // Real conversation history array passed to the backend
        }),
      });

      if (!response.ok) {
        throw new Error("Handshake protocol severed.");
      }

      const data = await response.json();
      
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(36).substring(7),
          sender: "ai",
          text: data.reply,
          timestamp: new Date(),
        },
      ]);
      setTelemetryLogs((prev) => [
        { time: timeStr, text: "UPLINK RESP: SIGNAL DECRYPTED SUCCESSFULLY", type: "success" },
        ...prev,
      ]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(36).substring(7),
          sender: "ai",
          text: `### ⚠️ NEURAL GRID CONNECTION FAULT\nAn unexpected interference has severed the Arc containment shield sync pipeline.\n*   **Reason:** ${err.message || "Failed to receive response"}\n*   **Remedy:** Re-initialize grid parameters and send command again.`,
          timestamp: new Date(),
        },
      ]);
      setTelemetryLogs((prev) => [
        { time: timeStr, text: "CONNECTION INTERRUPT: SHIELD SYSTEM OFFLINE", type: "warn" },
        ...prev,
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Syntax highlighting helper for custom CodeBlock
  const highlightSyntax = (code: string, lang: string) => {
    if (!lang) return <span>{code}</span>;

    // Standard string escape
    let escaped = code
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    // JS/TS Keywords regex
    const keywords = /\b(import|export|default|class|const|let|var|function|return|new|await|async|private|public|from|extends|implements|interface|type|as|from|true|false|null|undefined|void|any|string|number|boolean|Record|Uint8Array|WebSocket|EventEmitter|NextRequest|NextResponse|try|catch|finally|if|else|for|while|do|switch|case|break|continue|throw|error|main|dev-plasma-core)\b/g;
    escaped = escaped.replace(keywords, '<span class="text-cyan-400 font-bold">$1</span>');

    // Strings quotes highlight
    escaped = escaped.replace(/(['"`])(.*?)\1/g, '<span class="text-emerald-400 font-semibold">$1$2$1</span>');

    // JSX brackets
    escaped = escaped.replace(/(&lt;\/?[a-zA-Z0-9_.-]+)(\s|&gt;)/g, '<span class="text-blue-400">$1</span>$2');

    // Comments highlight
    escaped = escaped.replace(/(\/\/.*)/g, '<span class="text-zinc-500 italic">$1</span>');
    escaped = escaped.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="text-zinc-500 italic">$1</span>');

    return <code dangerouslySetInnerHTML={{ __html: escaped }} />;
  };

  // CodeBlock Sub-component
  const CodeBlock = ({ code, lang }: { code: string; lang: string }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
      navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };

    return (
      <div className="relative border border-cyan-500/20 rounded-xl overflow-hidden my-4 bg-black/75 shadow-[inset_0_0_15px_rgba(0,240,255,0.03)] font-mono text-[13px] leading-relaxed text-zinc-300">
        <div className="flex items-center justify-between px-4 py-2 border-b border-cyan-500/10 bg-zinc-950/80">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-[11px] font-semibold text-cyan-400 uppercase tracking-widest">
              {lang || "CODE VECTOR"}
            </span>
          </div>
          <button
            onClick={handleCopy}
            className="flex items-center space-x-1.5 px-2.5 py-1 rounded bg-cyan-500/5 border border-cyan-500/10 hover:bg-cyan-500/20 hover:border-cyan-500/35 transition text-[11px] font-medium text-cyan-400 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>SAVED</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>COPY</span>
              </>
            )}
          </button>
        </div>
        <div className="p-4 overflow-x-auto max-h-[350px] scrollbar">
          <pre className="m-0 select-text selection:bg-cyan-500/30">
            {highlightSyntax(code.trim(), lang)}
          </pre>
        </div>
      </div>
    );
  };

  // Safe Text markdown compiler
  const MarkdownText = ({ text }: { text: string }) => {
    const lines = text.split("\n");
    let inList = false;
    let listItems: string[] = [];

    const elements: React.ReactNode[] = [];

    const flushList = (key: number) => {
      if (listItems.length > 0) {
        elements.push(
          <ul key={`ul-${key}`} className="space-y-2 my-3 pl-2">
            {listItems.map((item, i) => (
              <li key={i} className="flex items-start space-x-3 text-sm text-zinc-300">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#00f0ff] shrink-0" />
                <span dangerouslySetInnerHTML={{ __html: parseInline(item) }} />
              </li>
            ))}
          </ul>
        );
        listItems = [];
        inList = false;
      }
    };

    const parseInline = (str: string) => {
      // Bold syntax
      let formatted = str.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>');
      // Inline Code highlight
      formatted = formatted.replace(/`(.*?)`/g, '<code class="px-1.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 font-mono text-[12px] text-[#00f0ff]">$1</code>');
      return formatted;
    };

    lines.forEach((line, index) => {
      const trimmed = line.trim();

      // Heading 3
      if (trimmed.startsWith("### ")) {
        flushList(index);
        elements.push(
          <h3 key={index} className="text-base font-semibold text-cyan-400 uppercase tracking-wider mt-5 mb-3 flex items-center space-x-2 border-b border-cyan-500/10 pb-1 font-mono">
            <span className="w-1.5 h-3.5 bg-cyan-400 rounded-sm inline-block shrink-0 shadow-[0_0_8px_#00f0ff]" />
            <span>{trimmed.substring(4)}</span>
          </h3>
        );
      }
      // Heading 4
      else if (trimmed.startsWith("#### ")) {
        flushList(index);
        elements.push(
          <h4 key={index} className="text-sm font-semibold text-white mt-4 mb-2 flex items-center space-x-2 font-mono">
            <ArrowRight className="w-3 h-3 text-cyan-400" />
            <span>{trimmed.substring(5)}</span>
          </h4>
        );
      }
      // Bullet list items
      else if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
        inList = true;
        listItems.push(trimmed.substring(2));
      }
      // Alert blocks (NOTE)
      else if (trimmed.startsWith("> [!NOTE]")) {
        flushList(index);
        // Find trailing alert lines
        let noteText = "";
        let nextIndex = index + 1;
        while (nextIndex < lines.length && lines[nextIndex].trim().startsWith(">")) {
          noteText += lines[nextIndex].trim().replace(/^>\s*/, "") + " ";
          nextIndex++;
        }
        elements.push(
          <div key={`note-${index}`} className="flex items-start space-x-3.5 p-4 rounded-xl border border-blue-500/25 bg-blue-500/5 my-4 backdrop-blur-sm shadow-[inset_0_0_15px_rgba(0,82,255,0.05)]">
            <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
            <div className="text-sm leading-relaxed text-blue-200">
              <span className="font-semibold block text-xs tracking-wider uppercase text-blue-400 mb-1 font-mono">SYSTEM TELEMETRY NOTE</span>
              <p dangerouslySetInnerHTML={{ __html: parseInline(noteText.trim()) }} />
            </div>
          </div>
        );
        // skip read lines
        lines.splice(index + 1, nextIndex - index - 1);
      }
      // Alert blocks (TIP)
      else if (trimmed.startsWith("> [!TIP]")) {
        flushList(index);
        let tipText = "";
        let nextIndex = index + 1;
        while (nextIndex < lines.length && lines[nextIndex].trim().startsWith(">")) {
          tipText += lines[nextIndex].trim().replace(/^>\s*/, "") + " ";
          nextIndex++;
        }
        elements.push(
          <div key={`tip-${index}`} className="flex items-start space-x-3.5 p-4 rounded-xl border border-cyan-500/25 bg-cyan-500/5 my-4 backdrop-blur-sm shadow-[inset_0_0_15px_rgba(0,240,255,0.05)]">
            <Zap className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
            <div className="text-sm leading-relaxed text-cyan-200">
              <span className="font-semibold block text-xs tracking-wider uppercase text-cyan-400 mb-1 font-mono">OPTIMIZATION PARAMETER TIP</span>
              <p dangerouslySetInnerHTML={{ __html: parseInline(tipText.trim()) }} />
            </div>
          </div>
        );
        lines.splice(index + 1, nextIndex - index - 1);
      }
      // Raw HTML Table detection (already embedded cleanly by our route)
      else if (trimmed.includes("<div class=\"markdown-table-wrapper\">")) {
        flushList(index);
        let tableHTML = "";
        let nextIndex = index;
        while (nextIndex < lines.length) {
          tableHTML += lines[nextIndex] + "\n";
          if (lines[nextIndex].includes("</div>")) break;
          nextIndex++;
        }
        elements.push(
          <div key={`table-${index}`} dangerouslySetInnerHTML={{ __html: tableHTML }} />
        );
        lines.splice(index + 1, nextIndex - index);
      }
      // Standard Paragraph
      else if (trimmed !== "") {
        if (!inList) {
          elements.push(
            <p key={index} className="text-sm leading-relaxed text-zinc-300 my-2.5" dangerouslySetInnerHTML={{ __html: parseInline(line) }} />
          );
        }
      }
      // Empty line breaks lists
      else {
        flushList(index);
      }
    });

    flushList(lines.length);

    return <div className="space-y-1">{elements}</div>;
  };

  // Combined Render function that splits by ```
  const renderMessageContent = (text: string) => {
    const parts = text.split("```");
    return parts.map((part, index) => {
      if (index % 2 === 1) {
        // Code Segment
        const lines = part.split("\n");
        const firstLine = lines[0].trim();
        const hasLang = ["typescript", "javascript", "tsx", "jsx", "bash", "sh", "css", "html", "json", "rust", "go", "python"].includes(firstLine.toLowerCase());
        const lang = hasLang ? firstLine : "";
        const code = hasLang ? lines.slice(1).join("\n") : lines.join("\n");
        return <CodeBlock key={index} code={code} lang={lang} />;
      } else {
        // Markdown segment
        return <MarkdownText key={index} text={part} />;
      }
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col lg:flex-row w-full h-full border border-cyan-500/15 bg-black/60 rounded-2xl overflow-hidden transition-all duration-500 shadow-[0_0_50px_rgba(0,240,255,0.02)] backdrop-blur-xl z-10"
    >
      {/* 1. Mouse Tracking Glow Effect */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 z-0"
        style={{
          background: `radial-gradient(400px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(0, 240, 255, 0.06), rgba(0, 82, 255, 0.04) 50%, transparent 80%)`,
        }}
      />

      {/* 2. Top-tier floating navbar inside the component */}
      <div className="absolute top-0 inset-x-0 h-16 border-b border-cyan-500/10 flex items-center justify-between px-6 bg-black/40 z-20 backdrop-blur-md">
        <div className="flex items-center space-x-3">
          {/* Mobile indicator spacer to avoid overlapping burger button */}
          <div className="w-8 h-8 md:hidden shrink-0" />

          {/* Animated Arc Reactor Core logo */}
          <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
            <motion.div
              className="absolute inset-0 rounded-full border border-dashed border-cyan-400/80 shadow-[0_0_8px_rgba(0,240,255,0.4)]"
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-1.5 rounded-full border border-double border-blue-500/80"
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f0ff]" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-black tracking-widest text-white font-mono">STARK AI</span>
              <span className="px-1.5 py-0.5 text-[8px] font-black rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono">
                ARC v8.4
              </span>
            </div>
            <div className="flex items-center space-x-1.5 text-[9px] text-zinc-400 font-mono mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              <span>ARC VECTOR LINK: SECURE CONNECTION ACTIVE</span>
            </div>
          </div>
        </div>

        {/* Global Control Status */}
        <div className="flex items-center space-x-4">
          <div className="hidden sm:flex items-center space-x-3 text-[11px] font-mono text-zinc-400 bg-zinc-950/65 px-3 py-1 rounded-lg border border-cyan-500/10">
            <div className="flex items-center space-x-1">
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
              <span>GRID: <span className="text-white">ONLINE</span></span>
            </div>
            <span className="text-cyan-500/30">|</span>
            <div className="flex items-center space-x-1">
              <Shield className="w-3.5 h-3.5 text-blue-400" />
              <span>CONTAINMENT: <span className="text-white">100%</span></span>
            </div>
          </div>
          
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="flex items-center justify-center p-2 rounded-lg bg-cyan-500/5 border border-cyan-500/10 hover:bg-cyan-500/15 hover:border-cyan-500/30 hover:text-cyan-400 cursor-pointer transition text-zinc-400"
            title="Toggle Telemetry Sidebar"
          >
            <Cpu className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3. Left Telemetry Sidebar Panel */}
      <AnimatePresence initial={false}>
        {isSidebarOpen && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "290px", opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="shrink-0 relative border-b lg:border-b-0 lg:border-r border-cyan-500/10 h-auto lg:h-full pt-16 flex flex-col bg-black/30 z-10 overflow-hidden"
          >
            {/* Scrollable sidebar contents */}
            <div className="flex-grow p-5 space-y-5 overflow-y-auto scrollbar select-none">
              
              {/* Reactor Status Cards */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[10px] tracking-wider uppercase text-cyan-400 font-bold font-mono">
                  <span>ARC CORE STATE METRICS</span>
                  <div className="flex space-x-1">
                    <span className="w-1 h-1.5 bg-cyan-400 animate-pulse" />
                    <span className="w-1 h-1.5 bg-cyan-400 animate-pulse delay-75" />
                    <span className="w-1 h-1.5 bg-cyan-400 animate-pulse delay-150" />
                  </div>
                </div>

                {/* Grid of dynamic Stats */}
                <div className="grid grid-cols-2 gap-3.5">
                  
                  {/* Temp core */}
                  <div className="p-3.5 rounded-xl border border-cyan-500/10 bg-zinc-950/40 relative group overflow-hidden">
                    <div className="absolute top-0 right-0 p-1">
                      <Flame className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
                    </div>
                    <span className="block text-[9px] text-zinc-400 font-mono tracking-wider">CORE TEMP</span>
                    <span className="block text-base font-bold text-white font-mono mt-1 select-all">
                      {coreTemp}°C
                    </span>
                    <div className="w-full bg-zinc-900 h-1 rounded-full overflow-hidden mt-2 border border-cyan-500/5">
                      <div 
                        className="bg-gradient-to-r from-cyan-400 to-orange-400 h-full rounded-full transition-all duration-1000"
                        style={{ width: `${Math.min(100, (coreTemp / 60) * 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Neural Sync */}
                  <div className="p-3.5 rounded-xl border border-cyan-500/10 bg-zinc-950/40 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-1">
                      <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                    </div>
                    <span className="block text-[9px] text-zinc-400 font-mono tracking-wider">NEURAL SYNC</span>
                    <span className="block text-base font-bold text-cyan-400 font-mono mt-1 select-all">
                      {neuralSync}%
                    </span>
                    <div className="w-full bg-zinc-900 h-1 rounded-full overflow-hidden mt-2 border border-cyan-500/5">
                      <div 
                        className="bg-cyan-400 h-full rounded-full transition-all duration-1000 shadow-[0_0_6px_#00f0ff]"
                        style={{ width: `${neuralSync}%` }}
                      />
                    </div>
                  </div>

                  {/* Bandwidth */}
                  <div className="p-3.5 rounded-xl border border-cyan-500/10 bg-zinc-950/40 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-1">
                      <RefreshCw className="w-3.5 h-3.5 text-blue-400 animate-spin" style={{ animationDuration: "10s" }} />
                    </div>
                    <span className="block text-[9px] text-zinc-400 font-mono tracking-wider">QUANTUM SYNC</span>
                    <span className="block text-base font-bold text-white font-mono mt-1 select-all">
                      {bandwidth} TB/s
                    </span>
                    <div className="w-full bg-zinc-900 h-1 rounded-full overflow-hidden mt-2 border border-cyan-500/5">
                      <div 
                        className="bg-blue-500 h-full rounded-full transition-all duration-1000"
                        style={{ width: `${Math.min(100, (bandwidth / 8) * 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Workload */}
                  <div className="p-3.5 rounded-xl border border-cyan-500/10 bg-zinc-950/40 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-1">
                      <Cpu className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
                    </div>
                    <span className="block text-[9px] text-zinc-400 font-mono tracking-wider">SYSTEM LOAD</span>
                    <span className="block text-base font-bold text-white font-mono mt-1 select-all">
                      {workload}%
                    </span>
                    <div className="w-full bg-zinc-900 h-1 rounded-full overflow-hidden mt-2 border border-cyan-500/5">
                      <div 
                        className="bg-purple-500 h-full rounded-full transition-all duration-1000"
                        style={{ width: `${Math.min(100, (workload / 20) * 100)}%` }}
                      />
                    </div>
                  </div>

                </div>
              </div>

              {/* Dynamic Telemetry Log Console */}
              <div className="space-y-2 border-t border-cyan-500/10 pt-4 flex-grow flex flex-col h-[280px]">
                <span className="block text-[10px] tracking-wider uppercase text-zinc-400 font-bold font-mono">
                  ACTIVE CORE TELEMETRY LOGS
                </span>
                
                <div className="flex-grow bg-black/60 rounded-xl p-3 border border-cyan-500/5 overflow-y-auto scrollbar-none font-mono text-[9px] leading-relaxed space-y-2.5">
                  <AnimatePresence>
                    {telemetryLogs.map((log, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className={cn(
                          "pb-1 border-b border-zinc-900 flex flex-col space-y-0.5",
                          log.type === "success" && "text-emerald-400",
                          log.type === "warn" && "text-orange-400",
                          log.type === "info" && "text-zinc-400"
                        )}
                      >
                        <div className="flex items-center justify-between text-[8px] text-zinc-500">
                          <span>[{log.time}]</span>
                          <span className={cn(
                            "px-1 py-0.2 rounded font-black border text-[7px]",
                            log.type === "success" && "bg-emerald-500/5 border-emerald-500/10",
                            log.type === "warn" && "bg-orange-500/5 border-orange-500/10",
                            log.type === "info" && "bg-zinc-800/20 border-zinc-700/25"
                          )}>
                            {log.type.toUpperCase()}
                          </span>
                        </div>
                        <p className="font-semibold select-text">{log.text}</p>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* Reactor Blueprint mock label */}
              <div className="border-t border-cyan-500/10 pt-4 text-center">
                <span className="text-[9px] font-mono text-zinc-500 leading-normal block">
                  STARK INDUSTRIES R&D LABS © 2026<br/>
                  INTEGRATED AI SHIELDING MODULES
                </span>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Main Chat Area Container */}
      <div className="flex-grow flex flex-col h-full pt-16 relative overflow-hidden z-10 bg-black/20">
        
        {/* Chat History Messages Scroll viewport */}
        <div className="flex-grow overflow-y-auto px-4 md:px-6 py-5 scrollbar space-y-6 select-text">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={cn(
                  "flex items-start max-w-[85%] space-x-3.5",
                  msg.sender === "user" ? "ml-auto flex-row-reverse space-x-reverse" : "mr-auto"
                )}
              >
                {/* Avatar Icon */}
                <div
                  className={cn(
                    "w-8 h-8 rounded-full border flex items-center justify-center shrink-0 shadow-[0_0_8px_rgba(0,0,0,0.4)]",
                    msg.sender === "user"
                      ? "border-cyan-400/20 bg-cyan-950/20 text-cyan-400"
                      : "border-blue-400/20 bg-blue-950/20 text-blue-400"
                  )}
                >
                  {msg.sender === "user" ? (
                    <User className="w-4 h-4" />
                  ) : (
                    <Terminal className="w-4 h-4" />
                  )}
                </div>

                {/* Message Speech bubble bubble */}
                <div
                  className={cn(
                    "p-4 px-5 rounded-2xl relative shadow-md",
                    msg.sender === "user"
                      ? "bg-gradient-to-tr from-cyan-950/25 to-zinc-950/80 border border-cyan-500/25 rounded-tr-none text-zinc-150"
                      : "bg-[#0b0c10]/70 border border-zinc-500/10 rounded-tl-none text-zinc-200 glass3d"
                  )}
                >
                  {/* Visual connector tag */}
                  <div
                    className={cn(
                      "absolute top-0 w-2.5 h-2.5 border-t",
                      msg.sender === "user"
                        ? "right-[-2.5px] border-r border-cyan-500/25"
                        : "left-[-2.5px] border-l border-zinc-500/10"
                    )}
                    style={{
                      borderTopColor: "transparent",
                      borderLeftColor: msg.sender === "user" ? "transparent" : undefined,
                      borderRightColor: msg.sender === "ai" ? "transparent" : undefined,
                    }}
                  />

                  {/* Render content */}
                  <div className="overflow-hidden">
                    {msg.sender === "user" ? (
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                    ) : (
                      renderMessageContent(msg.text)
                    )}
                  </div>

                  {/* Message timestamp */}
                  <span suppressHydrationWarning className="block text-[8px] font-mono text-zinc-500 mt-2 text-right">
                    {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              </motion.div>
            ))}

            {/* Waiting/Thinking State indicator */}
            {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start space-x-3.5 max-w-[80%]"
              >
                <div className="w-8 h-8 rounded-full border border-cyan-500/20 bg-cyan-950/15 flex items-center justify-center shrink-0 animate-pulse shadow-[0_0_8px_rgba(0,240,255,0.1)]">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                </div>

                <div className="p-4 px-5 rounded-2xl border border-cyan-500/15 bg-black/60 rounded-tl-none glass3d flex flex-col space-y-2">
                  {/* Decrypting telemetry display */}
                  <div className="flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce shrink-0" />
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce delay-150 shrink-0" />
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce delay-300 shrink-0" />
                  </div>
                  <span className="text-[9px] font-bold text-cyan-400 uppercase tracking-widest font-mono animate-pulse">
                    DECRYPTING ARC VECTOR UPLINK FEED...
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={chatEndRef} />
        </div>

        {/* 5. Bottom Interactive Input Dock */}
        <div className="p-4 px-4 md:px-6 border-t border-cyan-500/10 bg-black/40 backdrop-blur-md relative z-25">
          
          {/* A. Dynamic Slash Command Popover menu overlay */}
          <AnimatePresence>
            {showSlashPalette && filteredCommands.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.98 }}
                className="absolute bottom-full inset-x-4 md:inset-x-6 mb-3 p-2 rounded-xl border border-cyan-500/20 bg-zinc-950/95 shadow-[0_-10px_35px_rgba(0,240,255,0.06)] overflow-hidden glass3d z-30 select-none"
              >
                <div className="px-3.5 py-1.5 border-b border-cyan-500/10 flex items-center justify-between text-[9px] font-bold tracking-wider uppercase text-cyan-400 font-mono">
                  <span>SELECT SYSTEM VECTOR PARAMETER</span>
                  <span>[↑↓ NAVIGATE - ENTER CHOOSE]</span>
                </div>
                <div className="max-h-[220px] overflow-y-auto scrollbar mt-1 space-y-0.5">
                  {filteredCommands.map((cmd, i) => (
                    <button
                      key={cmd.key}
                      onClick={() => handleSelectCommand(cmd)}
                      onMouseEnter={() => setSelectedCommandIdx(i)}
                      className={cn(
                        "w-full flex items-center justify-between p-3.5 rounded-lg text-left transition font-mono border cursor-pointer",
                        i === selectedCommandIdx
                          ? "bg-cyan-500/10 border-cyan-500/25 text-white shadow-[inset_0_0_10px_rgba(0,240,255,0.05)]"
                          : "border-transparent text-zinc-400 hover:bg-zinc-900/50 hover:text-zinc-200"
                      )}
                    >
                      <div className="flex items-center space-x-3.5">
                        <div className={cn(
                          "p-1.5 rounded bg-zinc-900 border border-zinc-800",
                          i === selectedCommandIdx && "border-cyan-500/20 bg-cyan-950/20"
                        )}>
                          {cmd.icon}
                        </div>
                        <div>
                          <span className="block text-xs font-bold font-mono tracking-wider">{cmd.label}</span>
                          <span className="block text-[10px] text-zinc-500 mt-0.5">{cmd.description}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-[9px] text-zinc-500">
                        <span className="px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 font-bold uppercase">
                          ENTER
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* B. Action auto-complete tags for discoverability */}
          <div className="flex flex-wrap gap-2 mb-3.5 select-none">
            {commands.map((cmd) => (
              <button
                key={cmd.key}
                onClick={() => {
                  setInputVal(cmd.key + " ");
                  textareaRef.current?.focus();
                }}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-cyan-500/10 bg-cyan-500/5 text-[11px] font-medium text-cyan-400 hover:bg-cyan-500/15 hover:border-cyan-500/30 transition cursor-pointer font-mono"
              >
                {cmd.icon}
                <span>{cmd.key}</span>
              </button>
            ))}
          </div>

          {/* C. Primary Text area box inside glassmorphism container */}
          <div className="flex items-end space-x-3 relative p-1 px-1.5 rounded-xl border border-cyan-500/15 bg-black/40 focus-within:border-cyan-500/40 focus-within:shadow-[0_0_15px_rgba(0,240,255,0.03)] transition duration-200">
            
            <textarea
              ref={textareaRef}
              rows={1}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Inject command instruction vector or type '/' parameter..."
              className="flex-grow py-3 px-3.5 bg-transparent border-0 ring-0 focus:outline-none focus:ring-0 text-sm text-white placeholder-zinc-500 resize-none max-h-[200px] font-mono leading-relaxed select-text"
              disabled={isLoading}
            />

            {/* Arc Reactor send button button */}
            <button
              onClick={() => handleSendMessage()}
              disabled={isLoading || !inputVal.trim()}
              className={cn(
                "relative p-3.5 rounded-full shrink-0 flex items-center justify-center transition overflow-hidden border cursor-pointer",
                isLoading
                  ? "border-cyan-400/20 bg-cyan-950/10 text-cyan-400"
                  : inputVal.trim()
                  ? "border-cyan-500/30 bg-cyan-500/15 hover:bg-cyan-500/30 text-cyan-400 hover:border-cyan-500 shadow-[0_0_15px_rgba(0,240,255,0.25)]"
                  : "border-zinc-800 bg-zinc-950 text-zinc-600 cursor-not-allowed"
              )}
            >
              {isLoading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                >
                  <RefreshCw className="w-4 h-4 text-cyan-400" />
                </motion.div>
              ) : (
                <Send className="w-4 h-4" />
              )}
            </button>

          </div>
          
        </div>
      </div>
    </div>
  );
}
