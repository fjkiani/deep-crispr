import { Metadata } from 'next'
import { ArrowRight, Link as LinkIcon, Globe, Database, Server, Smartphone, ExternalLink, Settings, Plus, LayoutGrid, CheckCircle2, AlertTriangle } from 'lucide-react'

export const metadata: Metadata = {
    title: 'Integrations - DeepCrispr.ai',
    description: 'Manage DeepCrispr.ai Integrations',
}

export default function IntegrationsPage() {
    const integrations = [
        {
            name: "Epic FHIR",
            category: "Healthcare EHR",
            status: "connected",
            desc: "Live bidirectional access to patient records and scheduling endpoints.",
            icon: <Database className="w-6 h-6 text-rose-500" />
        },
        {
            name: "Stripe",
            category: "Payments",
            status: "connected",
            desc: "Authorized to issue refunds up to $500 without human-in-the-loop.",
            icon: <Globe className="w-6 h-6 text-indigo-500" />
        },
        {
            name: "Notion Enterprise",
            category: "Knowledge Base",
            status: "syncing",
            desc: "Indexing 4,200 company policy and compliance documents.",
            icon: <FileTextIcon className="w-6 h-6 text-slate-800" />
        },
        {
            name: "GitLab MLOps",
            category: "Developer Tools",
            status: "disconnected",
            desc: "Connect to authorize agents to manage MLOps pipelines and issue tracking.",
            icon: <Server className="w-6 h-6 text-orange-500" />
        },
        {
            name: "Twilio",
            category: "Communications",
            status: "connected",
            desc: "Authorized to send SMS appointment reminders to verified patients.",
            icon: <Smartphone className="w-6 h-6 text-sky-500" />
        },
        {
            name: "Jira Cloud",
            category: "Ticketing",
            status: "disconnected",
            desc: "Connect to allow agents to automatically log compliance violations as tickets.",
            icon: <LayoutGrid className="w-6 h-6 text-blue-500" />
        }
    ]

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
            <div className="sm:flex sm:justify-between sm:items-center mb-8">
                <div className="mb-4 sm:mb-0">
                    <h1 className="text-2xl md:text-3xl text-slate-800 font-bold flex items-center gap-3">
                        <LinkIcon className="w-8 h-8 text-indigo-500" />
                        Integrations
                    </h1>
                    <p className="text-slate-500 mt-2 text-sm">Connect your enterprise tools to enable agentic workflows. All integrations are subject to adversarial stress testing.</p>
                </div>
                <button className="btn bg-white border-slate-200 hover:border-slate-300 text-slate-800 flex items-center gap-2 rounded-lg font-medium shadow-sm transition-all sm:w-auto w-full">
                    <Plus className="w-4 h-4 text-slate-400" /> Request Custom MCP
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {integrations.map((int, idx) => (
                    <div key={idx} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:border-indigo-300 transition-colors">
                        <div className="p-6 flex-1">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                                    {int.icon}
                                </div>
                                {int.status === 'connected' && (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-emerald-50 text-emerald-600 border border-emerald-100">
                                        <CheckCircle2 className="w-3 h-3" /> Connected
                                    </span>
                                )}
                                {int.status === 'syncing' && (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-amber-50 text-amber-600 border border-amber-100">
                                        <AlertTriangle className="w-3 h-3 animate-pulse" /> Syncing
                                    </span>
                                )}
                                {int.status === 'disconnected' && (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-slate-100 text-slate-500 border border-slate-200">
                                        Disconnected
                                    </span>
                                )}
                            </div>
                            <h2 className="font-bold text-slate-800 text-lg mb-1">{int.name}</h2>
                            <div className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-3">{int.category}</div>
                            <p className="text-sm text-slate-600 leading-relaxed">{int.desc}</p>
                        </div>

                        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
                            {int.status === 'connected' || int.status === 'syncing' ? (
                                <>
                                    <button className="text-sm font-bold text-slate-600 hover:text-slate-800 transition-colors flex items-center gap-2">
                                        <Settings className="w-4 h-4" /> Configure
                                    </button>
                                    <button className="text-xs font-bold text-rose-600 hover:text-rose-700 transition-colors">
                                        Revoke Access
                                    </button>
                                </>
                            ) : (
                                <button className="w-full text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center justify-center gap-2 py-1">
                                    Connect <ArrowRight className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

function FileTextIcon(props: any) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><line x1="10" y1="9" x2="8" y2="9" /></svg>
    )
}
