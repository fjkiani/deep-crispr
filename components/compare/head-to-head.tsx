"use client"
import { ShieldCheck, AlertCircle, RefreshCw, FlaskConical, FileSearch, Cpu, BrainCircuit } from 'lucide-react'

type Competitor = {
  id: string
  name: string
  category: string
  theirApproach: string
  ourAdvantage: string
  verdict: string
}

const competitors: Competitor[] = [
  {
    id: 'crispor',
    name: 'CRISPOR / Cas-OFFinder',
    category: 'Off-Target Prediction',
    theirApproach: 'Static command-line tools that produce coordinate dumps with no provenance, no FDA traceability, and no audit trail. Outputs require manual QC before submission.',
    ourAdvantage: 'Automated off-target evaluation with full CRISPOR query trace attached to every result. Every coordinate is provenance-locked to a specific tool version and run timestamp.',
    verdict: 'Replace manual export + review with a certified, audit-ready report generated in minutes.',
  },
  {
    id: 'deepeval',
    name: 'Generic LLM Eval Frameworks',
    category: 'AI Evaluation',
    theirApproach: 'General-purpose eval tools (e.g. DeepEval, Ragas) designed for NLP tasks. No understanding of FDA V&V 40, biomedical policy constraints, or IND-submission requirements.',
    ourAdvantage: 'Purpose-built for ASME V&V 40 — Verification, Validation, and Uncertainty Quantification. Every test maps directly to an FDA credibility assessment question.',
    verdict: 'Swap opaque benchmark scores for FDA-interpretable VVUQ verdicts your CMC team can sign off on.',
  },
  {
    id: 'benchling',
    name: 'Benchling & LIMS Platforms',
    category: 'Data Provenance',
    theirApproach: 'Experimental data management with no AI output interception layer. If an AI agent generates a hallucinated genomic coordinate, it enters the LIMS silently.',
    ourAdvantage: 'Governance intercept layer sits upstream of LIMS. Fabricated coordinates, unverified MIT scores, and unsupported tool calls are blocked before they ever touch your data.',
    verdict: 'Add a real-time policy enforcement layer between your AI agents and your LIMS.',
  },
  {
    id: 'manual',
    name: 'Manual Expert Review',
    category: 'Current Standard',
    theirApproach: 'Bioinformaticians manually review AI outputs before IND submission. Slow, expensive, and still error-prone — reviewers miss subtle hallucinations in long genomic outputs.',
    ourAdvantage: 'Automated stream-level interception catches fabrication patterns token-by-token, faster than human review — with a machine-readable audit log for 21 CFR compliance.',
    verdict: 'Cut pre-submission review time from days to minutes without sacrificing regulatory confidence.',
  },
]

const ICON_MAP: Record<string, React.ElementType> = {
  crispor: FlaskConical,
  deepeval: BrainCircuit,
  benchling: FileSearch,
  manual: Cpu,
}

export default function HeadToHead() {
  return (
    <div className="mt-24 pt-16 border-t border-gray-200">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 tracking-tight">
          You Wouldn&apos;t File an IND Without Validation.<br />Why Deploy AI Without Certification?
        </h2>
        <p className="text-gray-600 font-medium text-lg leading-relaxed">
          Every tool in your current stack — CRISPOR, LIMS, eval frameworks — was built before AI agents existed.
          None of them intercept hallucinations. None produce FDA-interpretable verdicts. We do.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {competitors.map((comp) => {
          const Icon = ICON_MAP[comp.id] || FlaskConical
          return (
            <div key={comp.id} className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm hover:shadow-lg transition-shadow group flex flex-col h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-violet-50 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-violet-100 transition-colors" />

              <div className="relative z-10 flex-grow">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-gray-500" />
                  </div>
                  <span className="text-[11px] font-bold text-violet-500 uppercase tracking-widest">{comp.category}</span>
                </div>
                <h3 className="text-lg font-black text-gray-900 mb-5">{comp.name}</h3>

                <div className="space-y-5">
                  <div>
                    <h4 className="flex items-center gap-1.5 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                      <AlertCircle className="w-3.5 h-3.5" /> Their Gap
                    </h4>
                    <p className="text-sm text-gray-600 font-medium leading-relaxed">{comp.theirApproach}</p>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2">
                      <ShieldCheck className="w-3.5 h-3.5" /> DeepCrispr.ai
                    </h4>
                    <p className="text-sm text-gray-900 font-medium leading-relaxed">{comp.ourAdvantage}</p>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-6 pt-5 border-t border-gray-100">
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                    <RefreshCw className="w-3 h-3" /> The Shift
                  </h4>
                  <p className="text-sm font-bold text-gray-900 leading-tight">{comp.verdict}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
