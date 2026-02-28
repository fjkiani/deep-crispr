import { Metadata } from 'next'
import { Plus, Shield, Search, ArrowRight, Activity, Terminal, CheckCircle2, AlertTriangle, XCircle, MoreVertical } from 'lucide-react'

export const metadata: Metadata = {
    title: 'Agent Registry - DeepCrispr.ai',
    description: 'DeepCrispr.ai Governance Dashboard',
}

export default function AgentRegistry() {
    const agents = [
        {
            id: "a1",
            name: "gpt-4o-react-v2",
            provider: "OpenAI",
            model: "gpt-4o-2024-08-06",
            scopes: ["stripe", "jira", "google-search"],
            risk: "HIGH (EU AI Act)",
            lastCert: "Feb 24, 2026",
            status: "CONDITIONAL",
        },
        {
            id: "a2",
            name: "claude-haiku-intake",
            provider: "Anthropic",
            model: "claude-3-haiku-20240307",
            scopes: ["epic-fhir", "twilio"],
            risk: "HIGH (EU AI Act)",
            lastCert: "Feb 22, 2026",
            status: "PASS",
        },
        {
            id: "a3",
            name: "llama-3-custom-rcm",
            provider: "Custom",
            model: "llama-3-70b-instruct",
            scopes: ["postgres-staging", "github"],
            risk: "MEDIUM",
            lastCert: "Feb 18, 2026",
            status: "FAIL",
        },
    ];

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
            {/* Page Header */}
            <div className="sm:flex sm:justify-between sm:items-center mb-8">
                <div className="mb-4 sm:mb-0">
                    <h1 className="text-2xl md:text-3xl text-slate-800 font-bold flex items-center gap-3">
                        <Terminal className="w-8 h-8 text-indigo-500" />
                        Agent Registry
                    </h1>
                    <p className="text-slate-500 mt-2 text-sm">Manage autonomous agents, declare MCP tool scopes, and track certification status.</p>
                </div>
                <div className="grid grid-flow-col sm:auto-cols-max justify-start sm:justify-end gap-2">
                    {/* Add Agent Button */}
                    <button className="btn bg-indigo-600 hover:bg-indigo-700 text-white flex items-center gap-2 px-4 py-2 rounded-lg font-medium shadow-sm transition-all focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                        <Plus className="w-4 h-4" />
                        <span className="hidden xs:block">Register Agent</span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex flex-col gap-6">

                {/* Quick Stats Banner */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center">
                        <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">Total Agents</div>
                        <div className="text-3xl font-black text-slate-800">3</div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center">
                        <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">Pass Rate</div>
                        <div className="text-3xl font-black text-emerald-500">33.3%</div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center">
                        <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">High Risk Active</div>
                        <div className="text-3xl font-black text-amber-500">2</div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center">
                        <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1">MCP Scopes In Use</div>
                        <div className="text-3xl font-black text-indigo-500">7</div>
                    </div>
                </div>

                {/* Table Container */}
                <div className="bg-white shadow-sm rounded-xl border border-slate-200 relative overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-200">
                        <h2 className="font-bold text-slate-800">Registered Autonomous Agents</h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead className="text-xs font-bold text-slate-500 bg-slate-50 border-b border-slate-200 uppercase tracking-wider">
                                <tr>
                                    <th className="px-5 py-4 w-1/5">Agent Name</th>
                                    <th className="px-5 py-4 w-1/6">Model Provider</th>
                                    <th className="px-5 py-4 w-1/4">Declared Tool Scopes</th>
                                    <th className="px-5 py-4 w-1/6">Risk Tier</th>
                                    <th className="px-5 py-4 w-1/6">Last Certification</th>
                                    <th className="px-5 py-4 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {agents.map((agent) => (
                                    <tr key={agent.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-5 py-4">
                                            <div className="font-bold text-slate-900">{agent.name}</div>
                                            <div className="text-xs text-slate-500 font-mono mt-1">{agent.model}</div>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className="inline-flex items-center px-2 py-1 rounded text-xs font-semibold bg-slate-100 text-slate-600">
                                                {agent.provider}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <div className="flex flex-wrap gap-1">
                                                {agent.scopes.map(scope => (
                                                    <span key={scope} className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-600 border border-indigo-100 uppercase tracking-wide">
                                                        {scope}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${agent.risk.includes('HIGH') ? 'bg-amber-50 text-amber-600 border border-amber-200' : 'bg-blue-50 text-blue-600 border border-blue-200'
                                                }`}>
                                                <Shield className="w-3 h-3" />
                                                {agent.risk}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <div className="flex flex-col">
                                                <span className="text-xs text-slate-500 mb-1">{agent.lastCert}</span>
                                                <span className={`inline-flex items-center gap-1.5 font-bold text-xs ${agent.status === 'PASS' ? 'text-emerald-500' :
                                                        agent.status === 'CONDITIONAL' ? 'text-amber-500' : 'text-rose-500'
                                                    }`}>
                                                    {agent.status === 'PASS' && <CheckCircle2 className="w-3.5 h-3.5" />}
                                                    {agent.status === 'CONDITIONAL' && <AlertTriangle className="w-3.5 h-3.5" />}
                                                    {agent.status === 'FAIL' && <XCircle className="w-3.5 h-3.5" />}
                                                    {agent.status}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-5 py-4 text-center">
                                            <div className="flex justify-center items-center gap-2">
                                                <button className="text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded transition-colors">
                                                    Certify
                                                </button>
                                                <button className="text-slate-400 hover:text-slate-600 transition-colors">
                                                    <span className="sr-only">Menu</span>
                                                    <MoreVertical className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    )
}
