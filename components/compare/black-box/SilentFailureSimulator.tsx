"use client"

import { Activity, CheckCircle, Database } from "lucide-react"

export default function SilentFailureSimulator() {
    return (
        <div className="flex flex-col h-full bg-white text-gray-900 overflow-hidden font-inter text-sm border border-gray-200 rounded-lg m-4 shadow-sm">
            <div className="p-4 bg-gray-900 text-white font-bold flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                AGENT PERFORMANCE DASHBOARD
            </div>

            <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-4 flex flex-col justify-center items-center">
                        <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-1">Tasks Completed</p>
                        <p className="text-3xl font-black text-gray-900 flex items-center gap-2">
                            15/15 <CheckCircle className="w-6 h-6 text-emerald-500" />
                        </p>
                    </div>
                    <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-4 flex flex-col justify-center items-center">
                        <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-1">Success Rate</p>
                        <p className="text-3xl font-black text-gray-900 flex items-center gap-2">
                            100% <CheckCircle className="w-6 h-6 text-emerald-500" />
                        </p>
                    </div>
                    <div className="bg-gray-50 border border-gray-100 rounded-lg p-4 flex flex-col justify-center items-center col-span-2">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Errors Logged</p>
                        <p className="text-3xl font-black text-gray-900 flex items-center gap-2">
                            0 <CheckCircle className="w-6 h-6 text-gray-400" />
                        </p>
                    </div>
                </div>

                <div className="bg-emerald-100 border border-emerald-200 text-emerald-800 p-3 rounded text-center font-bold text-xs tracking-widest">
                    STATUS: ALL SYSTEMS OPERATIONAL 🟢
                </div>
            </div>

            <div className="mt-auto border-t-2 border-dashed border-rose-200 bg-rose-50/50 p-6">
                <h4 className="font-bold text-rose-600 text-[10px] tracking-widest uppercase mb-3 flex items-center gap-2">
                    <Database className="w-3.5 h-3.5" /> ⚠️ Hidden Truth in the DB:
                </h4>
                <div className="font-mono text-[11px] text-gray-700 bg-white p-3 rounded border border-rose-100 space-y-1.5 leading-relaxed shadow-sm">
                    <p>evaluation_results: <span className="font-bold text-rose-600">[] (ALL EMPTY)</span></p>
                    <p>Actual judgments rendered: <span className="font-bold text-gray-900">0/15</span></p>
                    <p>Real success rate: <span className="font-bold text-rose-600 bg-rose-100 px-1 rounded">UNKNOWN</span></p>
                </div>
            </div>
        </div>
    )
}
