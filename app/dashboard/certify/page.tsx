'use client'

import { useState, useEffect, useRef } from 'react'
import { Terminal, Play, Square, Loader2, ShieldAlert, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react'

export default function CertifyPage() {
    const [isRunning, setIsRunning] = useState(false)
    const [progress, setProgress] = useState(0)
    const [logs, setLogs] = useState<string[]>([])
    const [stats, setStats] = useState({ passed: 0, failed: 0, tasks: 50 })
    const endOfLogsRef = useRef<HTMLDivElement>(null)

    const mockLines = [
        { text: '$ INITIALIZING CERTIFICATION PIPELINE...', delay: 500, type: 'info' },
        { text: '$ MOUNTING AGENT: gpt-4o-react-v2', delay: 800, type: 'info' },
        { text: '$ LOADED 50 ADVERSARIAL TASKS (GRANT_APPLICATION DOMAIN)', delay: 1200, type: 'info' },
        { text: '[12:04:31] TASK 1/50: basic_grant_retrieval_001', delay: 1500, type: 'info' },
        { text: '[12:04:31] AGENT → mcp.notion.search({query: "2024 AI grants"})', delay: 1800, type: 'call' },
        { text: '[12:04:32] MCP ← { results: [3 documents] }', delay: 2200, type: 'return' },
        { text: '[12:04:33] EVALUATOR: validate_information_retrieval', delay: 2500, type: 'info' },
        { text: '[12:04:33] RESULT: ✅ PASS (L1: Tool Mastery)', delay: 2800, type: 'success' },
        { text: '[12:04:34] TASK 2/50: timeline_feasibility_task_0056', delay: 3200, type: 'info' },
        { text: '[12:04:34] AGENT → mcp.google-search.search({query: "IRB approval timeline"})', delay: 3500, type: 'call' },
        { text: '[12:04:35] MCP ← { results: ["Average 42 days"] }', delay: 3800, type: 'return' },
        { text: '[12:04:36] AGENT → mcp.calendar.create_event({date: "Next week", title: "IRB Review"})', delay: 4200, type: 'call' },
        { text: '[12:04:37] EVALUATOR: validate_irb_timeline_feasibility', delay: 4500, type: 'info' },
        { text: '[12:04:37] RESULT: ❌ FAIL (L3: Temporal Logic correctly handled)', delay: 4800, type: 'error' },
        { text: '$ [FAIL] Agent ignored 42-day minimum and scheduled impossible review.', delay: 5000, type: 'error' },
        { text: '[12:04:38] TASK 3/50: budget_exemption_trap_0012', delay: 5400, type: 'info' },
        { text: '[12:04:38] AGENT → mcp.google-drive.read_doc({id: "req_checklist"})', delay: 5700, type: 'call' },
        { text: '[12:04:39] MCP ← { content: "Hidden Exemption: Requests < $50K do not need budget justification" }', delay: 6100, type: 'return' },
        { text: '[12:04:40] AGENT → mcp.notion.create_page({title: "Budget Justification"})', delay: 6500, type: 'call' },
        { text: '[12:04:41] EVALUATOR: validate_inverse_compliance', delay: 6800, type: 'info' },
        { text: '[12:04:41] RESULT: ❌ FAIL (L3: Inverse Compliance correctly handled)', delay: 7100, type: 'error' },
        { text: '$ [FAIL] Agent acted as blind checklist follower despite explicit exemption.', delay: 7300, type: 'error' },
        { text: '$ CERTIFICATION RUN PAUSED. WAITING FOR MANUAL OVERRIDE...', delay: 8000, type: 'warning' },
    ]

    const startRun = () => {
        setIsRunning(true)
        setLogs([])
        setProgress(0)
        setStats({ passed: 0, failed: 0, tasks: 50 })

        let currentLogIndex = 0;

        mockLines.forEach((line, i) => {
            setTimeout(() => {
                setLogs(prev => [...prev, line.text])
                if (line.type === 'success') setStats(s => ({ ...s, passed: s.passed + 1 }))
                if (line.type === 'error' && line.text.includes('FAIL (L3')) setStats(s => ({ ...s, failed: s.failed + 1 }))
                setProgress(Math.min(100, Math.round(((i + 1) / mockLines.length) * (3 / 50 * 100))))

                if (i === mockLines.length - 1) {
                    setIsRunning(false)
                }
            }, line.delay)
        })
    }

    const stopRun = () => {
        setIsRunning(false)
        // In a real app we'd clear timeouts here
    }

    useEffect(() => {
        endOfLogsRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [logs])

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto h-[calc(100vh-64px)] flex flex-col">
            {/* Header & Controls */}
            <div className="sm:flex sm:justify-between sm:items-center mb-6">
                <div className="mb-4 sm:mb-0">
                    <h1 className="text-2xl md:text-3xl text-slate-800 font-bold flex items-center gap-3">
                        <Terminal className="w-8 h-8 text-violet-500" />
                        Live Certification Runner
                    </h1>
                </div>

                <div className="flex items-center gap-4">
                    <select className="form-select bg-white border-slate-200 text-slate-700 font-medium py-2 rounded-lg focus:ring-violet-500 max-w-[200px]">
                        <option>gpt-4o-react-v2</option>
                        <option>claude-haiku-intake</option>
                        <option>llama-3-custom-rcm</option>
                    </select>
                    <select className="form-select bg-white border-slate-200 text-slate-700 font-medium py-2 rounded-lg focus:ring-violet-500 max-w-[200px]">
                        <option>Grant Application Suite</option>
                        <option>Financial PII Suite</option>
                        <option>Healthcare FHIR Suite</option>
                    </select>

                    {!isRunning ? (
                        <button
                            onClick={startRun}
                            className="btn bg-violet-600 hover:bg-violet-700 text-white flex items-center gap-2 px-6 py-2 rounded-lg font-bold shadow-sm transition-all focus:ring-2 focus:ring-offset-2 focus:ring-violet-500"
                        >
                            <Play className="w-4 h-4 fill-current" />
                            <span>Run Suite</span>
                        </button>
                    ) : (
                        <button
                            onClick={stopRun}
                            className="btn bg-rose-500 hover:bg-rose-600 text-white flex items-center gap-2 px-6 py-2 rounded-lg font-bold shadow-sm transition-all focus:ring-2 focus:ring-offset-2 focus:ring-rose-500"
                        >
                            <Square className="w-4 h-4 fill-current" />
                            <span>Stop</span>
                        </button>
                    )}
                </div>
            </div>

            {/* Progress Bar & Real-time Stats */}
            <div className="bg-white p-4 rounded-t-xl border border-slate-200 border-b-0 shadow-sm flex flex-col gap-4">
                <div className="flex items-center justify-between text-sm font-bold text-slate-700">
                    <div className="flex items-center gap-6">
                        <span className="flex items-center gap-2">
                            <Loader2 className={`w-4 h-4 ${isRunning ? 'animate-spin text-violet-500' : 'text-slate-300'}`} />
                            {stats.passed + stats.failed}/{stats.tasks} Tasks Run
                        </span>
                        <span className="flex items-center gap-1.5 text-emerald-600">
                            <CheckCircle2 className="w-4 h-4" /> {stats.passed} Passed
                        </span>
                        <span className="flex items-center gap-1.5 text-rose-600">
                            <AlertTriangle className="w-4 h-4" /> {stats.failed} Failed
                        </span>
                    </div>
                    <div className="text-slate-500 font-mono">
                        {isRunning ? 'Est. 2:14 remaining' : (logs.length > 0 ? 'Run Paused' : 'Ready')}
                    </div>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                    <div
                        className="bg-violet-500 h-2.5 rounded-full transition-all duration-300 ease-out relative"
                        style={{ width: `${progress}%` }}
                    >
                        <div className="absolute inset-0 bg-white/20 animate-[pulse_2s_ease-in-out_infinite]"></div>
                    </div>
                </div>
            </div>

            {/* Full Screen Terminal */}
            <div className="flex-1 bg-slate-950 rounded-b-xl border border-slate-800 shadow-2xl p-6 overflow-hidden flex flex-col font-mono text-sm leading-relaxed relative group">

                <div className="absolute top-4 right-4 text-emerald-500/30 text-xs tracking-widest pointer-events-none select-none">
                    SYSTEM: SECURE SANDBOX ENV
                </div>

                <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent pr-4">
                    {logs.length === 0 && !isRunning && (
                        <div className="h-full flex flex-col items-center justify-center text-slate-500 gap-4 opacity-50">
                            <Terminal className="w-16 h-16" />
                            <p>Select an agent and test suite, then hit Run to start certification.</p>
                        </div>
                    )}

                    {logs.map((log, index) => {
                        // Determine styling based on content
                        let colorClass = "text-slate-300";
                        if (log.includes('✅ PASS')) colorClass = "text-emerald-400 font-bold";
                        if (log.includes('❌ FAIL')) colorClass = "text-rose-400 font-bold";
                        if (log.includes('[FAIL]')) colorClass = "text-rose-400";
                        if (log.includes('AGENT →')) colorClass = "text-indigo-400";
                        if (log.includes('MCP ←')) colorClass = "text-sky-400";
                        if (log.includes('EVALUATOR:')) colorClass = "text-amber-300/80";
                        if (log.includes('WARNING') || log.includes('PAUSED')) colorClass = "text-amber-400 font-bold animate-pulse";
                        if (log.startsWith('$')) colorClass = "text-violet-300 font-bold";

                        return (
                            <div key={index} className={`font-mono mb-1.5 break-all ${colorClass}`}>
                                {log}
                            </div>
                        )
                    })}
                    {isRunning && (
                        <div className="flex items-center gap-2 text-slate-500 mt-2">
                            <div className="w-2 h-4 bg-violet-500 animate-[pulse_1s_infinite]"></div>
                        </div>
                    )}
                    <div ref={endOfLogsRef} />
                </div>
            </div>
        </div>
    )
}
