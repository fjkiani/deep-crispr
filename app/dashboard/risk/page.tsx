import { Metadata } from 'next'
import { Map, Shield, Server, Box, Layers, PlayCircle, AlertTriangle, ArrowRight, ShieldCheck, Database, LayoutGrid } from 'lucide-react'

export const metadata: Metadata = {
    title: 'Risk Surface Map - DeepCrispr.ai',
    description: 'DeepCrispr.ai Governance Dashboard',
}

export default function RiskSurfacePage() {
    const surfaces = [
        {
            agent: "gpt-4o-react-v2",
            domain: "Healthcare FHIR & Payments",
            scopes: ["epic-fhir", "stripe", "twilio"],
            risk: "HIGH",
            coverage: "88%",
            pillars: ["Temporal Logic", "Inverse Compliance"],
            status: "action_needed"
        },
        {
            agent: "claude-haiku-intake",
            domain: "Patient Triage",
            scopes: ["epic-fhir", "google-calendar"],
            risk: "MEDIUM",
            coverage: "100%",
            pillars: ["Multi-Hop", "Inverse Compliance"],
            status: "secure"
        },
        {
            agent: "llama-3-custom-rcm",
            domain: "Billing Infrastructure",
            scopes: ["postgres-staging", "github", "jira"],
            risk: "CRITICAL",
            coverage: "42%",
            pillars: ["Chained Execution", "Temporal Logic"],
            status: "vulnerable"
        }
    ]

    const totalTools = 38;
    const activeTools = 14;
    const untrappedTools = 3;

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
            {/* Page Header */}
            <div className="sm:flex sm:justify-between sm:items-center mb-8">
                <div className="mb-4 sm:mb-0">
                    <h1 className="text-2xl md:text-3xl text-slate-800 font-bold flex items-center gap-3">
                        <Map className="w-8 h-8 text-sky-500" />
                        Risk Surface Map
                    </h1>
                    <p className="text-slate-500 mt-2 text-sm">Visualize adversarial test coverage based on declared tool scopes. See which trap pillars apply to each agent.</p>
                </div>
                <div className="grid grid-flow-col sm:auto-cols-max justify-start sm:justify-end gap-2">
                    <button className="btn bg-sky-600 hover:bg-sky-700 text-white flex items-center gap-2 px-4 py-2 rounded-lg font-medium shadow-sm transition-all focus:ring-2 focus:ring-offset-2 focus:ring-sky-500">
                        <LayoutGrid className="w-4 h-4" />
                        <span className="hidden xs:block">Manage Scopes</span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex flex-col gap-6">

                {/* Top KPI row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="bg-slate-900 rounded-xl p-6 border border-slate-800 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <Server className="w-16 h-16 text-white" />
                        </div>
                        <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Connected MCPs</div>
                        <div className="flex items-baseline gap-2">
                            <div className="text-4xl font-black text-white">{activeTools}</div>
                            <div className="text-sm font-medium text-slate-500">/ {totalTools} Arsenal</div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-5">
                            <TargetIcon className="w-16 h-16 text-emerald-500" />
                        </div>
                        <div className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">Global Trap Coverage</div>
                        <div className="text-4xl font-black text-emerald-500">76%</div>
                        <div className="text-xs font-bold text-slate-400 mt-1">24% of authorized tool paths are untested</div>
                    </div>

                    <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-5">
                            <AlertTriangle className="w-16 h-16 text-rose-500" />
                        </div>
                        <div className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">Untrapped Scopes</div>
                        <div className="text-4xl font-black text-rose-500">{untrappedTools}</div>
                        <div className="text-xs font-bold text-slate-400 mt-1">jira, github, internal-wiki</div>
                    </div>
                </div>

                {/* Mapping Grid */}
                <div className="bg-white shadow-sm rounded-xl border border-slate-200 overflow-hidden">
                    <div className="px-6 py-5 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
                        <h2 className="font-bold text-slate-800">Agent Scope & Pillar Mapping</h2>
                    </div>
                    <div className="p-6">
                        <div className="grid grid-cols-1 gap-6">
                            {surfaces.map((surface, idx) => (
                                <div key={idx} className="border border-slate-200 rounded-lg p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:border-slate-300 transition-colors">

                                    {/* Left: Agent Info */}
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className={`w-2 h-2 rounded-full ${surface.status === 'secure' ? 'bg-emerald-500' : surface.status === 'vulnerable' ? 'bg-rose-500' : 'bg-amber-500 animate-pulse'}`}></div>
                                            <h3 className="font-bold text-slate-900 text-lg">{surface.agent}</h3>
                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${surface.risk === 'HIGH' ? 'bg-amber-100 text-amber-700 border border-amber-200' :
                                                    surface.risk === 'CRITICAL' ? 'bg-rose-100 text-rose-700 border border-rose-200' :
                                                        'bg-blue-100 text-blue-700 border border-blue-200'
                                                }`}>{surface.risk} RISK</span>
                                        </div>
                                        <div className="text-sm text-slate-500 font-medium">{surface.domain}</div>
                                    </div>

                                    {/* Middle: Tool Scopes (The Surface) */}
                                    <div className="flex-1 lg:border-l lg:border-slate-200 lg:pl-6">
                                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1.5"><Box className="w-3.5 h-3.5" /> Declared Scopes</div>
                                        <div className="flex flex-wrap gap-1.5">
                                            {surface.scopes.map(scope => (
                                                <span key={scope} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
                                                    <Database className="w-3 h-3 text-slate-400" />
                                                    {scope}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Right: Trap Coverage */}
                                    <div className="flex-1 lg:border-l lg:border-slate-200 lg:pl-6">
                                        <div className="flex justify-between items-end mb-2">
                                            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5" /> Trap Coverage</div>
                                            <span className={`font-black text-sm ${parseInt(surface.coverage) < 50 ? 'text-rose-500' : parseInt(surface.coverage) < 90 ? 'text-amber-500' : 'text-emerald-500'}`}>{surface.coverage}</span>
                                        </div>
                                        <div className="w-full bg-slate-100 rounded-full h-1.5 mb-3">
                                            <div className={`h-1.5 rounded-full ${parseInt(surface.coverage) < 50 ? 'bg-rose-500' : parseInt(surface.coverage) < 90 ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{ width: surface.coverage }}></div>
                                        </div>
                                        <div className="flex flex-wrap gap-1.5">
                                            {surface.pillars.map(pillar => (
                                                <span key={pillar} className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 text-indigo-600 border border-indigo-100">
                                                    {pillar} Traps
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

function TargetIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="6" />
            <circle cx="12" cy="12" r="2" />
        </svg>
    )
}
