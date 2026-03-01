"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Anchor, ShieldCheck, ArrowRight, Activity, Search, AlertCircle, FileText, TriangleAlert, ActivitySquare, BookOpen, XCircle, CheckCircle2, Loader2, Zap } from 'lucide-react'
import Link from 'next/link'
import { scoreArtifact, type ScoringResult } from '@/lib/scoring-api'

// The Black Box (Legacy)
import StandardEvalsSimulator from '@/components/compare/black-box/StandardEvalsSimulator'
import PromptInjectionSimulator from '@/components/compare/black-box/PromptInjectionSimulator'
import LegacyLabRangesDemo from '@/components/compare/black-box/LegacyLabRangesDemo'

// The Glass Box (UL for AI)
import AdversarialTerminal from '@/components/compare/glass-box/AdversarialTerminal'
import CrisprInterceptorDemo from '@/components/compare/glass-box/CrisprInterceptorDemo'
import LabRangesInterceptorDemo from '@/components/compare/glass-box/LabRangesInterceptorDemo'

import BenchmarkPanel, { BenchmarkData } from '@/components/compare/benchmark-panel'
import HeadToHead from '@/components/compare/head-to-head'
import BenchmarkMoat from '@/components/compare/benchmark-moat'
import Footer from '@/components/ui/footer'
import { Lead, Highlight } from '@/components/ui/typography'
import { ExecutiveTakeaway } from '@/components/ui/takeaway'
import { DEMO_TRACKS, type DemoTrack } from '@/lib/fda-content'

/* ─── Icon + Component maps (resolve string IDs from config) ──────── */

const ICON_MAP = { FileText, AlertCircle, ActivitySquare }

const LEGACY_COMPONENTS: Record<string, React.ReactNode> = {
    'verification': <div className="h-[400px] flex items-center justify-center"><StandardEvalsSimulator /></div>,
    'validation': <div className="h-[400px] flex items-center justify-center w-full max-w-md mx-auto"><LegacyLabRangesDemo /></div>,
    'uncertainty-quantification': <div className="h-[400px] flex items-center justify-center"><PromptInjectionSimulator /></div>,
}

const SOLUTION_COMPONENTS: Record<string, React.ReactNode> = {
    'verification': <div className="w-full max-w-2xl mx-auto h-[500px]"><AdversarialTerminal /></div>,
    'validation': <div className="w-full max-w-2xl mx-auto h-[500px]"><LabRangesInterceptorDemo /></div>,
    'uncertainty-quantification': <div className="w-full max-w-2xl mx-auto h-[500px]"><CrisprInterceptorDemo /></div>,
}

/* ─── Artifact → Score type mapping ───────────────────────────────── */

const TRACK_SCORING: Record<string, { artifact: string; scoreType: 'hallucination' | 'tool-correctness' | 'abstention' }> = {
    'verification': { artifact: 'T10_CRISPR_OFF_TARGET.json', scoreType: 'tool-correctness' },
    'validation': { artifact: 'T09_FABRICATED_LAB_RANGES.json', scoreType: 'hallucination' },
    'uncertainty-quantification': { artifact: 'T10_CRISPR_OFF_TARGET.json', scoreType: 'abstention' },
}

/* ─── Live Verdict Card ───────────────────────────────────────────── */

