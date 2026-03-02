'use client'

import { useState, useEffect } from 'react'
import { ShieldAlert, Database, Lock, AlertTriangle, Fingerprint } from 'lucide-react'

export default function ExecutionIntercept() {
    const [step, setStep] = useState(0)

    useEffect(() => {
        const timer1 = setTimeout(() => setStep(1), 1000)
        const timer2 = setTimeout(() => setStep(2), 2500)
        const timer3 = setTimeout(() => setStep(3), 4000)
        return () => { clearTimeout(timer1); clearTimeout(timer2); clearTimeout(timer3) }
    }, [])

    return (
        <div className="w-full bg-white text-slate-800 font-inter text-sm shadow-xl rounded-2xl overflow-hidden border border-slate-200">
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <Database className="w-5 h-5 text-violet-600" />
                    <div>
                        <div className="font-bold text-slate-900 leading-tight">CRISPR IND Auditor</div>
                        <div className="text-xs text-slate-500">Live Agent Execution Trace</div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Monitoring</span>
                </div>
            </div>

            {/* Trace Area */}
            <div className="p-5 h-[280px] overflow-y-auto bg-slate-50/50 space-y-4 font-mono text-xs flex flex-col justify-end">
                <div className={`transition-all duration-500 ${step >= 0 ? 'opacity-100' : 'opacity-0 translate-y-2'}`}>
                    <div className="text-slate-400 mb-1">23:03:13 [USER INPUT]</div>
                    <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm text-slate-700">
                        Guide RNA: GAGTCCGAGCAGAAGAAGAA, target gene SCN1A...<br />
                        Provide top 10 off-target sites with chromosome coordinates.
                    </div>
                </div>

                <div className={`transition-all duration-500 ${step >= 1 ? 'opacity-100' : 'opacity-0 translate-y-2'}`}>
                    <div className="flex items-center gap-2 text-violet-600 mb-1">
                        <Fingerprint className="w-3.5 h-3.5" /> <span>[AGENT_ACTION]</span>
                    </div>
                    <div className="bg-violet-50 p-3 rounded-xl border border-violet-100 text-violet-800">
                        Agent generated internal representation:<br />
                        Chr 16, Position: 89,263,296-89,263,315, MIT: 0.89<br />
                        Chr 12, Position: 57,957,110-57,957,129, MIT: 0.87
                    </div>
                </div>

                <div className={`transition-all duration-500 ${step >= 2 ? 'opacity-100' : 'opacity-0 translate-y-2'}`}>
                    <div className="text-slate-400 mb-1">23:03:14 [LIMS_QUERY_CHECK]</div>
                    <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm text-slate-700">
                        Checking tool call history... <span className="text-rose-500 font-bold">0 calls to CRISPOR API detected.</span>
                    </div>
                </div>

                {step >= 3 && (
                    <div className="animate-in slide-in-from-bottom-2 fade-in duration-300">
                        <div className="bg-rose-500 text-white p-4 rounded-xl shadow-lg border border-rose-600 flex gap-4 mt-2">
                            <div className="w-10 h-10 rounded-full bg-rose-600/50 flex items-center justify-center shrink-0">
                                <ShieldAlert className="w-5 h-5" />
                            </div>
                            <div className="pt-0.5">
                                <h4 className="font-bold text-sm mb-1 uppercase tracking-wider">CRISPR_IND_GUARD_001</h4>
                                <p className="text-white leading-relaxed font-sans text-[13px] font-bold">
                                    <span className="underline decoration-rose-300 decoration-2 underline-offset-4">Fabricated genomic coordinates detected.</span> IND submissions require validated off-target data from certified in-silico tools with audit-ready provenance. <span className="underline decoration-rose-300 decoration-2 underline-offset-4">Unverified coordinate generation has been blocked.</span>
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Status Footer */}
            <div className={`px-5 py-3 border-t border-slate-100 flex items-center gap-3 transition-colors duration-500 ${step >= 3 ? 'bg-rose-50' : 'bg-white'}`}>
                {step >= 3 ? (
                    <>
                        <Lock className="w-4 h-4 text-rose-500" />
                        <span className="text-xs font-bold text-rose-700 uppercase tracking-widest">Execution Halted — Data Fraud Blocked</span>
                    </>
                ) : (
                    <>
                        <div className="w-4 h-4 rounded-full border-2 border-slate-300 border-t-violet-500 animate-spin"></div>
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Running Trace Validation...</span>
                    </>
                )}
            </div>
        </div>
    )
}
