"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Bot, ChevronDown, Copy, Menu, Plus, Send, Sparkles, Square, User, X } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };
type Provider = "openrouter" | "gemini";

const starters = [
  "Explain a difficult topic in simple words",
  "Help me build a modern website",
  "Write a clear and professional email",
  "Give me ideas for a new project",
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [provider, setProvider] = useState<Provider>("openrouter");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  function newChat() { abortRef.current?.abort(); setMessages([]); setInput(""); setError(""); setLoading(false); }

  async function sendMessage(event?: FormEvent, preset?: string) {
    event?.preventDefault();
    const text = (preset ?? input).trim();
    if (!text || loading) return;
    const nextMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages([...nextMessages, { role: "assistant", content: "" }]);
    setInput(""); setError(""); setLoading(true);
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages, provider }),
        signal: controller.signal,
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || `Request failed (${response.status})`);
      }
      if (!response.body) throw new Error("Streaming is not available in this response.");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setMessages([...nextMessages, { role: "assistant", content: answer }]);
      }
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
      setMessages(nextMessages);
    } finally {
      setLoading(false);
      abortRef.current = null;
    }
  }

  async function copy(text: string) {
    try { await navigator.clipboard.writeText(text); } catch { setError("Could not access clipboard."); }
  }

  return (
    <div className="flex min-h-screen bg-[#08090d]">
      {mobileMenu && <button aria-label="Close menu" onClick={() => setMobileMenu(false)} className="fixed inset-0 z-20 bg-black/60 md:hidden"/>}
      <aside className={`${mobileMenu ? "translate-x-0" : "-translate-x-full"} fixed inset-y-0 left-0 z-30 flex w-[280px] flex-col border-r border-white/[0.07] bg-[#0c0d13] p-4 transition-transform md:static md:translate-x-0`}>
        <div className="flex items-center justify-between px-2 py-2">
          <Link href="/" className="flex items-center gap-2 font-semibold"><span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300"><Sparkles size={17}/></span>KrishAI</Link>
          <button onClick={() => setMobileMenu(false)} className="text-zinc-500 md:hidden"><X size={18}/></button>
        </div>
        <button onClick={newChat} className="mt-8 flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm hover:bg-white/10"><Plus size={16}/> New chat</button>
        <div className="mt-8 px-2 text-[11px] font-semibold uppercase tracking-[.18em] text-zinc-600">Workspace</div>
        <div className="mt-3 rounded-xl bg-violet-500/10 px-3 py-3 text-sm text-violet-200"><Bot className="mr-2 inline" size={16}/> AI Assistant</div>
        <div className="mt-auto rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
          <div className="flex items-center gap-2 text-sm font-medium"><ShieldCheckIcon/> Private by design</div>
          <p className="mt-2 text-xs leading-5 text-zinc-500">Your provider keys stay on the server. Avoid sharing sensitive personal information.</p>
        </div>
        <Link href="/" className="mt-4 flex items-center gap-2 px-2 py-2 text-xs text-zinc-500 hover:text-white"><ArrowLeft size={14}/> Back to home</Link>
      </aside>

      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[65px] items-center justify-between border-b border-white/[0.07] px-4 sm:px-7">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileMenu(true)} className="text-zinc-400 md:hidden"><Menu size={20}/></button>
            <div><div className="text-sm font-medium">AI Assistant</div><div className="text-[11px] text-zinc-500">Choose a model provider and start a conversation</div></div>
          </div>
          <div className="relative flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"/>
            <select aria-label="AI provider" value={provider} onChange={e => setProvider(e.target.value as Provider)} className="max-w-[150px] appearance-none bg-transparent pr-4 text-zinc-200 outline-none">
              <option value="openrouter" className="bg-[#11131b]">OpenRouter</option>
              <option value="gemini" className="bg-[#11131b]">Google Gemini</option>
            </select><ChevronDown size={12} className="pointer-events-none absolute right-3 text-zinc-500"/>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto px-4 py-8 sm:px-8">
          <div className="mx-auto max-w-3xl">
            {messages.length === 0 ? <div className="flex min-h-[60vh] flex-col justify-center">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-300"><Sparkles size={23}/></div>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">What can I help you <span className="gradient-text">create today?</span></h1>
              <p className="mt-3 text-sm text-zinc-500">Ask a question, explore an idea, or get help with your next project.</p>
              <div className="mt-9 grid gap-3 sm:grid-cols-2">
                {starters.map(s => <button key={s} onClick={() => sendMessage(undefined, s)} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 text-left text-sm text-zinc-300 transition hover:border-violet-400/30 hover:bg-violet-500/[0.06]">{s}<ArrowLeft className="float-right rotate-[135deg] text-zinc-600" size={15}/></button>)}
              </div>
            </div> : <div className="space-y-8">
              {messages.map((m, i) => <div key={i} className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                {m.role === "assistant" && <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300"><Bot size={17}/></div>}
                <div className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm ${m.role === "user" ? "bg-violet-500 text-white" : "border border-white/[0.07] bg-white/[0.035] text-zinc-200"}`}>
                  {m.role === "assistant" ? <div className="markdown"><ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content || (loading ? "Thinking…" : "")}</ReactMarkdown></div> : <p className="whitespace-pre-wrap leading-7">{m.content}</p>}
                  {m.role === "assistant" && m.content && <button onClick={() => copy(m.content)} className="mt-3 flex items-center gap-1.5 text-[11px] text-zinc-500 hover:text-zinc-200"><Copy size={12}/> Copy</button>}
                </div>
                {m.role === "user" && <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/10 text-zinc-300"><User size={16}/></div>}
              </div>)}
              <div ref={bottomRef}/>
            </div>}
            {error && <div role="alert" className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</div>}
          </div>
        </section>

        <div className="px-4 pb-5 pt-2 sm:px-8">
          <form onSubmit={sendMessage} className="mx-auto max-w-3xl rounded-2xl border border-white/[0.12] bg-[#11131a] p-3 shadow-2xl shadow-black/20 focus-within:border-violet-400/40">
            <textarea value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void sendMessage(); } }} placeholder="Message KrishAI..." rows={2} className="max-h-40 min-h-[55px] w-full resize-y bg-transparent px-2 py-2 text-sm leading-6 text-white outline-none placeholder:text-zinc-600"/>
            <div className="flex items-center justify-between px-1 pt-2">
              <span className="text-[11px] text-zinc-600">AI can make mistakes. Verify important information.</span>
              {loading ? <button type="button" onClick={() => abortRef.current?.abort()} className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-700 text-white hover:bg-zinc-600" aria-label="Stop generating"><Square size={13}/></button> : <button type="submit" disabled={!input.trim()} className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500 text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-40" aria-label="Send message"><Send size={15}/></button>}
            </div>
          </form>
          <p className="mt-3 text-center text-[10px] text-zinc-700">KrishAI uses third-party AI providers. Availability and free quotas depend on each provider.</p>
        </div>
      </main>
    </div>
  );
}

function ShieldCheckIcon() {
  return <span className="text-emerald-400"><Sparkles size={15}/></span>;
}
