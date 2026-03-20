"use client";

import { useState, useRef, useEffect } from "react";
import { toPng } from "html-to-image";
import Prism from "prismjs";
import "prismjs/themes/prism-tomorrow.css";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-python";
import "prismjs/components/prism-css";
import { Camera, Download, Code2, PaintBucket } from "lucide-react";

export default function Home() {
  const [code, setCode] = useState("function greet(name: string) {\n  console.log(`Hello, ${name}!`);\n}\n\ngreet('World');");
  const [language, setLanguage] = useState("typescript");
  const [theme, setTheme] = useState("bg-gradient-to-br from-purple-500 to-indigo-600");
  const snapRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    Prism.highlightAll();
  }, [code, language]);

  const handleExport = async () => {
    if (!snapRef.current) return;
    try {
      const dataUrl = await toPng(snapRef.current, { cacheBust: true, pixelRatio: 3 });
      const link = document.createElement("a");
      link.download = "codesnap.png";
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Failed to generate image:", err);
    }
  };

  const themes = [
    { name: "Purple Dream", class: "bg-gradient-to-br from-purple-500 to-indigo-600" },
    { name: "Sunset", class: "bg-gradient-to-br from-orange-500 to-pink-500" },
    { name: "Ocean", class: "bg-gradient-to-br from-cyan-400 to-blue-500" },
    { name: "Forest", class: "bg-gradient-to-br from-emerald-400 to-teal-600" },
    { name: "Dark", class: "bg-gray-800" },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-6">
      <div className="w-full max-w-4xl space-y-8">
        
        {/* Header */}
        <header className="text-center space-y-4">
          <div className="flex justify-center mb-2">
            <div className="p-3 rounded-2xl bg-brand/20 border border-brand/30 shadow-[0_0_20px_rgba(139,92,246,0.3)]">
              <Camera className="text-brand w-8 h-8" />
            </div>
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-400">CodeSnap.</h1>
          <p className="text-gray-400">Beautiful code snippets for Twitter/X. Zero AI, 100% pure React.</p>
        </header>

        {/* Toolbar */}
        <div className="glass-panel p-4 rounded-xl flex flex-wrap gap-4 justify-between items-center z-20 relative">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Code2 className="w-4 h-4 text-gray-400" />
              <select 
                value={language} 
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-black border border-white/10 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:border-brand"
              >
                <option value="typescript">TypeScript</option>
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="css">CSS</option>
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <PaintBucket className="w-4 h-4 text-gray-400" />
              <select 
                value={theme} 
                onChange={(e) => setTheme(e.target.value)}
                className="bg-black border border-white/10 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:border-brand"
              >
                {themes.map(t => <option key={t.name} value={t.class}>{t.name}</option>)}
              </select>
            </div>
          </div>
          
          <button 
            onClick={handleExport}
            className="flex items-center space-x-2 bg-transparent text-brand px-5 py-2 rounded-lg font-medium hover:bg-brand hover:text-white transition-all btn-glow"
          >
            <Download className="w-4 h-4" /> <span>Export High-Res PNG</span>
          </button>
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Editor */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Editor</label>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full h-[400px] bg-[#111] border border-white/10 rounded-xl p-4 font-mono text-sm text-gray-300 focus:outline-none focus:border-brand transition-colors resize-none custom-scrollbar"
              spellCheck={false}
            />
          </div>

          {/* Canvas Preview */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Canvas</label>
            <div className="flex items-center justify-center bg-[#050505] border border-white/5 rounded-xl h-[400px] overflow-hidden p-8">
              
              {/* The Actual Downloadable Node */}
              <div 
                ref={snapRef} 
                className={`p-10 rounded-2xl shadow-2xl ${theme} flex items-center justify-center transition-all duration-300`}
                style={{ width: "100%", height: "100%" }}
              >
                <div className="w-full max-w-[500px] bg-[#1d1f21] rounded-xl shadow-2xl overflow-hidden border border-white/10">
                  {/* Mac Style Window Controls */}
                  <div className="flex items-center px-4 py-3 bg-black/40 border-b border-white/5">
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                  </div>
                  {/* Code Rendering */}
                  <pre className="p-4 m-0 overflow-hidden text-sm">
                    <code className={`language-${language}`}>{code}</code>
                  </pre>
                </div>
              </div>
              
            </div>
          </div>

        </div>
      </div>
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #333; border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #8b5cf6; }
      `}</style>
    </div>
  );
}