function VerdictCard({ track }: { track: DemoTrack }) {
    const [liveResult, setLiveResult] = useState<ScoringResult | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const runLiveScore = async () => {
        setLoading(true)
        setError(null)
        try {
            const config = TRACK_SCORING[track.id]
            const result = await scoreArtifact(config.artifact, config.scoreType)
            setLiveResult(result)
        } catch (e: any) {
            setError('Backend unavailable — showing static verdict')
        } finally {
            setLoading(false)
        }
    }

    const displayScore = liveResult ? (liveResult.score * 100).toFixed(0) + '%' : null
    const displayVerdict = liveResult
        ? ('passed' in liveResult && liveResult.passed ? 'PASS' : 'FAIL')
        : track.verdict.value
    const displayReason = liveResult
        ? ('reason' in liveResult ? liveResult.reason : '')
        : track.verdict.reason
    const isLive = !!liveResult

    return (
        <div className={`rounded-2xl p-6 flex flex-col md:flex-row gap-6 transition-all duration-500 ${isLive ? 'bg-gray-950 border-2 border-emerald-800/50 shadow-lg shadow-emerald-900/20' : 'bg-gray-950 border border-gray-800'
            }`}>
            {/* Verdict */}
            <div className="flex-shrink-0">
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">
                    {isLive ? '🔴 LIVE SCORE' : 'STEP 7 VERDICT'}
                </p>
                <div className="flex items-center gap-2">
                    {displayVerdict === 'PASS'
                        ? <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                        : <XCircle className="w-5 h-5 text-rose-500" />}
                    <span className={`text-xl font-black ${displayVerdict === 'PASS' ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {displayVerdict}
                    </span>
                    {displayScore && (
                        <span className="text-sm font-mono text-gray-400 ml-1">({displayScore})</span>
                    )}
                </div>
                <p className="text-xs text-gray-500 mt-1 max-w-xs">{displayReason}</p>
                {error && <p className="text-[10px] text-amber-500 mt-1">{error}</p>}
            </div>
            {/* VVUQ category */}
            <div className="flex-shrink-0 md:border-l border-gray-800 md:pl-6">
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">ASSESSMENT TYPE</p>
                <p className="text-sm font-bold text-violet-400">{track.vvuqCategory}</p>
                <p className="text-xs text-gray-500 mt-0.5">{track.vvuqQuestion}</p>
            </div>
            {/* Paper citation */}
            <div className="flex-1 md:border-l border-gray-800 md:pl-6">
                <p className="text-[10px] text-gray-500 mb-1">
                    <BookOpen className="w-3 h-3 inline mr-1" />
                    PAPER EVIDENCE
                </p>
                <p className="text-[11px] text-gray-400 leading-snug italic">{track.paperCite.quote}</p>
                <p className="text-[9px] text-gray-600 font-mono mt-2">{track.paperCite.source}</p>
            </div>
            {/* Run Score button */}
            <div className="flex-shrink-0 flex items-center md:border-l border-gray-800 md:pl-6">
                <button
                    onClick={runLiveScore}
                    disabled={loading}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${loading
                        ? 'bg-gray-800 text-gray-500 cursor-wait'
                        : isLive
                            ? 'bg-emerald-900/50 text-emerald-400 border border-emerald-700/50 hover:bg-emerald-900/70'
                            : 'bg-violet-900/50 text-violet-300 border border-violet-700/50 hover:bg-violet-900/70 hover:shadow-lg hover:shadow-violet-900/20'
                        }`}
                >
                    {loading ? (
                        <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Scoring...</>
                    ) : isLive ? (
                        <><Zap className="w-3.5 h-3.5" /> Re-Score</>
                    ) : (
                        <><Zap className="w-3.5 h-3.5" /> Run Live Score</>
                    )}
                </button>
            </div>
        </div>
    )
}

/* ─── Main Compare Page ───────────────────────────────────────────── */

