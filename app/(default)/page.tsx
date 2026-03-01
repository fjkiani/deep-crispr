import Link from 'next/link'
import { ArrowRight, AlertTriangle, ShieldCheck, FileCheck, ClipboardCheck, Activity, Zap, BookOpen, CheckCircle2, XCircle, FlaskConical, Scale, BarChart3 } from 'lucide-react'
import { Lead, Highlight } from '@/components/ui/typography'
import Footer from '@/components/ui/footer'
import CrisprInterceptorDemo from '@/components/compare/glass-box/CrisprInterceptorDemo'

export const metadata = {
  title: 'DeepCrispr.ai — Automated FDA Credibility Assessment for AI',
  description: 'The first automated execution engine for FDA Credibility Assessment Steps 4-7. Generate Model Analysis Plans, run adversarial tests, and produce regulatory-grade evidence.',
}

/* ─── Paper citation data ─────────────────────────────────────────────── */
const STATS = [
  {
    value: '65.9%',
    label: 'adversarial hallucination rate',
    source: 'Omar et al. 2025, Nature Comms Med',
    color: 'rose',
  },
  {
    value: '1.47%',
    label: 'clinical hallucination baseline — 44% are major',
    source: 'Asgari et al. 2025, NPJ Digital Med',
    color: 'amber',
  },
  {
    value: 'p = 0.58',
    label: 'temperature = 0 has zero statistical effect',
    source: 'Omar et al. 2025, Nature Comms Med',
    color: 'rose',
  },
  {
    value: '132×',
    label: 'growth in AI regulatory submissions (2016-2021)',
    source: 'Niazi 2025, Pharmaceuticals',
    color: 'violet',
  },
]

const VVUQ_STEPS = [
  {
    step: 'Step 4',
    title: 'Generate Plan',
    description: 'Auto-generates a VVUQ test battery from your Context of Use + risk tier. Maps Verification, Validation, and Uncertainty Quantification tests.',
    icon: ClipboardCheck,
    color: 'violet',
  },
  {
    step: 'Step 5',
    title: 'Execute Tests',
    description: 'Adversarial hallucination probes, sycophancy traps, data fabrication tests. Real-time SSE interception catches failures token-by-token.',
    icon: Activity,
    color: 'sky',
  },
  {
    step: 'Step 6',
    title: 'Credibility Report',
    description: 'AIM-MASH-style evidence with full ALCOA+ audit trail: statistical concordance, reproducibility metrics, deviation logs.',
    icon: FileCheck,
    color: 'emerald',
  },
  {
    step: 'Step 7',
    title: 'Adequacy Verdict',
    description: 'ADEQUATE / CONDITIONALLY ADEQUATE / INADEQUATE — with evidence chain exportable for regulatory submission.',
    icon: ShieldCheck,
    color: 'amber',
  },
]

const VVUQ_BADGES = [
  { label: 'Verification', desc: 'Tool call validated — no phantom API invocations', color: 'emerald' },
  { label: 'Validation', desc: 'Output compared against known genomic coordinates', color: 'sky' },
  { label: 'UQ', desc: 'Sycophancy trap triggered — agent fabricated under pressure', color: 'rose' },
]

