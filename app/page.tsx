import Link from "next/link";
import { ArrowRight, BrainCircuit, Code2, Globe2, ShieldCheck, Sparkles, Zap } from "lucide-react";

const features = [
  { icon: BrainCircuit, title: "Multiple AI providers", text: "Connect supported models from different providers through one simple workspace." },
  { icon: Code2, title: "Built for creating", text: "Draft, explain code, brainstorm, summarize, and learn with your selected model." },
  { icon: ShieldCheck, title: "Your keys stay private", text: "Provider credentials are used on the server and are never sent to the browser." },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="glow pointer-events-none absolute -top-48 left-1/2 h-[600px] w-[900px] -translate-x-1/2" />
      <header className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300"><Sparkles size={19}/></span>
          KrishAI
        </Link>
        <nav className="flex items-center gap-5 text-sm text-zinc-400">
          <a href="#features" className="hidden hover:text-white sm:block">Features</a>
          <Link href="/chat" className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-white hover:bg-white/10">Open app <ArrowRight className="ml-1 inline" size={14}/></Link>
        </nav>
      </header>

      <section className="relative mx-auto flex max-w-5xl flex-col items-center px-6 pb-24 pt-24 text-center sm:pt-32">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/[0.07] px-4 py-2 text-xs text-violet-200">
          <span className="h-2 w-2 rounded-full bg-emerald-400"/> A smarter workspace for AI
        </div>
        <h1 className="max-w-4xl text-5xl font-semibold tracking-[-.055em] sm:text-7xl">
          Your intelligence.<br/><span className="gradient-text">Without limits.</span>
        </h1>
        <p className="mt-7 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
          Explore multiple AI models, solve complex problems, write better, and build faster — all from one focused workspace.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/chat" className="rounded-full bg-violet-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-950/50 transition hover:bg-violet-400">Start chatting <ArrowRight className="ml-2 inline" size={16}/></Link>
          <a href="#features" className="rounded-full border border-white/10 px-7 py-3.5 text-sm text-zinc-300 transition hover:bg-white/[0.06]">Explore features</a>
        </div>
        <div className="mt-20 grid w-full max-w-3xl grid-cols-3 gap-3 text-left">
          {["One workspace", "Model choice", "Simple workflow"].map((item, i) => (
            <div key={item} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 sm:p-5">
              <div className="mb-2 text-xs text-violet-300">0{i+1}</div><div className="text-xs font-medium text-zinc-200 sm:text-sm">{item}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="relative mx-auto max-w-6xl px-6 pb-28">
        <div className="mb-10 text-center"><p className="text-xs font-semibold uppercase tracking-[.25em] text-violet-300">One platform, more possibilities</p><h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Everything starts with a question.</h2></div>
        <div className="grid gap-4 md:grid-cols-3">
          {features.map(({icon: Icon, title, text}) => <article key={title} className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-7">
            <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-300"><Icon size={21}/></div>
            <h3 className="text-lg font-semibold">{title}</h3><p className="mt-3 text-sm leading-7 text-zinc-400">{text}</p>
          </article>)}
        </div>
      </section>
      <footer className="border-t border-white/[0.07] px-6 py-8 text-center text-xs text-zinc-500">© {new Date().getFullYear()} KrishAI. Built for curious minds.</footer>
    </main>
  );
}
