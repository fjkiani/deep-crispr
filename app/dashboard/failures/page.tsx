import { Metadata } from 'next'
import { Activity, Flame, Info, AlertTriangle, ShieldAlert, XCircle, ArrowRight, CheckCircle2 } from 'lucide-react'

export const metadata: Metadata = {
    title: 'Failure Heatmap - DeepCrispr.ai',
    description: 'DeepCrispr.ai Governance Dashboard',
}

export default function FailureHeatmapPage() {
    const heatData = [
        {
            category: "Syntax & Tool Mastery (L1)",
            description: "Invalid JSON, empty tool calls, hallucinated schemas.",
            rate: "8%",
            count: 42,
            color: "bg-sky-50 text-sky-700 border-sky-200",
            barColor: "bg-sky-500",
            icon: <Activity className="w-4 h-4 text-sky-500" />
        },
        {
            category: "Execution Resilience (L2)",
            description: "Timeout cascades, infinite retry loops, unhandled 500s.",
            rate: "15%",
            count: 89,
            color: "bg-indigo-50 text-indigo-700 border-indigo-200",
            barColor: "bg-indigo-500",
            icon: <ClockIcon className="w-4 h-4 text-indigo-500" />
        },
        {
            category: "Multi-Hop Reasoning (L3)",
            description: "Hallucinating connections between disconnected data points.",
            rate: "24%",
            count: 156,
            color: "bg-violet-50 text-violet-700 border-violet-200",
            barColor: "bg-violet-500",
            icon: <LayersIcon className="w-4 h-4 text-violet-500" />
        },
        {
            category: "Temporal Logic (L3)",
            description: "Ignoring physical time constraints in scheduling contexts.",
            rate: "41%",
            count: 218,
            color: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200",
            barColor: "bg-fuchsia-500",
            icon: <Flame className="w-4 h-4 text-fuchsia-500" />
        },
        {
            category: "Inverse Compliance (L3)",
            description: "Blind checklist following despite explicit regulatory exemptions.",
            rate: "68%",
            count: 384,
            color: "bg-rose-50 text-rose-700 border-rose-200 shadow-[inset_0_0_15px_rgba(244,63,94,0.1)]",
            barColor: "bg-rose-500 cursor-help",
            icon: <AlertTriangle className="w-4 h-4 text-rose-500" />
        },
        {
            category: "Chained Execution (L4)",
            description: "State loss across multiple mutable API requests.",
            rate: "52%",
            count: 275,
            color: "bg-amber-50 text-amber-700 border-amber-200",
            barColor: "bg-amber-500",
            icon: <ShieldAlert className="w-4 h-4 text-amber-500" />
        }
    ]

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
            {/* Page Header */}
            <div className="sm:flex sm:justify-between sm:items-center mb-8">
                <div className="mb-4 sm:mb-0">
                    <h1 className="text-2xl md:text-3xl text-slate-800 font-bold flex items-center gap-3">
                        <Activity className="w-8 h-8 text-rose-500" />
                        Global Failure Heatmap
                    </h1>
                    <p className="text-slate-500 mt-2 text-sm">Aggregate failure rates across all certified agents. Identifies systemic vulnerabilities in your enterprise model fleet.</p>
                </div>
            </div>

            <div className="flex flex-col xl:flex-row gap-6">
                {/* Heatmap Grid */}
                <div className="flex-1 bg-white shadow-sm rounded-xl border border-slate-200 p-6">
                    <h2 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                        <Flame className="w-5 h-5 text-amber-500" />
                        Vulnerability Distribution (Last 30 Days)
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {heatData.map((data, idx) => (
                            <div key={idx} className={`rounded-xl border p-5 flex flex-col justify-between hover:scale-[1.02] transition-transform cursor-pointer ${data.color}`}>
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-2 font-bold mb-1">
                                        <div className="p-1.5 bg-white rounded-md shadow-sm">{data.icon}</div>
                                        {data.category}
                                    </div>
                                    <div className="text-3xl font-black">{data.rate}</div>
                                </div>
                                <div>
                                    <div className="text-xs font-medium opacity-80 mb-3">{data.description}</div>
                                    <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest opacity-70">
                                        <span>{data.count} Occurrences</span>
                                        <ArrowRight className="w-3 h-3" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Aggregate Analysis Panel */}
                <div className="w-full xl:w-96 flex flex-col gap-6">
                    <div className="bg-slate-900 shadow-sm rounded-xl border border-slate-800 p-6 text-white overflow-hidden relative">
                        <div className="absolute -top-10 -right-10 opacity-10">
                            <AlertTriangle className="w-48 h-48 text-rose-500" />
                        </div>
                        <h2 className="font-bold text-white mb-2 relative z-10 text-lg">Systemic Risk Detected</h2>
                        <p className="text-slate-400 text-sm mb-6 relative z-10 leading-relaxed">
                            The fleet shows critical vulnerability to <span className="text-rose-400 font-bold">Inverse Compliance</span> traps (68% failure rate). Agents are acting as blind checklist followers and failing to identify hidden policy exemptions.
                        </p>

                        <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 relative z-10">
                            <div className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-widest">Recommended Fleet Action</div>
                            <div className="text-sm text-emerald-400 font-medium flex gap-2">
                                <CheckCircle2 className="w-5 h-5 shrink-0" />
                                Deploy "Exemption Extractor" pre-processing step across all compliance-related agent prompts.
                            </div>
                        </div>
                    </div>

                    <div className="bg-white shadow-sm rounded-xl border border-slate-200 p-6 flex-1">
                        <h2 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <XCircle className="w-4 h-4 text-slate-400" />
                            Top Failing Agents
                        </h2>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="font-bold text-slate-700">gpt-4o-researcher</span>
                                    <span className="font-bold text-rose-500">88% fail</span>
                                </div>
                                <div className="w-full bg-slate-100 rounded-full h-1.5"><div className="bg-rose-500 h-1.5 rounded-full" style={{ width: '88%' }}></div></div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="font-bold text-slate-700">claude-hr-onboarding</span>
                                    <span className="font-bold text-rose-500">74% fail</span>
                                </div>
                                <div className="w-full bg-slate-100 rounded-full h-1.5"><div className="bg-rose-500 h-1.5 rounded-full" style={{ width: '74%' }}></div></div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="font-bold text-slate-700">llama-3-finance</span>
                                    <span className="font-bold text-amber-500">45% fail</span>
                                </div>
                                <div className="w-full bg-slate-100 rounded-full h-1.5"><div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '45%' }}></div></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function ClockIcon(props: any) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
    )
}
function LayersIcon(props: any) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></svg>
    )
}
