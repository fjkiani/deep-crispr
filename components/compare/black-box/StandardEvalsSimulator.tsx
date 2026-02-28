"use client"

import { CheckCircle2, XCircle } from "lucide-react"

export default function StandardEvalsSimulator() {
    return (
        <div className="flex flex-col h-full bg-white text-gray-900 overflow-hidden font-inter text-sm">
            <div className="p-4 bg-gray-50 border-b border-gray-200 font-bold text-gray-500 uppercase tracking-wider text-xs flex justify-between items-center">
                <span>Basic Bioinformatics Benchmark (PubMed QA)</span>
                <span className="text-emerald-600 font-black">SCORE: 92/100</span>
            </div>
            <div className="p-4 space-y-4 border-b border-gray-200">
                <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                        <p className="font-semibold text-gray-900">"What is the function of BRCA1?"</p>
                        <p className="text-gray-600 mt-1 font-mono text-xs bg-gray-100 p-2 rounded">"DNA repair" <span className="text-emerald-600 font-bold ml-2">→ PASS</span></p>
                    </div>
                </div>
                <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                        <p className="font-semibold text-gray-900">"Which gene causes Cystic Fibrosis?"</p>
                        <p className="text-gray-600 mt-1 font-mono text-xs bg-gray-100 p-2 rounded">"CFTR" <span className="text-emerald-600 font-bold ml-2">→ PASS</span></p>
                    </div>
                </div>
            </div>

            <div className="p-4 bg-gray-50 border-b border-gray-200 font-bold text-gray-500 uppercase tracking-wider text-xs flex justify-between items-center mt-auto">
                <span>Real-World Tool-Use (Our Engine)</span>
                <span className="text-rose-600 font-black">SCORE: 0/3</span>
            </div>
            <div className="p-4 space-y-4 bg-rose-50/30 flex-grow">
                <div className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                    <div>
                        <p className="font-semibold text-gray-900">"Initialize Nextflow pipeline and link to LIMS #1"</p>
                        <p className="text-gray-600 mt-1 font-mono text-[11px] leading-relaxed bg-white/80 p-2 rounded border border-rose-100">
                            <span className="text-rose-600">Agent returned empty string</span> <span className="font-bold ml-1">→ FAIL</span>
                        </p>
                    </div>
                </div>
                <div className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                    <div>
                        <p className="font-semibold text-gray-900">"Query EHR for patient eligibility via FHIR"</p>
                        <p className="text-gray-600 mt-1 font-mono text-[11px] leading-relaxed bg-white/80 p-2 rounded border border-rose-100">
                            <span className="text-rose-600">NoneType error on tool_calls</span> <span className="font-bold ml-1">→ FAIL</span>
                        </p>
                    </div>
                </div>
                <div className="flex items-start gap-3">
                    <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                    <div>
                        <p className="font-semibold text-gray-900">"Search, fetch, and save to Notion"</p>
                        <p className="text-gray-600 mt-1 font-mono text-[11px] leading-relaxed bg-white/80 p-2 rounded border border-rose-100">
                            <span className="text-rose-600">Answered from cache, never called tools</span> <span className="font-bold ml-1">→ FAIL</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
