"use client";
import { useState } from "react";

function MDRenderer({ content }: { content: string }) {
  return (
    <div className="prose prose-invert prose-sm max-w-none text-slate-300 leading-relaxed whitespace-pre-wrap">
      {content.split("\n").map((line, i) => {
        if (line.startsWith("## ")) return <h2 key={i} className="text-blue-400 font-bold text-base mt-4 mb-2">{line.replace("## ", "")}</h2>;
        if (line.startsWith("**") && line.endsWith("**")) return <p key={i} className="font-semibold text-slate-200 mt-3 mb-1">{line.replace(/\*\*/g, "")}</p>;
        if (line.startsWith("- ")) return <li key={i} className="ml-4 text-slate-300">{line.replace("- ", "")}</li>;
        if (line.trim() === "") return <br key={i} />;
        return <p key={i} className="text-slate-300">{line}</p>;
      })}
    </div>
  );
}

export default function ViralHeadlinePage() {
  const [form, setForm] = useState({ articleTopic: "", platform: "LinkedIn", contentType: "Listicle", tone: "Professional" });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    if (!form.articleTopic.trim()) return;
    setLoading(true); setOutput("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      setOutput(data.result ?? data.error ?? "");
    } catch { setOutput("Error: Failed to generate headlines."); }
    finally { setLoading(false); }
  };

  const copyToClipboard = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-950 text-slate-100">
      <header className="border-b border-slate-800 px-6 py-5">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-2xl font-bold text-white">🔥 AI Viral Headline Generator</h1>
          <p className="mt-1 text-sm text-slate-400">20 viral-worthy headlines with scores — powered by DeepSeek AI</p>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <section className="space-y-5">
            <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6 space-y-4">
              <h2 className="text-lg font-semibold text-blue-400">Article Details</h2>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Article Topic <span className="text-red-400">*</span></label>
                <textarea name="articleTopic" value={form.articleTopic} onChange={handleChange} rows={3} placeholder="Describe your article topic in a few sentences..." className="w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Platform</label>
                  <select name="platform" value={form.platform} onChange={handleChange} className="w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-2.5 text-sm text-slate-100 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500">
                    <option>LinkedIn</option>
                    <option>Medium</option>
                    <option>BuzzFeed</option>
                    <option>Twitter/X</option>
                    <option>News</option>
                    <option>Blog</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Content Type</label>
                  <select name="contentType" value={form.contentType} onChange={handleChange} className="w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-2.5 text-sm text-slate-100 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500">
                    <option>Listicle</option>
                    <option>How-To</option>
                    <option>Opinion</option>
                    <option>News</option>
                    <option>Story</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Tone</label>
                  <select name="tone" value={form.tone} onChange={handleChange} className="w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-2.5 text-sm text-slate-100 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500">
                    <option>Professional</option>
                    <option>Casual</option>
                    <option>Provocative</option>
                    <option>Humorous</option>
                    <option>Urgent</option>
                  </select>
                </div>
              </div>
              <button onClick={handleSubmit} disabled={loading || !form.articleTopic.trim()} className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2">
                {loading ? <><span className="animate-spin">⟳</span> Generating...</> : "⚡ Generate Viral Headlines"}
              </button>
            </div>
          </section>
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-300">Headline Variations</h2>
              {output && <button onClick={copyToClipboard} className="text-xs text-blue-400 hover:text-blue-300 border border-blue-500/30 rounded px-3 py-1 transition-colors">{copied ? "✓ Copied!" : "Copy"}</button>}
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6 min-h-[400px] overflow-auto max-h-[80vh]">
              {loading ? <div className="flex items-center justify-center h-64 text-slate-500"><span className="animate-pulse text-sm">Generating viral headlines...</span></div>
              : output ? <MDRenderer content={output} />
              : <div className="flex flex-col items-center justify-center h-64 text-slate-600 text-sm"><span className="text-3xl mb-3">🔥</span>Your headlines will appear here</div>}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
