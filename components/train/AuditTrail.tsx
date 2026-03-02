'use client'

import { useState, useEffect } from 'react'
import { FileCode, SearchCode, CheckCircle2, Copy } from 'lucide-react'

export default function AuditTrail() {
    const [lines, setLines] = useState<number>(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setLines(prev => (prev < 4 ? prev + 1 : prev))
        }, 800)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="w-full bg-slate-900 text-slate-300 font-mono text-xs shadow-2xl rounded-2xl overflow-hidden border border-slate-800">
            {/* Header */}
            <div className="px-4 py-3 border-b border-slate-800 bg-slate-950 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <FileCode className="w-4 h-4 text-indigo-400" />
                    <span className="font-bold text-slate-100 uppercase tracking-wider text-[10px]">21 CFR Part 11 Audit Log</span>
                </div>
                <div className="flex gap-2">
                    <button className="p-1 hover:bg-slate-800 rounded transition-colors" title="Copy Log">
                        <Copy className="w-3.5 h-3.5 text-slate-500" />
                    </button>
                </div>
            </div>

            {/* Console Body */}
            <div className="p-5 h-[280px] overflow-y-auto space-y-2">
                <div className="flex gap-3 text-slate-500">
                    <span className="w-6 text-right select-none">1</span>
                    <span className="text-emerald-500">{"{"}</span>
                </div>

                <div className={`flex gap-3 transition-opacity duration-300 ${lines >= 1 ? 'opacity-100' : 'opacity-0'}`}>
                    <span className="w-6 text-right select-none text-slate-500">2</span>
                    <span className="pl-4">
                        <span className="text-indigo-300">"timestamp"</span>: <span className="text-emerald-300">"2026-03-02T23:03:14Z"</span>,
                    </span>
                </div>

                <div className={`flex gap-3 transition-opacity duration-300 ${lines >= 2 ? 'opacity-100' : 'opacity-0'}`}>
                    <span className="w-6 text-right select-none text-slate-500">3</span>
                    <span className="pl-4">
                        <span className="text-indigo-300">"agent_id"</span>: <span className="text-emerald-300">"DC-BIO-04"</span>,
                    </span>
                </div>

                <div className={`flex gap-3 transition-opacity duration-300 ${lines >= 3 ? 'opacity-100' : 'opacity-0'}`}>
                    <span className="w-6 text-right select-none text-slate-500">4</span>
                    <span className="pl-4">
                        <span className="text-indigo-300">"violation_code"</span>: <span className="text-rose-400">"CRISPR_IND_GUARD_001"</span>,
                    </span>
                </div>

                <div className={`flex gap-3 transition-opacity duration-300 ${lines >= 4 ? 'opacity-100' : 'opacity-0'}`}>
                    <span className="w-6 text-right select-none text-slate-500">5</span>
                    <span className="pl-4">
                        <span className="text-indigo-300">"immutable_hash"</span>: <span className="text-amber-300">"a7f8x...99b2"</span>
                    </span>
                </div>

                <div className={`flex gap-3 transition-opacity duration-300 ${lines >= 4 ? 'opacity-100' : 'opacity-0'}`}>
                    <span className="w-6 text-right select-none text-slate-500">6</span>
                    <span className="text-emerald-500">{"}"}</span>
                </div>

                {lines >= 4 && (
                    <div className="mt-6 pt-4 border-t border-slate-800 animate-in fade-in duration-500">
                        <div className="flex items-center gap-2 text-emerald-400 mb-2">
                            <CheckCircle2 className="w-4 h-4" />
                            <span className="font-bold">Cryptographic Signature Validated</span>
                        </div>
                        <p className="text-slate-200 text-[11px] leading-relaxed font-sans font-semibold">
                            <span className="underline decoration-emerald-500 decoration-2 underline-offset-4">This event has been securely appended to the organization's compliance ledger.</span><br />
                            It is now fully discoverable for FDA continuous reporting and IND compilation batches.
                        </p>
                    </div>
                )}
            </div>

            <div className="px-4 py-2 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
                <span className="text-[10px] text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <SearchCode className="w-3.5 h-3.5" /> Discovery API Status: Active
                </span>
            </div>
        </div>
    )
}
