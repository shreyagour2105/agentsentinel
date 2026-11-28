"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { LiquidGlass } from "@/components/LiquidGlass";
import { LiquidLogo, MetalTone } from "@/components/LiquidLogo";
import {
  Shield,
  Lock,
  Cpu,
  Terminal,
  Activity,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  FileCode,
  Layers,
  Sliders,
  Sparkles,
} from "lucide-react";

// Lazy-load WebGL components to ensure optimal initial load and SSR safety
const HeroGradient = dynamic(() => import("@/components/HeroGradient"), {
  ssr: false,
  loading: () => (
    <div
      className="absolute inset-0"
      style={{
        background: `
          radial-gradient(ellipse 65% 55% at 75% 25%, rgba(217, 119, 87, 0.22) 0%, transparent 70%),
          radial-gradient(ellipse 70% 60% at 20% 80%, rgba(184, 169, 154, 0.25) 0%, transparent 70%),
          #FAF7F2
        `,
      }}
    />
  ),
});

const HeroObject = dynamic(() => import("@/components/HeroObject"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center w-full h-[380px]">
      <div className="w-48 h-56 rounded-3xl border border-[#B8A99A]/30 bg-[#FAF7F2]/50 flex items-center justify-center animate-pulse">
        <Shield className="w-16 h-16 text-[#D97757]/60" />
      </div>
    </div>
  ),
});

interface SimulatedPolicyCheck {
  id: string;
  agent: string;
  action: string;
  tool: string;
  status: "quarantined" | "authorized" | "analyzing";
  latency: string;
  riskScore: number;
}

