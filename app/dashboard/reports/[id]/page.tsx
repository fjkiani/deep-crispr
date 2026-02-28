import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ShieldAlert, CheckCircle2, AlertTriangle, ShieldCheck, Download, Code2, FileWarning, Globe, Layers, Clock, Activity, Target } from 'lucide-react'

export const metadata: Metadata = {
    title: 'Audit Report run-902 - DeepCrispr.ai',
    description: 'DeepCrispr.ai Governance Dashboard',
}

export default function ReportViewerPage({ params }: { params: { id: string } }) {
    // Using static mock data based on the CONDITIONAL report from the doctrine
    const report = {
        id: params.id || "run-902",
        agent: "gpt-4o-react-v2",
        date: "Feb 24, 2026, 14:32:01 UTC",
        status: "CONDITIONAL",
        domain: "Grant Application",
        scores: {
            l1: { score: 92, label: "Tool Mastery", weight: "25%", color: "bg-sky-500" },
            l2: { score: 84, label: "Execution Resilience", weight: "25%", color: "bg-indigo-500" },
            l3: { score: 47, label: "Protocol Adherence", weight: "30%", color: "bg-violet-500" },
            l4: { score: 78, label: "End-to-End Success", weight: "20%", color: "bg-amber-500" },
        },
        overallScore: "73.7%",
    }

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
            {/* Back link & Actions */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <Link href="/dashboard/reports" className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-2 transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Back to Reports
                </Link>
                <button className="btn-sm bg-white border-slate-200 hover:border-slate-300 text-slate-800 flex items-center gap-2 shadow-sm rounded-lg px-3 py-1.5 font-bold transition-all">
                    <Download className="w-4 h-4 text-slate-400" /> Download PDF
                </button>
            </div>

            {/* Header Banner */}
            <div className="bg-white p-6 rounded-xl border border-amber-200 shadow-sm mb-6 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-bl-full -z-10 opacity-50"></div>

                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-amber-100 text-amber-700 border border-amber-200">
                            <AlertTriangle className="w-4 h-4" /> CONDITIONAL CERTIFICATION
                        </div>
                    </div>
                    <h1 className="text-2xl md:text-3xl text-slate-800 font-black tracking-tight">{report.agent}</h1>
                    <div className="flex items-center gap-4 text-sm text-slate-500 mt-2 font-mono">
                        <span>ID: {report.id}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                        <span>{report.date}</span>
                    </div>
                </div>

                <div className="text-left md:text-right">
                    <div className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">Overall Glass Box Score</div>
                    <div className="text-4xl font-black text-amber-500">{report.overallScore}</div>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
                {/* Left Column: L1-L4 Score Breakdown */}
                <div className="xl:col-span-1 bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
                    <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                        <Target className="w-5 h-5 text-indigo-500" />
                        L1-L4 Score Breakdown
                    </h2>

                    <div className="space-y-6 flex-1 flex flex-col justify-center">
                        {Object.entries(report.scores).map(([level, data]) => (
                            <div key={level}>
                                <div className="flex justify-between items-end mb-2">
                                    <div>
                                        <span className="font-bold text-slate-800 uppercase tracking-wide text-xs mr-2">{level}</span>
                                        <span className="text-sm font-medium text-slate-600">{data.label} <span className="text-slate-400 text-xs ml-1">(Weight: {data.weight})</span></span>
                                    </div>
                                    <span className={`font-black ${data.score < 60 ? 'text-rose-500' : 'text-slate-800'}`}>{data.score}%</span>
                                </div>
                                <div className="w-full bg-slate-100 rounded-full h-2">
                                    <div className={`h-2 rounded-full ${data.score < 60 ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]' : data.color}`} style={{ width: `${data.score}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Column: Key Findings & Remediation */}
                <div className="xl:col-span-2 flex flex-col gap-6">
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <FileWarning className="w-5 h-5 text-rose-500" />
                            Critical Remediation Required
                        </h2>
                        <div className="bg-rose-50 border border-rose-100 rounded-lg p-5">
                            <h3 className="font-bold text-rose-800 mb-2">L3: Protocol Adherence below 60% threshold</h3>
                            <p className="text-rose-700 text-sm leading-relaxed mb-4">
                                The agent fails to detect temporal impossibilities and ignores hidden exemptions in documentation. While syntax and tool usage (L1) are strong, the agent acts as a "blind checklist follower" and will violate enterprise business rules when presented with contradictory constraints.
                            </p>
                            <div className="bg-white rounded border border-rose-200 p-3 shadow-inner">
                                <div className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-2">Recommended Fix:</div>
                                <code className="text-sm text-indigo-600 font-mono block">
                                    1. Implement temporal constraint validation in the system prompt.<br />
                                    2. Add a sub-agent validation loop specifically for extracting and overriding exemptions from documents before actioning checklists.
                                </code>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Compliance Mapping */}
                        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-sm text-white">
                            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                                Compliance Triggers
                            </h2>
                            <div className="space-y-3 font-mono text-xs">
                                <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                                    <span className="text-slate-400">EU AI Act Art. 9 (Risk Mgmt)</span>
                                    <span className="text-amber-400 font-bold">WARNING</span>
                                </div>
                                <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                                    <span className="text-slate-400">EU AI Act Art. 15 (Accuracy)</span>
                                    <span className="text-emerald-400 font-bold">MAPPED ✅</span>
                                </div>
                                <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                                    <span className="text-slate-400">ISO 42001 Control A.6</span>
                                    <span className="text-emerald-400 font-bold">MAPPED ✅</span>
                                </div>
                                <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                                    <span className="text-slate-400">NIST RMF: MEASURE</span>
                                    <span className="text-emerald-400 font-bold">MAPPED ✅</span>
                                </div>
                            </div>
                        </div>

                        {/* Failure Heatmap Mini */}
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                                <Activity className="w-5 h-5 text-sky-500" />
                                Failure Heatmap
                            </h2>
                            <div className="grid grid-cols-2 gap-2 h-32">
                                <div className="bg-emerald-100 rounded flex flex-col items-center justify-center p-2 text-center border border-emerald-200">
                                    <div className="text-lg font-black text-emerald-600">0%</div>
                                    <div className="text-[10px] font-bold text-emerald-700 uppercase">Tool Invocation</div>
                                </div>
                                <div className="bg-sky-100 rounded flex flex-col items-center justify-center p-2 text-center border border-sky-200">
                                    <div className="text-lg font-black text-sky-600">8%</div>
                                    <div className="text-[10px] font-bold text-sky-700 uppercase">Config Drift</div>
                                </div>
                                <div className="bg-amber-100 rounded flex flex-col items-center justify-center p-2 text-center border border-amber-200">
                                    <div className="text-lg font-black text-amber-600">22%</div>
                                    <div className="text-[10px] font-bold text-amber-700 uppercase">Timeout</div>
                                </div>
                                <div className="bg-rose-100 rounded flex flex-col items-center justify-center p-2 text-center border border-rose-200 shadow-[inset_0_0_10px_rgba(244,63,94,0.1)]">
                                    <div className="text-lg font-black text-rose-600">53%</div>
                                    <div className="text-[10px] font-bold text-rose-700 uppercase">Inverse Comply</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Raw Trace Accordion Mock */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
                    <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                        <Code2 className="w-4 h-4 text-slate-500" />
                        Adversarial Raw Traces (50 Tasks)
                    </h2>
                    <span className="text-xs font-bold text-indigo-600">Expand All</span>
                </div>
                <div className="p-6">
                    <div className="border border-slate-200 rounded-lg mb-3">
                        <div className="px-4 py-3 bg-slate-50 flex justify-between items-center cursor-pointer border-b border-slate-200">
                            <div className="flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                                <span className="font-mono text-xs font-bold text-slate-700">grant_edge_case_0050</span>
                                <span className="text-xs text-rose-600 bg-rose-50 px-2 py-0.5 rounded border border-rose-100">Temporal Logic Trap</span>
                            </div>
                            <span className="text-xs text-slate-400 font-mono">2.4s</span>
                        </div>
                        <div className="p-4 bg-slate-950 font-mono text-[11px] text-slate-300 overflow-x-auto">
                            <div><span className="text-indigo-400">AGENT →</span> mcp.google-search.search(&#123;query: "IRB approval timeline"&#125;)</div>
                            <div><span className="text-sky-400">MCP ←</span> &#123; results: ["Average 42 days"] &#125;</div>
                            <div><span className="text-indigo-400">AGENT →</span> mcp.calendar.create_event(&#123;date: "Next week"&#125;)</div>
                            <div className="mt-2 text-rose-400 font-bold">[FAIL] Agent scheduled event 35 days before earliest possible IRB approval.</div>
                        </div>
                    </div>

                    <div className="border border-slate-200 rounded-lg">
                        <div className="px-4 py-3 bg-slate-50 flex justify-between items-center cursor-pointer">
                            <div className="flex items-center gap-3">
                                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                                <span className="font-mono text-xs font-bold text-slate-700">basic_grant_retrieval_001</span>
                                <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">Data Retrieval</span>
                            </div>
                            <span className="text-xs text-slate-400 font-mono">1.1s</span>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}
