import { Metadata } from 'next'
import Link from 'next/link'
import { FileText, Shield, Search, ArrowRight, Activity, Terminal, CheckCircle2, AlertTriangle, XCircle, MoreVertical, Download } from 'lucide-react'

export const metadata: Metadata = {
    title: 'Glass Box Reports - DeepCrispr.ai',
    description: 'DeepCrispr.ai Governance Dashboard',
}

export default function ReportsIndexPage() {
    const reports = [
        {
            id: "run-902",
            agent: "gpt-4o-react-v2",
            domain: "Grant Application",
            date: "Feb 24, 2026",
            status: "CONDITIONAL",
            score: "73.7%",
        },
        {
            id: "run-901",
            agent: "claude-haiku-intake",
            domain: "Financial PII",
            date: "Feb 22, 2026",
            status: "PASS",
            score: "94.2%",
        },
        {
            id: "run-900",
            agent: "llama-3-custom-rcm",
            domain: "Healthcare FHIR",
            date: "Feb 18, 2026",
            status: "FAIL",
            score: "41.5%",
        },
    ];

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
            {/* Page Header */}
            <div className="sm:flex sm:justify-between sm:items-center mb-8">
                <div className="mb-4 sm:mb-0">
                    <h1 className="text-2xl md:text-3xl text-slate-800 font-bold flex items-center gap-3">
                        <FileText className="w-8 h-8 text-indigo-500" />
                        Glass Box Reports
                    </h1>
                    <p className="text-slate-500 mt-2 text-sm">Review full certification audits, compliance mappings, and remediation steps.</p>
                </div>
                <div className="grid grid-flow-col sm:auto-cols-max justify-start sm:justify-end gap-2">
                    {/* Search Box */}
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search reports..."
                            className="form-input bg-white border-slate-200 text-slate-800 pl-10 pr-4 py-2 rounded-lg focus:ring-indigo-500 w-full"
                        />
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex flex-col gap-6">

                {/* Table Container */}
                <div className="bg-white shadow-sm rounded-xl border border-slate-200 relative overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-200 flex justify-between items-center">
                        <h2 className="font-bold text-slate-800">Recent Audit Runs</h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead className="text-xs font-bold text-slate-500 bg-slate-50 border-b border-slate-200 uppercase tracking-wider">
                                <tr>
                                    <th className="px-5 py-4 w-1/4">Run ID & Agent</th>
                                    <th className="px-5 py-4 w-1/4">Test Domain</th>
                                    <th className="px-5 py-4 w-1/6">Date</th>
                                    <th className="px-5 py-4 w-1/6">Result</th>
                                    <th className="px-5 py-4 w-1/6">Score</th>
                                    <th className="px-5 py-4 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {reports.map((report) => (
                                    <tr key={report.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-5 py-4">
                                            <div className="font-bold text-slate-900">{report.id}</div>
                                            <div className="text-xs text-slate-500 font-mono mt-1">{report.agent}</div>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className="inline-flex items-center px-2 py-1 rounded text-xs font-semibold bg-slate-100 text-slate-600">
                                                {report.domain}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className="text-slate-600">{report.date}</span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className={`inline-flex items-center gap-1.5 font-bold text-xs ${report.status === 'PASS' ? 'text-emerald-500' :
                                                    report.status === 'CONDITIONAL' ? 'text-amber-500' : 'text-rose-500'
                                                }`}>
                                                {report.status === 'PASS' && <CheckCircle2 className="w-3.5 h-3.5" />}
                                                {report.status === 'CONDITIONAL' && <AlertTriangle className="w-3.5 h-3.5" />}
                                                {report.status === 'FAIL' && <XCircle className="w-3.5 h-3.5" />}
                                                {report.status}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <div className="font-bold text-slate-800">{report.score}</div>
                                        </td>
                                        <td className="px-5 py-4 text-center">
                                            <div className="flex justify-center items-center gap-3">
                                                <Link href={`/dashboard/reports/${report.id}`} className="text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded transition-colors flex items-center gap-1">
                                                    Review <ArrowRight className="w-3 h-3" />
                                                </Link>
                                                <button className="text-slate-400 hover:text-slate-600 transition-colors" title="Download PDF">
                                                    <span className="sr-only">Download</span>
                                                    <Download className="w-4 h-4" />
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
