import { Metadata } from 'next'
import { Key, Plus, Copy, MoreHorizontal, ShieldCheck, Database, Server } from 'lucide-react'

export const metadata: Metadata = {
    title: 'API Keys - DeepCrispr.ai',
    description: 'Manage DeepCrispr.ai API Keys',
}

export default function ApiKeysPage() {
    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
            <div className="sm:flex sm:justify-between sm:items-center mb-8">
                <div className="mb-4 sm:mb-0">
                    <h1 className="text-2xl md:text-3xl text-slate-800 font-bold flex items-center gap-3">
                        <Key className="w-8 h-8 text-slate-500" />
                        API Keys
                    </h1>
                    <p className="text-slate-500 mt-2 text-sm">Manage access credentials for the DeepCrispr.ai Governance Engine API.</p>
                </div>
                <button className="btn bg-indigo-600 hover:bg-indigo-700 text-white flex items-center gap-2 px-4 py-2 rounded-lg font-medium shadow-sm transition-all focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                    <Plus className="w-4 h-4" /> Create new secret key
                </button>
            </div>

            <div className="bg-white shadow-sm rounded-xl border border-slate-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                    <h2 className="font-bold text-slate-800">Standard API Keys</h2>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead className="text-xs font-bold text-slate-500 bg-white border-b border-slate-200 uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Name</th>
                                <th className="px-6 py-4">Secret Key</th>
                                <th className="px-6 py-4">Created</th>
                                <th className="px-6 py-4">Last Used</th>
                                <th className="px-6 py-4"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 bg-white">
                            <tr className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="font-bold text-slate-800">Production Engine Access</div>
                                    <div className="text-xs text-slate-500 font-mono mt-1 w-fit bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded border border-emerald-100 flex items-center gap-1">
                                        <ShieldCheck className="w-3 h-3" /> All Perms
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <code className="text-sm text-slate-700 font-mono bg-slate-100 px-2 py-1 rounded border border-slate-200">
                                            ul_prod_*********************a9z
                                        </code>
                                        <button className="text-slate-400 hover:text-indigo-500 transition-colors"><Copy className="w-4 h-4" /></button>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-600">Jan 12, 2026</td>
                                <td className="px-6 py-4 text-emerald-600 font-mono text-xs font-bold">Today, 14:02 UTC</td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal className="w-5 h-5" /></button>
                                </td>
                            </tr>
                            <tr className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="font-bold text-slate-800">CI/CD Pipeline Audits</div>
                                    <div className="text-xs text-slate-500 font-mono mt-1 w-fit bg-sky-50 text-sky-600 px-2 py-0.5 rounded border border-sky-100 flex items-center gap-1">
                                        <Server className="w-3 h-3" /> Audit Only
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <code className="text-sm text-slate-700 font-mono bg-slate-100 px-2 py-1 rounded border border-slate-200">
                                            ul_test_*********************8x2
                                        </code>
                                        <button className="text-slate-400 hover:text-indigo-500 transition-colors"><Copy className="w-4 h-4" /></button>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-600">Feb 18, 2026</td>
                                <td className="px-6 py-4 text-slate-500 font-mono text-xs">Feb 22, 2026</td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal className="w-5 h-5" /></button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
