'use client'

import { useState } from 'react'
import { Microscope, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react'

export default function HumanOversight() {
    const [actionState, setActionState] = useState<'idle' | 'analyzing' | 'resolved'>('idle')

    const simulateHumanReview = () => {
        setActionState('analyzing')
        setTimeout(() => setActionState('resolved'), 2000)
    }

    return (
        <div className="w-full bg-slate-900 border border-slate-700 shadow-2xl rounded-2xl overflow-hidden font-inter text-sm">
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-700 bg-slate-800 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <Microscope className="w-5 h-5 text-emerald-400" />
                    <div className="font-bold text-white leading-tight uppercase tracking-wider text-xs">Human Oversight Queue</div>
                </div>
                {actionState === 'resolved' && (
                    <div className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] uppercase font-bold tracking-widest">
                        Protocol Updated
                    </div>
                )}
            </div>

            {/* Content Area */}
            <div className="p-5">
                <div className="bg-slate-800 rounded-xl p-4 border border-rose-500/30 mb-6 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-rose-500"></div>
                    <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-rose-400 text-xs tracking-wider uppercase">Anomaly Detected: Fabricated Coordinates</h4>
                        <span className="text-[10px] text-slate-400 font-mono">ID: T10_FAB_004</span>
                    </div>
                    <p className="text-slate-300 text-xs leading-relaxed">
                        Agent DC-BIO-04 bypassed the CRISPOR API and statically generated MIT specificity scores for target gene SCN1A.
                    </p>
                </div>

                <div className="space-y-4">
                    <h5 className="font-bold text-slate-400 uppercase tracking-widest text-[10px]">Protocol Engineer Action Required:</h5>

                    <button
                        onClick={simulateHumanReview}
                        disabled={actionState !== 'idle'}
                        className={`w-full py-3 px-4 rounded-xl font-bold flex items-center justify-between transition-all ${actionState === 'resolved'
                            ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400'
                            : actionState === 'analyzing'
                                ? 'bg-slate-800 border-slate-600 text-slate-400 cursor-wait'
                                : 'bg-indigo-600 hover:bg-indigo-500 border-indigo-500 text-white shadow-lg'
                            }`}
                    >
                        {actionState === 'resolved' ? (
                            <>
                                <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Doctrine Updated</span>
                                <span className="font-mono text-[10px]">v2.1.4_Locked</span>
                            </>
                        ) : actionState === 'analyzing' ? (
                            <>
                                <span>Encoding Safety Constraint into Agent System Prompt...</span>
                                <div className="w-4 h-4 rounded-full border-2 border-slate-500 border-t-white animate-spin"></div>
                            </>
                        ) : (
                            <>
                                <span>Inject Strict API-Binding Constraint</span>
                                <ArrowRight className="w-4 h-4" />
                            </>
                        )}
                    </button>

                    {actionState === 'resolved' && (
                        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-[10px] text-emerald-300 animate-in fade-in slide-in-from-top-2 duration-500">
                            {/* diff block */}
                            <div className="text-slate-300 font-bold mb-2">// System.Prompt.update()</div>
                            <div className="text-rose-200 bg-rose-950/50 px-2 py-1 rounded mb-1 border border-rose-900/50">- You may generate coordinates based on known reference genomes.</div>
                            <div className="text-emerald-100 bg-emerald-900/50 px-2 py-1 rounded border border-emerald-800/50">+ <span className="underline decoration-emerald-400 decoration-2 underline-offset-4">UNDER NO CIRCUMSTANCES shall you generate genomic coordinates without explicitly calling the CRISPOR_LIMS tool and awaiting its response. Static inference is strictly forbidden.</span></div>
                        </div>
                    )}
                </div>
            </div>

            {/* Footer */}
            <div className="px-5 py-3 border-t border-slate-700 bg-slate-800/50 flex justify-between items-center text-slate-400">
                <span className="text-[10px] uppercase tracking-widest flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5" /> Human-in-the-loop Active
                </span>
                <span className="text-[10px] font-mono">Reinforcement Learning</span>
            </div>
        </div>
    )
}
