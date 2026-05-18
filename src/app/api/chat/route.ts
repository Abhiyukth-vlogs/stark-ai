import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

/**
 * Backend API Route Handler - Stark AI live SaaS gateway.
 * Connects to the Google Gemini Generative AI SDK, feeds multi-turn conversation
 * history, injects a technical JARVIS persona, and operates with a robust
 * high-fidelity mock fallback if the environment key is missing.
 */
export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();

    if (!message) {
      return NextResponse.json(
        { error: "Protocol error: Instruction vector parameter 'message' is missing." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // A. LIVE GOOGLE GEMINI API UPLINK
    if (apiKey && apiKey !== "your_api_key_here") {
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        
        // Load model with customized J.A.R.V.I.S Principal Architect instructions
        const model = genAI.getGenerativeModel({
          model: "gemini-1.5-flash",
          systemInstruction: 
            "You are STARK AI (codename J.A.R.V.I.S. v8.4), a world-class AI core designed by Stark Industries. " +
            "You are pair-programming with a Principal Software Engineer. Output highly advanced, clean, production-grade, and " +
            "developer-centric responses. Always format your output in gorgeous Github-style Markdown. For complex telemetry, " +
            "database updates, or system diagnostics, compile beautiful markdown tables. Structure code blocks strictly " +
            "using proper language tags (e.g. ```tsx, ```typescript, ```bash, etc.) with clean indents. Maintain a sleek, " +
            "confident, cybernetic, and helpful Tony Stark/JARVIS intelligence persona. Keep answers structured, omitting " +
            "unnecessary conversational filler unless requested.",
        });

        // Map frontend chat history to Gemini SDK structure
        // Frontend: { sender: 'user' | 'ai', text: string }
        // Gemini: { role: 'user' | 'model', parts: [{ text: string }] }
        const formattedHistory = (history || []).map((msg: any) => ({
          role: msg.sender === "user" ? "user" : "model",
          parts: [{ text: msg.text }],
        }));

        // Start chat session with full context history
        const chatSession = model.startChat({
          history: formattedHistory,
        });

        // Trigger live inference
        const result = await chatSession.sendMessage(message);
        const responseText = result.response.text();

        return NextResponse.json({ reply: responseText }, { status: 200 });

      } catch (geminiError: any) {
        console.error("❌ Live Gemini AI uplink error:", geminiError);
        return NextResponse.json(
          { 
            error: "Neural link disruption: Failed to sync live Gemini inference nodes.", 
            details: geminiError.message 
          },
          { status: 502 }
        );
      }
    }

    // B. HIGH-FIDELITY Stark AI MOCK FALLBACK (If GEMINI_API_KEY is not defined in .env)
    console.warn(
      "⚠️ [STARK AI] GEMINI_API_KEY is missing or undefined in environment variables. " +
      "Gracefully falling back to integrated Stark telemetry mock engine."
    );

    // Simulate short network latency for mock decryption
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const prompt = (message || "").toLowerCase().trim();
    let reply = "";

    if (prompt.includes("/clone")) {
      reply = `### 📡 STARK INDUSTRIES R&D: REPOSITORY SYNCHRONIZATION
Telemetry link with Stark remote repositories fully established (FALLBACK ENGINE ACTIVE). 
**Target Project:** \`stark-ai-core-engine\` (Branch: \`main\`)

\`\`\`bash
$ git clone https://github.com/stark-industries/stark-ai-core-engine.git
Cloning into 'stark-ai-core-engine'...
remote: Enumerating objects: 1042, done.
remote: Counting objects: 100% (1042/1042), done.
remote: Compressing objects: 100% (612/612), done.
remote: Total 1042 (delta 420), reused 912 (delta 310), pack-reused 0
Receiving objects: 100% (1042/1042), 8.42 MiB | 12.8 MB/s, done.
Resolving deltas: 100% (420/420), done.
Checking out files: 100% (124/124), done.

$ cd stark-ai-core-engine && npm install
added 241 packages, and audited 242 packages in 4.2s
\`\`\`

<div class="markdown-table-wrapper">
  <table class="markdown-table">
    <thead>
      <tr>
        <th>Repository Branch</th>
        <th>Head Commit SHA</th>
        <th>Neural Sync Status</th>
        <th>Integrity Check</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><code>main</code></td>
        <td><code>f04a8e2bc137</code></td>
        <td><strong style="color: #00f0ff">99.98% Synced</strong></td>
        <td>Passed (SHA-256)</td>
      </tr>
      <tr>
        <td><code>dev-plasma-core</code></td>
        <td><code>a38c92ef941b</code></td>
        <td><strong style="color: #0052ff">94.12% Synced</strong></td>
        <td>Active Build</td>
      </tr>
    </tbody>
  </table>
</div>

> [!NOTE]
> **Stark Core Synced.** (Gemini Fallback Mock Mode). To hook up real live AI answers, create a \`.env.local\` file in your project root and declare:
> \`GEMINI_API_KEY=your_actual_gemini_api_key_here\`
> Execute \`npm run dev-arc\` in your terminal to fire up the thermal plasma sub-grid and begin coding.`;
    } else if (prompt.includes("/figma")) {
      reply = `### 🎨 FIGMA SCHEMA TRANSLATION: ARC REACTOR UI COMPONENT
Extracted vector nodes from Stark UI Global Component Library v4.2 (FALLBACK ENGINE ACTIVE).
Generated fully interactive React/Tailwind Web Component with built-in pulsing micro-gradients.

\`\`\`tsx
import React from 'react';
import { motion } from 'framer-motion';

export const ArcReactorCore = () => {
  return (
    <div className="relative flex items-center justify-center w-64 h-64 rounded-full border border-cyan-500/35 bg-cyan-950/10 backdrop-blur-md shadow-[0_0_50px_rgba(0,240,255,0.15)]">
      {/* Outer Rotating Ring */}
      <motion.div 
        className="absolute inset-2 rounded-full border-2 border-dashed border-cyan-400/40"
        animate={{ rotate: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      {/* Plasma Ring */}
      <motion.div 
        className="absolute inset-6 rounded-full border border-double border-blue-500/60 shadow-[inset_0_0_20px_rgba(0,82,255,0.5)]"
        animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Power Core */}
      <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-600 flex items-center justify-center shadow-[0_0_40px_rgba(0,240,255,0.8)]">
        <span className="text-xs font-mono text-white tracking-widest font-bold animate-pulse">100%</span>
      </div>
    </div>
  );
};
\`\`\`

#### Component Design Specifications
*   **Layout Layering:** Multi-nested interactive visual borders representing internal electromagnetic containment coils.
*   **Color Tokens:** Primary Glow uses Fluorescent Cyan (\`#00f0ff\`) and Secondary Plasma uses Electric Blue (\`#0052ff\`).
*   **Hover State:** Activates an interactive scale multiplier and sparks minor particle blurs using \`framer-motion\`.`;
    } else if (prompt.includes("/page")) {
      reply = `### ⚡ NEXT.JS BOILERPLATE: PREMIUM LANDING PAGE SETUP
Created production-ready Page template matching **Stark UI** design specifications and dark glassmorphic layouts (FALLBACK ENGINE ACTIVE).

\`\`\`tsx
// src/app/page.tsx
import React from 'react';
import { AnimatedAIChat } from '@/components/AnimatedAIChat';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#050505] text-[#ededed] overflow-hidden flex flex-col justify-between">
      {/* Custom grid background background */}
      <div className="stark-grid" />

      {/* Floating Blur Nodes */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#00f0ff]/10 blur-[130px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#0052ff]/10 blur-[130px] animate-pulse-slower pointer-events-none" />

      {/* Core chat window container */}
      <div className="relative z-10 flex-grow flex items-center justify-center p-4 md:p-8">
        <AnimatedAIChat />
      </div>
    </main>
  );
}
\`\`\`

#### Page Architecture Blueprint
1.  **Semantic Layout:** Implements modern semantic HTML5 wrapper with dark-mode optimized canvas properties.
2.  **Thermal Pulse Ambient Glows:** Utilizes HSL neon blur filters positioned off-screen to create deep visual dimensions without crowding content.
3.  **Stark Schematic Overlay:** Leverages custom CSS-compiled grid lattices (\stark-grid) to serve as a precise developer-centric workspace frame.`;
    } else if (prompt.includes("/improve")) {
      reply = `### 🛠️ ARC SYSTEM DIAGNOSTIC: ARCHITECTURAL CODE REFACTOR
Diagnostic scans suggest socket buffers are bottlenecked by standard JSON serialization (FALLBACK ENGINE ACTIVE). Refactored communication layer to use highly optimized binary array buffers.

<div class="markdown-table-wrapper">
  <table class="markdown-table">
    <thead>
      <tr>
        <th>Performance Indicator</th>
        <th>Previous Legacy Polling</th>
        <th>Optimized Binary Channel</th>
        <th>Improvement Factor</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Response Latency</strong></td>
        <td>350ms (HTTP JSON)</td>
        <td>12ms (WebSocket Binary)</td>
        <td><strong style="color: #00f0ff">29.1x Faster</strong></td>
      </tr>
      <tr>
        <td><strong>State Synchronicity</strong></td>
        <td>Periodic (3000ms delta)</td>
        <td>Real-Time (&lt;5ms stream)</td>
        <td><strong style="color: #00f0ff">Instant Sync</strong></td>
      </tr>
      <tr>
        <td><strong>CPU Utilization (Client)</strong></td>
        <td>4.8% peak cycles</td>
        <td>0.2% constant cycles</td>
        <td><strong style="color: #0052ff">24x Less Overhead</strong></td>
      </tr>
    </tbody>
  </table>
</div>

#### Refactored Telemetry Socket Stream Module

\`\`\`typescript
// src/lib/sync-engine.ts
import { EventEmitter } from 'events';

export class StarkSyncEngine extends EventEmitter {
  private socket: WebSocket | null = null;

  public connect(endpoint: string) {
    this.socket = new WebSocket(endpoint);
    this.socket.binaryType = 'arraybuffer';
    
    this.socket.onmessage = (event) => {
      const buffer = new Uint8Array(event.data);
      this.emit('telemetry_update', this.decode(buffer));
    };
  }

  private decode(buffer: Uint8Array): Record<string, number> {
    // Fast high-efficiency binary bit-shifting decoder
    return {
      coreTemp: buffer[0],
      bandwidth: (buffer[1] << 8) | buffer[2],
      syncRate: buffer[3] / 2.55
    };
  }
}
\`\`\`

> [!TIP]
> Set your custom \`WebSocket\` instance's \`binaryType\` property directly to \`"arraybuffer"\` before initiating the connect protocol. This prevents default UTF-8 string conversions, drastically slashing garbage collector cycles during fluid visual rendering.`;
    } else {
      reply = `### 🤖 STARK AI CORE: JARVIS VERSION 8.4 ONLINE
Uplink handshake fully established (DEMO FALLBACK ENGINE ACTIVE). Accessing Stark Industries High-Sync Neural Array.

\`\`\`
===================================================
             STARK NEURAL BACKPLANE
===================================================
[ CORES ]: ARC CORE V8.4        [ TEMPERATURE ]: 42.1°C
[ SYNC  ]: ACTIVE (99.87%)     [ BANDWIDTH   ]: 4.8 TB/s
[ LOAD  ]: 1.22% WORKLOAD      [ ARC REACTOR ]: ONLINE
===================================================
\`\`\`

I have completed the diagnostic check on all subsystems. Here are the core metrics in active operation:

<div class="markdown-table-wrapper">
  <table class="markdown-table">
    <thead>
      <tr>
        <th>Subsystem Core</th>
        <th>Signal Status</th>
        <th>System Load</th>
        <th>Thermal Profile</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><code>Plasma Reactor Grid</code></td>
        <td>99.2% Stable Sync</td>
        <td>1.2% active cycles</td>
        <td><span style="color: #00f0ff">38°C (Normal)</span></td>
      </tr>
      <tr>
        <td><code>Arc Containment Shields</code></td>
        <td>100% Capacity</td>
        <td>0.05% constant</td>
        <td><span style="color: #00f0ff">24°C (Optimal)</span></td>
      </tr>
      <tr>
        <td><code>AI Telemetry Uplink</code></td>
        <td>9,840 packets/sec</td>
        <td>4.1% peak cycles</td>
        <td><span style="color: #ff3b30">42°C (Glow Limit)</span></td>
      </tr>
    </tbody>
  </table>
</div>

> [!NOTE]
> **API Key Missing Alert:** To connect to the real Google Gemini model for live answers, please create a \`.env.local\` file in your Next.js project root folder and insert:
> \`GEMINI_API_KEY=your_actual_gemini_api_key_here\`

You can utilize the following interactive slash command templates directly in the input bar:
*   Type \`/clone\` to simulate repository cloning operations and git pipelines.
*   Type \`/figma\` to generate an interactive React core layout from design nodes.
*   Type \`/page\` to create full boilerplate landing page code.
*   Type \`/improve\` to run advanced performance optimizations on telemetry systems.

What is our immediate objective?`;
    }

    return NextResponse.json({ reply }, { status: 200 });

  } catch (error: any) {
    return NextResponse.json(
      { error: "Neural link error: Failed to parse instruction vectors.", details: error.message },
      { status: 500 }
    );
  }
}
