import { Metadata } from 'next'
import { FileCheck, Shield, BookOpen, AlertCircle, CheckCircle2, FileText, Download } from 'lucide-react'

export const metadata: Metadata = {
    title: 'Compliance Map - DeepCrispr.ai',
    description: 'DeepCrispr.ai Governance Dashboard',
}

export default function ComplianceMapPage() {
    const frameworks = [
        {
            id: "eu-ai-act",
            name: "EU AI Act (2026)",
            status: "compliant",
            progress: 92,
            articles: [
                { id: "Art. 9", name: "Risk Management System", status: "pass", notes: "L1-L4 Audit Grid active" },
                { id: "Art. 10", name: "Data & Data Governance", status: "pass", notes: "MCP Scopes mapped" },
                { id: "Art. 15", name: "Accuracy, Robustness & Cybersecurity", status: "pass", notes: "Adversarial Trap Suite active" },
                { id: "Art. 14", name: "Human Oversight", status: "warning", notes: "Manual override gaps in 2 agents" },
            ]
        },
        {
            id: "nist-rmf",
            name: "NIST AI RMF 1.0",
            status: "compliant",
            progress: 100,
            articles: [
                { id: "MAP", name: "Context & Risks Established", status: "pass", notes: "Risk Surface Map active" },
                { id: "MEASURE", name: "Analyze & Monitor", status: "pass", notes: "Continuous certification active" },
                { id: "MANAGE", name: "Risk Mitigation", status: "pass", notes: "Remediation workflows active" },
                { id: "GOVERN", name: "Organizational Culture", status: "pass", notes: "Policy enforcement active" },
            ]
        },
        {
            id: "iso-42001",
            name: "ISO/IEC 42001:2023",
            status: "partial",
            progress: 68,
            articles: [
                { id: "Clause 6", name: "Planning", status: "pass", notes: "Risk assessment integration" },
                { id: "Clause 8", name: "Operation", status: "pass", notes: "Agent operational bounds" },
                { id: "Annex A.6", name: "Data Lifecycle", status: "warning", notes: "Pending data retention audit" },
                { id: "Annex A.7", name: "Transparency", status: "fail", notes: "Agent explainability logs missing" },
            ]
        }
    ]

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
            {/* Page Header */}
            <div className="sm:flex sm:justify-between sm:items-center mb-8">
                <div className="mb-4 sm:mb-0">
                    <h1 className="text-2xl md:text-3xl text-slate-800 font-bold flex items-center gap-3">
                        <FileCheck className="w-8 h-8 text-emerald-500" />
                        Compliance Map
                    </h1>
                    <p className="text-slate-500 mt-2 text-sm">Real-time mapping of your agent fleet's performance against global regulatory frameworks.</p>
                </div>
                <div className="grid grid-flow-col sm:auto-cols-max justify-start sm:justify-end gap-2">
                    <button className="btn bg-white border-slate-200 hover:border-slate-300 text-slate-800 flex items-center gap-2 rounded-lg font-medium shadow-sm transition-all">
                        <Download className="w-4 h-4 text-slate-400" />
                        <span className="hidden xs:block">Export Audit Pack</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {frameworks.map((fw) => (
                    <div key={fw.id} className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
                        {/* Framework Header */}
                        <div className="p-6 border-b border-slate-200 flex flex-col gap-4 relative">
                            <div className={`absolute top-0 right-0 p-4 opacity-5 ${fw.status === 'compliant' ? 'text-emerald-500' : 'text-amber-500'}`}>
                                <Shield className="w-20 h-20" />
                            </div>
                            <div className="flex justify-between items-start relative z-10">
                                <div className="p-2 bg-slate-50 rounded-lg border border-slate-100 mb-2">
                                    <BookOpen className="w-5 h-5 text-slate-600" />
                                </div>
                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-bold uppercase tracking-widest ${fw.status === 'compliant' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                                    }`}>
                                    {fw.status === 'compliant' ? 'Compliant' : 'Gaps Detected'}
                                </span>
                            </div>
                            <div className="relative z-10">
                                <h2 className="text-xl font-bold text-slate-800 mb-1">{fw.name}</h2>
                            </div>
                            <div className="relative z-10 w-full">
                                <div className="flex justify-between items-end mb-1">
                                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Coverage</span>
                                    <span className={`font-black ${fw.progress === 100 ? 'text-emerald-500' : fw.progress > 80 ? 'text-emerald-500' : 'text-amber-500'}`}>{fw.progress}%</span>
                                </div>
                                <div className="w-full bg-slate-100 rounded-full h-1.5">
                                    <div className={`h-1.5 rounded-full ${fw.progress === 100 ? 'bg-emerald-500' : fw.progress > 80 ? 'bg-emerald-500' : 'bg-amber-500'}`} style={{ width: `${fw.progress}%` }}></div>
                                </div>
                            </div>
                        </div>

                        {/* Articles List */}
                        <div className="p-6 flex-1 bg-slate-50">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Key Controls Mapping</h3>
                            <div className="space-y-3">
                                {fw.articles.map((article, idx) => (
                                    <div key={idx} className="bg-white border border-slate-200 rounded-lg p-3 shadow-sm hover:border-indigo-300 transition-colors cursor-default">
                                        <div className="flex items-start justify-between gap-3 mb-1">
                                            <div className="font-bold text-sm text-slate-800">{article.id}</div>
                                            {article.status === 'pass' && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                                            {article.status === 'warning' && <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />}
                                            {article.status === 'fail' && <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 opacity-80" />}
                                        </div>
                                        <div className="text-xs font-medium text-slate-600 mb-2">{article.name}</div>
                                        <div className="text-[10px] font-mono text-slate-500 bg-slate-50 px-2 py-1 rounded inline-block">
                                            ↳ {article.notes}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