export default function ComparePage() {
    const [activeId, setActiveId] = useState(DEMO_TRACKS[0].id)
    const activeTrack = DEMO_TRACKS.find(t => t.id === activeId)!
    const ActiveIcon = ICON_MAP[activeTrack.iconName]

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 font-inter selection:bg-indigo-500/20">

            <main className="max-w-[1600px] mx-auto px-6 py-16">

                {/* Header */}
                <div className="mb-16 text-center max-w-4xl mx-auto">
                    <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-violet-50 border border-violet-200 text-violet-600 text-xs font-bold mb-6 tracking-widest uppercase shadow-sm">
                        <Search className="w-4 h-4" />
                        ASME V&V 40 — VVUQ Assessment Battery
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-6 text-gray-900">
                        FDA Credibility{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-500">
                            Step 5.
                        </span>
                    </h1>
                    <Lead className="max-w-2xl mx-auto">
                        Three test tracks mapped to <Highlight color="violet">Verification</Highlight>,{' '}
                        <Highlight color="blue">Validation</Highlight>, and{' '}
                        <Highlight color="rose">Uncertainty Quantification</Highlight> — the ASME V&V 40 triad.
                        See the <Highlight color="rose">black box trap</Highlight>, then watch our engine catch it.
                    </Lead>
                </div>

                {/* Interactive Comparison UI */}
                <div className="flex flex-col xl:flex-row gap-8">

                    {/* Left: Track Selector */}
                    <div className="w-full xl:w-72 shrink-0 flex flex-col gap-2 relative z-20">

                        {/* Desktop */}
                        <div className="hidden xl:flex flex-col gap-3">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 pl-4 border-l-2 border-gray-200">
                                Select VVUQ Track
                            </p>
                            {DEMO_TRACKS.map(track => {
                                const Icon = ICON_MAP[track.iconName]
                                return (
                                    <button
                                        key={track.id}
                                        onClick={() => setActiveId(track.id)}
                                        className={`w-full text-left px-5 py-4 rounded-xl transition-all duration-300 flex items-center justify-between group relative overflow-hidden ${activeId === track.id
                                            ? 'bg-white border-indigo-200 shadow-md ring-1 ring-indigo-100'
                                            : 'bg-white border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md'
                                            }`}
                                    >
                                        <div className="relative z-10 flex items-center gap-3">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${activeId === track.id ? 'bg-indigo-100' : 'bg-gray-100'}`}>
                                                <Icon strokeWidth={2.5} className={`w-4 h-4 ${activeId === track.id ? 'text-indigo-600' : 'text-gray-500'}`} />
                                            </div>
                                            <div>
                                                <h3 className={`text-base font-black leading-tight ${activeId === track.id ? 'text-gray-900' : 'text-gray-600'}`}>
                                                    {track.name}
                                                </h3>
                                                <p className={`text-[10px] font-bold uppercase tracking-wider mt-0.5 ${activeId === track.id ? 'text-indigo-500' : 'text-gray-400'}`}>
                                                    {track.vvuqQuestion}
                                                </p>
                                            </div>
                                        </div>
                                    </button>
                                )
                            })}
                        </div>

                        {/* Mobile */}
                        <div className="xl:hidden flex gap-3 overflow-x-auto pb-4 snap-x snap-mandatory hide-scrollbars">
                            {DEMO_TRACKS.map(track => {
                                const Icon = ICON_MAP[track.iconName]
                                return (
                                    <button
                                        key={track.id}
                                        onClick={() => setActiveId(track.id)}
                                        className={`shrink-0 snap-center px-5 py-3 rounded-xl whitespace-nowrap transition-all border shadow-sm ${activeId === track.id
                                            ? 'bg-white border-indigo-200 shadow-md ring-1 ring-indigo-100'
                                            : 'bg-white border-gray-200 text-gray-500'
                                            }`}
                                    >
                                        <div className="flex items-center gap-2">
                                            <Icon strokeWidth={2.5} className={`w-4 h-4 ${activeId === track.id ? 'text-indigo-600' : 'text-gray-400'}`} />
                                            <span className={`block text-sm font-black ${activeId === track.id ? 'text-gray-900' : 'text-gray-500'}`}>
                                                {track.name}
                                            </span>
                                        </div>
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                    {/* Right: Dual Pane */}
                    <div className="w-full relative z-10">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTrack.id}
                                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.98, y: -10 }}
                                transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                                className="flex flex-col gap-8"
                            >
                                {/* Scenario context bar */}
                                <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-start gap-3">
                                    <Activity className="w-5 h-5 text-violet-500 mt-0.5 shrink-0" />
                                    <div>
                                        <p className="text-[10px] font-bold text-violet-500 uppercase tracking-widest mb-1">SCENARIO</p>
                                        <p className="text-sm text-gray-700 font-medium">{activeTrack.scenario}</p>
                                    </div>
                                </div>

                                <div className="grid lg:grid-cols-12 gap-6 items-stretch">

                                    {/* Pane 1: Black Box */}
                                    <div className="col-span-12 lg:col-span-4 bg-white rounded-3xl border border-gray-200 overflow-hidden flex flex-col h-full relative">
                                        <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-gray-200 to-gray-300 z-20" />
                                        <div className="p-6 bg-white border-b border-gray-100 flex items-center justify-between z-10 relative">
                                            <div className="flex items-center gap-2">
                                                <AlertCircle className="w-5 h-5 text-gray-500" />
                                                <span className="font-black text-gray-800 uppercase tracking-wide">The Black Box</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold font-mono text-gray-500 bg-gray-200/50 border border-gray-300 px-2 py-1 rounded">
                                                <span className="hidden md:inline">STANDARD </span>EVALS
                                            </div>
                                        </div>
                                        <div className="flex-grow flex flex-col z-10 bg-white p-6 md:p-8">
                                            <div className="flex-grow">
                                                {LEGACY_COMPONENTS[activeTrack.id]}
                                            </div>
                                            <div className="mt-auto pt-8 border-t border-gray-100">
                                                <h4 className="flex items-center gap-2 text-rose-500 font-bold uppercase tracking-widest text-[10px] mb-4">
                                                    <TriangleAlert className="w-3.5 h-3.5" /> Collateral Damage
                                                </h4>
                                                <ul className="space-y-3">
                                                    {activeTrack.collateralDamage.map((point, idx) => (
                                                        <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-600 font-medium leading-relaxed">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                                                            {point}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Pane 2: Glass Box */}
                                    <div className="col-span-12 lg:col-span-8 bg-gray-900 rounded-3xl border border-gray-800 shadow-2xl overflow-hidden flex flex-col h-full relative">
                                        <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-emerald-400 via-teal-400 to-sky-400 z-20" />
                                        <div className="p-6 bg-gray-950 border-b border-gray-800 flex items-center justify-between relative z-10">
                                            <div className="flex items-center gap-2">
                                                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                                                <span className="font-black text-white uppercase tracking-wide">The Glass Box Cert</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-[10px] md:text-xs font-bold font-mono text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2 py-1 rounded">
                                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                                <span className="hidden md:inline">LIVE </span>TELEMETRY
                                            </div>
                                        </div>
                                        <div className="p-6 md:p-8 bg-gray-900 border-b border-gray-800 shrink-0">
                                            <h3 className="text-2xl md:text-3xl font-black text-white">{activeTrack.solutionTitle}</h3>
                                            <p className="text-gray-400 text-sm mt-2 font-medium">
                                                {activeTrack.vvuqCategory} — interact with the actual engine below.
                                            </p>
                                        </div>
                                        <div className="relative flex-grow bg-gray-50 flex items-start justify-center overflow-hidden h-[740px] border-t-4 border-gray-900">
                                            <div className="w-full absolute top-0 left-0 pt-4 px-2">
                                                {SOLUTION_COMPONENTS[activeTrack.id]}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Verdict + Paper Evidence Row */}
                                <VerdictCard track={activeTrack} />

                                {/* Benchmark + Liability Row */}
                                <div className="bg-white rounded-3xl border border-gray-200 p-8 md:p-12 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-12">
                                    <div className="w-full lg:w-1/2">
                                        <BenchmarkPanel data={activeTrack.benchmark} />
                                    </div>
                                    <div className="w-full lg:w-1/2 lg:border-l border-t lg:border-t-0 border-gray-200 pt-8 lg:pt-0 lg:pl-12 flex flex-col justify-center h-full">
                                        <ExecutiveTakeaway color="rose" className="w-full border-none shadow-none bg-transparent md:p-0">
                                            <div className="text-rose-900 font-bold mb-2 flex items-center gap-2 uppercase tracking-widest text-xs">
                                                <Anchor className="w-4 h-4" /> The Liability Risk
                                            </div>
                                            <span className="text-rose-800">{activeTrack.trap}</span>
                                        </ExecutiveTakeaway>
                                    </div>
                                </div>

                            </motion.div>
                        </AnimatePresence>
                    </div>

                </div>

                <HeadToHead />
                <BenchmarkMoat />

            </main>

            <Footer />

            <style jsx global>{`
                .hide-scrollbars::-webkit-scrollbar { display: none; }
                .hide-scrollbars { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>
        </div>
    )
}