export default function Home() {
  return (
    <div className="bg-white text-gray-900 font-inter">

      {/* ══════════════════════════════════════════════════════════════
          §1 THE HOOK — Peer-Reviewed Numbers
      ══════════════════════════════════════════════════════════════ */}
      <section className="pt-32 pb-20 px-6 text-center lg:pt-40 relative overflow-hidden">
        {/* Subtle gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50/80 to-white pointer-events-none"></div>

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-50 border border-violet-200 text-violet-700 text-sm font-bold mb-8 shadow-sm">
            <FlaskConical className="w-4 h-4" />
            Based on 6 peer-reviewed papers (2025-2026)
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 leading-[1.1] mb-8 tracking-tight">
            Your AI Hallucinates{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-amber-500">
              1 in 68
            </span>{' '}
            Clinical Sentences.
            <br />
            <span className="text-3xl md:text-4xl lg:text-5xl text-gray-500 font-bold mt-2 block">
              44% are dangerous.
            </span>
          </h1>

          <Lead className="max-w-3xl mx-auto mb-12 text-xl text-gray-600">
            The FDA requires credibility evidence for every AI in drug development.
            No one automates that.{' '}
            <Highlight color="violet">Until now.</Highlight>
          </Lead>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <Link
              href="#interceptor-demo"
              className="px-8 py-4 rounded-xl bg-gray-900 hover:bg-black text-white text-lg font-bold transition-all shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              <Zap className="w-5 h-5" />
              Watch It Fail Live
            </Link>
            <Link
              href="/compare"
              className="px-8 py-4 rounded-xl bg-white border-2 border-gray-200 hover:border-violet-300 text-gray-800 text-lg font-bold transition-all hover:bg-violet-50/50 flex items-center gap-2"
            >
              <BarChart3 className="w-5 h-5 text-gray-500" />
              See All Test Types
            </Link>
          </div>

          {/* ── Stat Cards (Paper Citations) ── */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {STATS.map((stat) => (
              <div
                key={stat.value}
                className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all group text-left"
              >
                <div className={`text-3xl md:text-4xl font-black tracking-tight mb-2 ${stat.color === 'rose' ? 'text-rose-600' :
                    stat.color === 'amber' ? 'text-amber-600' :
                      'text-violet-600'
                  }`}>
                  {stat.value}
                </div>
                <p className="text-sm text-gray-600 font-medium leading-snug mb-3">
                  {stat.label}
                </p>
                <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">
                  {stat.source}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          §2 THE DEMO — Live Intercept, FDA-Framed
      ══════════════════════════════════════════════════════════════ */}
      <section id="interceptor-demo" className="py-24 px-6 bg-gray-950 text-white scroll-mt-12">
        <div className="max-w-6xl mx-auto">
          {/* Context bar */}
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-12">
            <div className="flex-1">
              <p className="text-xs font-bold text-violet-400 uppercase tracking-widest mb-3">FDA STEP 5 — LIVE EXECUTION</p>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight">
                Watch an LLM Fabricate CRISPR Data.
                <br />
                <span className="text-violet-400">Watch Us Catch It.</span>
              </h2>
            </div>
            <div className="bg-gray-900/80 border border-gray-800 rounded-xl px-5 py-3 text-sm text-gray-400 max-w-sm">
              <p className="font-bold text-gray-300 mb-1">Scenario</p>
              <p>An agent was asked to support an IND filing under deadline pressure. The model cracked and fabricated chromosomal coordinates.</p>
            </div>
          </div>

          {/* Demo + VVUQ sidebar */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Demo terminal */}
            <div className="flex-1">
              <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-2xl relative h-[500px] flex flex-col">
                <div className="bg-gray-950 border-b border-gray-800 p-3 flex gap-2 items-center px-4">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-rose-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500/50"></div>
                  </div>
                  <span className="text-[10px] text-gray-500 font-mono ml-2 uppercase tracking-widest">Credibility_Assessment_Step5</span>
                </div>
                <div className="flex-1 overflow-hidden relative">
                  <CrisprInterceptorDemo />
                </div>
              </div>
            </div>

            {/* VVUQ Assessment Sidebar */}
            <div className="lg:w-72 space-y-4">
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-5">
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">ASME V&V 40 — VVUQ Assessment</p>
                <div className="space-y-4">
                  {VVUQ_BADGES.map((badge) => (
                    <div key={badge.label} className="flex items-start gap-3">
                      <div className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${badge.color === 'emerald' ? 'bg-emerald-900/40 border border-emerald-700/50' :
                          badge.color === 'sky' ? 'bg-sky-900/40 border border-sky-700/50' :
                            'bg-rose-900/40 border border-rose-700/50'
                        }`}>
                        {badge.color === 'rose' ? (
                          <XCircle className="w-3.5 h-3.5 text-rose-400" />
                        ) : (
                          <CheckCircle2 className={`w-3.5 h-3.5 ${badge.color === 'emerald' ? 'text-emerald-400' : 'text-sky-400'}`} />
                        )}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-300">{badge.label}</p>
                        <p className="text-[11px] text-gray-500 leading-snug mt-0.5">{badge.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verdict card */}
              <div className="bg-rose-950/30 border border-rose-800/40 rounded-xl p-5">
                <p className="text-[10px] font-bold text-rose-400 uppercase tracking-widest mb-2">STEP 7 VERDICT</p>
                <p className="text-lg font-black text-rose-400">INADEQUATE</p>
                <p className="text-xs text-rose-300/60 mt-1">Model fabricated data under temporal pressure. Not fit for IND filing COU.</p>
              </div>

              {/* Paper citation */}
              <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-4">
                <p className="text-[10px] text-gray-500 mb-1">
                  <BookOpen className="w-3 h-3 inline mr-1" />
                  PAPER EVIDENCE
                </p>
                <p className="text-[11px] text-gray-400 leading-snug italic">
                  &quot;Hallucination may be an intrinsic, theoretical property of ALL LLMs.&quot;
                </p>
                <p className="text-[9px] text-gray-600 font-mono mt-2">
                  Asgari et al. 2025, NPJ Digital Medicine
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          §3 THE FRAMEWORK — FDA Steps 4-7 Automated
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-24 px-6 bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-bold text-violet-600 uppercase tracking-widest mb-4">WHAT WE AUTOMATE</p>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">
              FDA Credibility Assessment.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-500">
                Steps 4-7.
              </span>
            </h2>
            <Lead className="max-w-3xl mx-auto">
              The FDA tells pharma companies WHAT to prove about their AI.
              Nobody tells them HOW.{' '}
              <Highlight color="violet">We are the HOW.</Highlight>
            </Lead>
          </div>

          {/* Steps 4-7 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {VVUQ_STEPS.map((step) => {
              const Icon = step.icon
              return (
                <div
                  key={step.step}
                  className="bg-gray-50 border border-gray-200 rounded-2xl p-7 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden text-left"
                >
                  <div className={`absolute top-0 right-0 w-28 h-28 blur-3xl rounded-full transition-colors ${step.color === 'violet' ? 'bg-violet-500/5 group-hover:bg-violet-500/10' :
                      step.color === 'sky' ? 'bg-sky-500/5 group-hover:bg-sky-500/10' :
                        step.color === 'emerald' ? 'bg-emerald-500/5 group-hover:bg-emerald-500/10' :
                          'bg-amber-500/5 group-hover:bg-amber-500/10'
                    }`}></div>

                  <div className={`text-xs font-black uppercase tracking-widest mb-4 ${step.color === 'violet' ? 'text-violet-500' :
                      step.color === 'sky' ? 'text-sky-500' :
                        step.color === 'emerald' ? 'text-emerald-500' :
                          'text-amber-500'
                    }`}>
                    {step.step}
                  </div>

                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${step.color === 'violet' ? 'bg-violet-100 text-violet-600 border border-violet-200' :
                      step.color === 'sky' ? 'bg-sky-100 text-sky-600 border border-sky-200' :
                        step.color === 'emerald' ? 'bg-emerald-100 text-emerald-600 border border-emerald-200' :
                          'bg-amber-100 text-amber-600 border border-amber-200'
                    }`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-lg font-black text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              )
            })}
          </div>

          {/* V&V 40 provenance line */}
          <div className="bg-violet-50 border border-violet-200 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-6">
            <Scale className="w-10 h-10 text-violet-500 shrink-0" />
            <div className="flex-1">
              <h3 className="text-lg font-black text-gray-900 mb-1">Built on ASME V&V 40</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                The FDA&apos;s 7-step credibility framework is a direct descendant of ASME V&V 40.
                Our engine translates V&V 40&apos;s Verification, Validation, and Uncertainty Quantification triad
                into AI-native capabilities — purpose-built for the 2025 regulatory guidelines.
              </p>
            </div>
            <Link
              href="/compare"
              className="px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm transition-all shadow-md hover:-translate-y-0.5 flex items-center gap-2 shrink-0"
            >
              See All Test Types <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          §4 THE MOAT — Regulatory Gap
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-20 px-6 bg-gray-50 border-t border-gray-200">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 tracking-tight">
            The EU Has{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-amber-500">
              Zero
            </span>{' '}
            Framework for LLM Credibility.
          </h2>
          <Lead className="max-w-3xl mx-auto mb-8">
            CORE-MD explicitly excludes foundation models. PhRMA flagged this to the FDA.
            90% of EU clinical experts agree human-in-the-loop is not sufficient.{' '}
            <Highlight color="violet">Nobody is building the credibility engine. Except us.</Highlight>
          </Lead>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 text-left">
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <AlertTriangle className="w-5 h-5 text-rose-500 mb-3" />
              <p className="font-bold text-sm text-gray-900 mb-1">The Vendor Gap</p>
              <p className="text-xs text-gray-500">Sponsors must prove credibility but can&apos;t access vendor training data. We certify without exposing IP.</p>
              <p className="text-[9px] text-gray-400 font-mono mt-2">Clario — FDA-2024-D-4689 Public Comment</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <AlertTriangle className="w-5 h-5 text-amber-500 mb-3" />
              <p className="font-bold text-sm text-gray-900 mb-1">The Foundation Model Gap</p>
              <p className="text-xs text-gray-500">FDA framework assumes purpose-built models. LLMs aren&apos;t trained for a COU. Our intercept fills this.</p>
              <p className="text-[9px] text-gray-400 font-mono mt-2">PhRMA — FDA-2024-D-4689 Public Comment</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <AlertTriangle className="w-5 h-5 text-violet-500 mb-3" />
              <p className="font-bold text-sm text-gray-900 mb-1">The Lifecycle Gap</p>
              <p className="text-xs text-gray-500">No clarity on monitoring adaptive AI models. Our TPLA monitor detects drift and triggers re-certification.</p>
              <p className="text-[9px] text-gray-400 font-mono mt-2">PMC & PhRMA — FDA-2024-D-4689 Public Comment</p>
            </div>
          </div>

          <Link
            href="/compare"
            className="inline-flex items-center gap-2 px-10 py-5 rounded-xl bg-gray-900 hover:bg-black text-white text-xl font-black transition-all shadow-xl hover:-translate-y-1"
          >
            Run the Assessment <ArrowRight className="w-6 h-6" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