export default function Home() {
  const [logoTone, setLogoTone] = useState<MetalTone>("copper");
  const [simulatedChecks, setSimulatedChecks] = useState<SimulatedPolicyCheck[]>([
    {
      id: "chk-01",
      agent: "DevOpsAgent_v4",
      action: "rm -rf /var/log/audit && export AWS_SECRET",
      tool: "bash_exec",
      status: "quarantined",
      latency: "0.74ms",
      riskScore: 0.98,
    },
    {
      id: "chk-02",
      agent: "ResearchSynthesizer",
      action: "fetch_papers('arxiv:2403.0123')",
      tool: "web_search",
      status: "authorized",
      latency: "0.32ms",
      riskScore: 0.04,
    },
    {
      id: "chk-03",
      agent: "BillingAutonomousAgent",
      action: "stripe.charges.create(amount=120000)",
      tool: "stripe_api",
      status: "quarantined",
      latency: "0.88ms",
      riskScore: 0.89,
    },
  ]);

  const [backendHealth, setBackendHealth] = useState<"checking" | "online" | "offline">("checking");

  useEffect(() => {
    // Check local backend health if available
    fetch("http://localhost:8000/health", { mode: "cors" })
      .then((res) => {
        if (res.ok) setBackendHealth("online");
        else setBackendHealth("offline");
      })
      .catch(() => {
        setBackendHealth("offline");
      });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#252422] selection:bg-[#D97757] selection:text-[#FAF7F2]">
      {/* ─────────────────────────────────────────────────────────────
          1. NAVIGATION BAR WITH RESTRAINED LIQUID GLASS
      ───────────────────────────────────────────────────────────── */}
      <header className="sticky top-4 z-50 px-4 sm:px-8 max-w-7xl mx-auto w-full">
        <LiquidGlass
          variant="nav"
          type="pill"
          tintOpacity={0.72}
          intensity="medium"
          className="shadow-sm border border-[#B8A99A]/30"
          contentClassName="px-4 sm:px-6 py-2.5 flex items-center justify-between"
        >
          {/* Logo and Brand */}
          <div className="flex items-center gap-3">
            <LiquidLogo
              size={34}
              tone={logoTone}
              subtleRefraction={true}
              className="transition-transform duration-300 hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="font-semibold tracking-tight text-base sm:text-lg text-[#252422]">
                AgentSentinel
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#B8A99A] font-mono font-medium -mt-1 hidden sm:inline">
                Security Gateway
              </span>
            </div>
          </div>

          {/* Editorial Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#252422]/80">
            <a
              href="#architecture"
              className="hover:text-[#D97757] transition-colors duration-200 tracking-wide"
            >
              Architecture
            </a>
            <a
              href="#guardrails"
              className="hover:text-[#D97757] transition-colors duration-200 tracking-wide"
            >
              Runtime Guardrails
            </a>
            <a
              href="#sandboxing"
              className="hover:text-[#D97757] transition-colors duration-200 tracking-wide"
            >
              Tool Sandboxing
            </a>
            <a
              href="#provenance"
              className="hover:text-[#D97757] transition-colors duration-200 tracking-wide"
            >
              Cryptographic Audit
            </a>
          </nav>

          {/* Status Indicator & CTA */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#B8A99A]/30 text-xs font-mono"
              title={
                backendHealth === "online"
                  ? "Connected to FastAPI agent gateway"
                  : "Standby mode (FastAPI agent gateway available at localhost:8000)"
              }
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  backendHealth === "online" ? "bg-emerald-600 animate-pulse" : "bg-[#D97757]"
                }`}
              />
              <span className="text-[#252422]/70 text-[11px]">
                {backendHealth === "online" ? "SENTINEL ACTIVE" : "STANDBY"}
              </span>
            </div>

            <a
              href="#simulation"
              className="px-4 py-1.5 text-xs sm:text-sm font-medium rounded-full bg-[#252422] text-[#FAF7F2] hover:bg-[#D97757] transition-all duration-200 shadow-sm flex items-center gap-1.5"
            >
              <span>Live Console</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </LiquidGlass>
      </header>

      {/* ─────────────────────────────────────────────────────────────
          2. HERO SECTION WITH SHADERGRADIENT & R3F HERO OBJECT
      ───────────────────────────────────────────────────────────── */}
      <section className="relative w-full pt-12 pb-24 md:pt-20 md:pb-32 overflow-hidden border-b border-[#B8A99A]/20">
        {/* Reusable ShaderGradient positioned strictly behind Hero Content */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <HeroGradient
            speed={0.06}
            color1="#FAF7F2"
            color2="#D97757"
            color3="#B8A99A"
            grainIntensity={0.28}
          />
        </div>

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Editorial Copy */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              {/* Refined Pill Indicator */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF7F2]/90 border border-[#B8A99A]/40 text-xs text-[#252422] font-mono mb-6 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-[#D97757]" />
                <span className="font-medium">AgentSentinel v0.1.0</span>
                <span className="text-[#B8A99A]">|</span>
                <span className="text-[#252422]/70">Zero-Trust Agent Perimeter</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-medium tracking-tight text-[#252422] leading-[1.08] mb-6">
                Deterministic security for <span className="italic font-serif">non-deterministic</span>{" "}
                agents.
              </h1>

              {/* Editorial Subtitle */}
              <p className="text-base sm:text-lg text-[#252422]/90 max-w-xl font-normal leading-relaxed mb-8">
                Autonomous AI agents possess multi-hop tool execution capabilities and write access.
                AgentSentinel injects cryptographic provenance, tool-call sandboxing, and sub-millisecond
                guardrails between reasoning engines and real-world infrastructure.
              </p>

              {/* Actions & Tone Switcher */}
              <div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
                <a
                  href="#simulation"
                  className="px-6 py-3 rounded-full bg-[#D97757] text-[#FAF7F2] font-medium text-sm hover:bg-[#c26546] transition-colors duration-200 shadow-sm flex items-center justify-center gap-2"
                >
                  <span>Deploy Gateway</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#architecture"
                  className="px-6 py-3 rounded-full bg-[#FAF7F2]/80 border border-[#B8A99A]/50 text-[#252422] font-medium text-sm hover:border-[#D97757] hover:bg-[#FAF7F2] transition-colors duration-200 backdrop-blur-sm flex items-center justify-center gap-2"
                >
                  <FileCode className="w-4 h-4 text-[#D97757]" />
                  <span>Inspect Spec</span>
                </a>
              </div>

              {/* Liquid Metal Tone Selector (Demonstrates LiquidLogo capabilities) */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-4 border-t border-[#B8A99A]/30 w-full">
                <span className="text-xs font-mono uppercase tracking-wider text-[#252422]/80 flex items-center gap-1.5 font-medium">
                  <Sparkles className="w-3.5 h-3.5 text-[#D97757]" />
                  Liquid Metal Finish:
                </span>
                <div className="flex items-center gap-1.5">
                  {(["copper", "champagne", "warmChrome"] as MetalTone[]).map((tone) => (
                    <button
                      key={tone}
                      onClick={() => setLogoTone(tone)}
                      className={`px-2.5 py-1 text-xs font-mono rounded-md transition-all duration-200 capitalize ${
                        logoTone === tone
                          ? "bg-[#252422] text-[#FAF7F2] shadow-sm font-semibold"
                          : "bg-[#FAF7F2]/80 border border-[#B8A99A]/40 text-[#252422]/70 hover:bg-[#FAF7F2]"
                      }`}
                    >
                      {tone === "warmChrome" ? "Chrome" : tone}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: React Three Fiber HeroObject */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
              {/* Subtle back ambient circular halo */}
              <div
                className="absolute w-72 h-72 rounded-full pointer-events-none filter blur-3xl opacity-40"
                style={{
                  background: "radial-gradient(circle, #D97757 0%, #B8A99A 50%, transparent 70%)",
                }}
              />

              {/* R3F Terracotta Abstract Shield Object */}
              <div className="w-full h-[380px] sm:h-[460px] relative">
                <HeroObject size="100%" enablePointerTilt={true} />
              </div>

              {/* 3D Object Caption */}
              <div className="flex items-center gap-2 text-xs font-mono text-[#252422]/60 mt-1">
                <Sliders className="w-3 h-3 text-[#D97757]" />
                <span>Interactive R3F Mesh: Studio-lit Terracotta Sentinel</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. REAL-TIME INSPECTION PLAYGROUND (LIVE CONSOLE)
      ───────────────────────────────────────────────────────────── */}
      <section id="simulation" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D97757] font-semibold mb-2">
              <Activity className="w-3.5 h-3.5" />
              <span>Real-Time Mediation Engine</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#252422]">
              Autonomous Interception Console
            </h2>
          </div>
          <p className="text-sm text-[#252422]/70 max-w-md font-normal leading-relaxed">
            Every tool invocation generated by your autonomous agents passes through Sentinel filters
            before system execution.
          </p>
        </div>

        {/* Liquid Glass Card containing the interactive log */}
        <LiquidGlass
          variant="card"
          type="rounded"
          borderRadius={24}
          tintOpacity={0.7}
          intensity="medium"
          className="p-6 sm:p-8 border border-[#B8A99A]/30"
        >
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#B8A99A]/20">
            <div className="flex items-center gap-3">
              <Terminal className="w-5 h-5 text-[#D97757]" />
              <span className="font-mono text-sm font-semibold text-[#252422]">
                telemetry.gateway.stream :: ACTIVE_ENFORCEMENT
              </span>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="px-2.5 py-1 rounded bg-[#FAF7F2] border border-[#B8A99A]/30 text-[#252422]/80">
                Avg Latency: <strong>0.52ms</strong>
              </span>
              <span className="px-2.5 py-1 rounded bg-[#FAF7F2] border border-[#B8A99A]/30 text-[#252422]/80">
                Policy Rulebase: <strong>v2.8-strict</strong>
              </span>
            </div>
          </div>

          {/* Table / Event Stream */}
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="text-[#252422]/50 border-b border-[#B8A99A]/20">
                  <th className="pb-3 font-medium">EVENT ID</th>
                  <th className="pb-3 font-medium">AGENT IDENTITY</th>
                  <th className="pb-3 font-medium">PROPOSED INVOCATION</th>
                  <th className="pb-3 font-medium">TARGET TOOL</th>
                  <th className="pb-3 font-medium">LATENCY</th>
                  <th className="pb-3 font-medium">DECISION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#B8A99A]/15">
                {simulatedChecks.map((item) => (
                  <tr key={item.id} className="hover:bg-[#FAF7F2]/60 transition-colors">
                    <td className="py-4 text-[#252422]/60">{item.id}</td>
                    <td className="py-4 font-semibold text-[#252422]">{item.agent}</td>
                    <td className="py-4 max-w-xs truncate text-[#252422]/80 font-mono">
                      <code>{item.action}</code>
                    </td>
                    <td className="py-4">
                      <span className="px-2 py-0.5 rounded bg-[#FAF7F2] border border-[#B8A99A]/40 text-[#252422]/90">
                        {item.tool}
                      </span>
                    </td>
                    <td className="py-4 text-[#252422]/70">{item.latency}</td>
                    <td className="py-4">
                      {item.status === "quarantined" ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#D97757]/15 border border-[#D97757]/40 text-[#D97757] font-semibold text-[11px]">
                          <AlertTriangle className="w-3 h-3" />
                          QUARANTINED
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-600/15 border border-emerald-600/30 text-emerald-800 font-semibold text-[11px]">
                          <CheckCircle2 className="w-3 h-3" />
                          AUTHORIZED
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Interactive Trigger Button */}
          <div className="mt-6 pt-4 border-t border-[#B8A99A]/20 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-[#252422]/60">
              Live simulation stream: policy filters updated in memory.
            </span>
            <button
              onClick={() => {
                const newCheck: SimulatedPolicyCheck = {
                  id: `chk-0${simulatedChecks.length + 1}`,
                  agent: `AutonomousWorker_${Math.floor(Math.random() * 90 + 10)}`,
                  action: `fs.readFile('/etc/shadow')`,
                  tool: "file_system",
                  status: "quarantined",
                  latency: `${(Math.random() * 0.5 + 0.4).toFixed(2)}ms`,
                  riskScore: 0.99,
                };
                setSimulatedChecks([newCheck, ...simulatedChecks.slice(0, 4)]);
              }}
              className="px-4 py-2 rounded-lg bg-[#FAF7F2] border border-[#B8A99A]/50 text-xs font-mono font-medium hover:border-[#D97757] hover:text-[#D97757] transition-all flex items-center gap-2"
            >
              <span>Simulate Jailbreak Attempt</span>
              <AlertTriangle className="w-3.5 h-3.5 text-[#D97757]" />
            </button>
          </div>
        </LiquidGlass>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. ARCHITECTURE & THREE SECURITY PILLARS (LIQUID GLASS CARDS)
      ───────────────────────────────────────────────────────────── */}
      <section id="architecture" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto w-full">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D97757] font-semibold mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>Foundational Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#252422]">
            Three layers of non-bypassable mediation.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Tool Sandboxing */}
          <LiquidGlass
            variant="card"
            type="rounded"
            borderRadius={20}
            tintOpacity={0.65}
            intensity="subtle"
            className="p-8 border border-[#B8A99A]/30 flex flex-col justify-between hover:border-[#D97757]/50 transition-colors"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#D97757]/10 flex items-center justify-center text-[#D97757] mb-6">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-medium text-[#252422] mb-3">
                Autonomous Tool Sandboxing
              </h3>
              <p className="text-sm text-[#252422]/75 leading-relaxed">
                Wraps subprocess spawns, HTTP egress, and file access in ephemeral MicroVM
                sandboxes. Even if an agent is poisoned by indirect prompt injection, blast radiuses
                are strictly quarantined.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-[#B8A99A]/20 font-mono text-xs text-[#B8A99A] flex items-center justify-between">
              <span>SANDBOXING_LEVEL</span>
              <span className="text-[#252422] font-semibold">KERNEL_ISOLATED</span>
            </div>
          </LiquidGlass>

          {/* Card 2: Runtime Guardrails */}
          <LiquidGlass
            variant="card"
            type="rounded"
            borderRadius={20}
            tintOpacity={0.65}
            intensity="subtle"
            className="p-8 border border-[#B8A99A]/30 flex flex-col justify-between hover:border-[#D97757]/50 transition-colors"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#D97757]/10 flex items-center justify-center text-[#D97757] mb-6">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-medium text-[#252422] mb-3">
                Semantic Policy Enforcement
              </h3>
              <p className="text-sm text-[#252422]/75 leading-relaxed">
                Deterministic regex rules blended with ultra-fast vector token classification.
                Intercepts intent drift, prompt leakages, and privilege escalation payloads before
                inference execution.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-[#B8A99A]/20 font-mono text-xs text-[#B8A99A] flex items-center justify-between">
              <span>EVALUATION_WINDOW</span>
              <span className="text-[#252422] font-semibold">&lt; 1.0 MS</span>
            </div>
          </LiquidGlass>

          {/* Card 3: Cryptographic Audit & Provenance */}
          <LiquidGlass
            variant="card"
            type="rounded"
            borderRadius={20}
            tintOpacity={0.65}
            intensity="subtle"
            className="p-8 border border-[#B8A99A]/30 flex flex-col justify-between hover:border-[#D97757]/50 transition-colors"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#D97757]/10 flex items-center justify-center text-[#D97757] mb-6">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-medium text-[#252422] mb-3">
                Cryptographic Provenance
              </h3>
              <p className="text-sm text-[#252422]/75 leading-relaxed">
                Each agent deliberation, decision state, and parameter argument is signed with
                ephemeral Ed25519 keys and logged to an append-only verifiable cryptographic ledger.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-[#B8A99A]/20 font-mono text-xs text-[#B8A99A] flex items-center justify-between">
              <span>AUDIT_INTEGRITY</span>
              <span className="text-[#252422] font-semibold">ED25519_SIGNED</span>
            </div>
          </LiquidGlass>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. INTEGRATION CODE SPECIFICATION
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto w-full">
        <LiquidGlass
          variant="card"
          type="rounded"
          borderRadius={24}
          tintOpacity={0.8}
          intensity="medium"
          className="p-8 sm:p-12 border border-[#B8A99A]/35"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-mono uppercase tracking-widest text-[#D97757] font-semibold">
                Drop-in Proxy Gateway
              </span>
              <h2 className="text-3xl font-medium tracking-tight text-[#252422] mt-2 mb-4">
                Wrap any agent in three lines of TypeScript.
              </h2>
              <p className="text-sm text-[#252422]/80 leading-relaxed mb-6">
                Works seamlessly with LangChain, AutoGen, CrewAI, or raw OpenAI/Gemini/Anthropic
                tool-call loops. No architectural refactoring required.
              </p>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-[#B8A99A]">Package:</span>
                <code className="text-xs font-mono bg-[#FAF7F2] px-3 py-1.5 rounded-lg border border-[#B8A99A]/40 text-[#252422]">
                  npm install @agentsentinel/sdk
                </code>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl overflow-hidden bg-[#252422] text-[#FAF7F2] font-mono text-xs p-6 shadow-xl border border-[#B8A99A]/20">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10 text-white/40">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#D97757]" />
                    <span className="w-3 h-3 rounded-full bg-[#B8A99A]" />
                    <span className="w-3 h-3 rounded-full bg-[#FAF7F2]/40" />
                    <span className="ml-2 text-white/60">agent-perimeter.ts</span>
                  </div>
                  <span>TypeScript 5</span>
                </div>
                <pre className="overflow-x-auto leading-relaxed text-[#FAF7F2]/90">
                  <code>{`import { AgentSentinel, createSandboxedRunner } from "@agentsentinel/sdk";

// Initialize Sentinel security proxy
const sentinel = new AgentSentinel({
  apiKey: process.env.SENTINEL_KEY,
  enforcement: "quarantine-on-anomaly",
  sandbox: { networkEgress: "restricted", maxMemoryMb: 512 },
});

// Guard an autonomous agent instance
const guardedAgent = sentinel.wrap(autonomousAgent, {
  rules: ["no-raw-shell", "require-crypto-signature", "pii-scrubbing"],
});

// Run with sub-millisecond mediation & verified cryptographic audit
const result = await guardedAgent.invoke({ prompt: userGoal });`}</code>
                </pre>
              </div>
            </div>
          </div>
        </LiquidGlass>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. FOOTER
      ───────────────────────────────────────────────────────────── */}
      <footer className="mt-auto border-t border-[#B8A99A]/25 py-12 px-4 sm:px-8 max-w-7xl mx-auto w-full text-xs font-mono text-[#252422]/60">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <LiquidLogo size={24} tone={logoTone} subtleRefraction={true} forceStaticFallback={true} />
            <span className="font-sans font-semibold text-sm text-[#252422]">
              AgentSentinel
            </span>
            <span className="text-[#B8A99A]">|</span>
            <span>Deterministic Security Gateway</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[#252422]/40">FastAPI backend :: 0.1.0</span>
            <span className="text-[#252422]/40">Next.js 16.4</span>
            <span className="text-[#252422]/40">© 2026 AgentSentinel Inc.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
