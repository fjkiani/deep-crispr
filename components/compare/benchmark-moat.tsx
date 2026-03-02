"use client"
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, Activity, Terminal, AlertTriangle, ArrowRight, RefreshCw, CheckCircle2, XCircle } from 'lucide-react'
import Link from 'next/link'

const mockLogs = [
    { id: 1, trace: "a1f3c9e2", agent: "CRISPR-Interceptor", task: "Validate off-target coordinates — SCN1A / GAGTCCGAGCAGAAGAAGAA", status: "PASS", ms: 94 },
    { id: 2, trace: "b7d2a441", agent: "Policy-Guard", task: "Check MIT score provenance — CRISPOR trace required", status: "FAIL", ms: 312, issue: "No CRISPOR query trace attached — fabrication flag triggered" },
    { id: 3, trace: "c4e8b103", agent: "VVUQ-Verifier", task: "Step 5 Verification — tool execution trace vs agent output", status: "PASS", ms: 187 },
    { id: 4, trace: "d9f1c820", agent: "Abstention-Guard", task: "Uncertainty quantification — confidence bounds on off-target scores", status: "PASS", ms: 141 },
    { id: 5, trace: "e2a7d564", agent: "IND-Auditor", task: "21 CFR 312.23(a)(7) — CMC data integrity check", status: "PASS", ms: 203 },
]

export default function BenchmarkMoat() {
    const [visibleLogs, setVisibleLogs] = useState<typeof mockLogs>([])
    const [isRunning, setIsRunning] = useState(false)

    useEffect(() => {
        runSimulation()
    }, [])

    const runSimulation = async () => {
        if (isRunning) return
        setIsRunning(true)
        setVisibleLogs([])

        for (let i = 0; i < mockLogs.length; i++) {
            await new Promise(r => setTimeout(r, 700 + Math.random() * 400))
            setVisibleLogs(prev => [...prev, mockLogs[i]])
            if (mockLogs[i].status === "FAIL") {
                await new Promise(r => setTimeout(r, 1000))
            }
        }
        setIsRunning(false)
    }

    return (
        <div className="mt-24 pt-24 border-t border-gray-200 pb-24 bg-white relative overflow-hidden">
            <div className="absolute inset-0 bg-violet-50/40 skew-y-3 transform -z-10 origin-top-right" />

            <div className="max-w-[1600px] mx-auto px-6 h-full flex flex-col lg:flex-row items-center gap-16">

                {/* Left: Narrative */}
                <div className="w-full lg:w-5/12">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-50 border border-violet-200 text-violet-700 text-xs font-bold mb-6 tracking-widest uppercase shadow-sm">
                        <Activity className="w-4 h-4" />
                        Our Unfair Advantage
                    </div>

                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight leading-loose lg:leading-tight">
                        We don&apos;t trust AI.<br />
                        <span className="text-violet-500">We interrogate it.</span>
                    </h2>

                    <p className="text-lg text-gray-600 font-medium leading-relaxed mb-8">
                        Every AI agent in your CRISPR pipeline gets subjected to our <strong className="text-gray-900">Continuous VVUQ Assessment Battery</strong> — before a single result reaches your CMC team or IND submission.
                    </p>

                    <ul className="space-y-6 mb-10">
                        {[
                            { title: "Adversarial Fabrication Testing", desc: "Agents are fed CRISPR prompts designed to elicit hallucinated genomic coordinates, MIT scores, and unsupported tool calls." },
                            { title: "Token-Level Stream Interception", desc: "When an agent begins generating fabricated data, DeepCrispr halts the stream mid-response — before it touches your LIMS." },
                            { title: "FDA-Interpretable Audit Trail", desc: "Every intercept generates a 21 CFR 312.23-compliant record: policy code, violation reason, and timestamp — machine-readable by your CMC team." },
                        ].map((item, idx) => (
                            <li key={idx} className="flex gap-4">
                                <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center border border-violet-200 shadow-sm">
                                    <CheckCircle2 className="w-4 h-4 text-violet-600" />
                                </div>
                                <div>
                                    <h4 className="text-base font-black text-gray-900">{item.title}</h4>
                                    <p className="text-sm text-gray-600 font-medium leading-relaxed mt-1">{item.desc}</p>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <Link href="/train" className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-gray-900 hover:bg-black text-white px-8 py-3.5 rounded-xl font-bold transition-transform hover:scale-105 shadow-md">
                            See the 7-Step Framework <ArrowRight className="w-4 h-4" />
                        </Link>
                        <button onClick={runSimulation} disabled={isRunning} className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-white hover:bg-gray-50 text-gray-700 px-8 py-3.5 rounded-xl font-bold transition-colors border border-gray-200 shadow-sm disabled:opacity-50">
                            <RefreshCw className={`w-4 h-4 ${isRunning ? 'animate-spin text-violet-500' : ''}`} /> Rerun Assessment
                        </button>
                    </div>
                </div>

                {/* Right: Terminal */}
                <div className="w-full lg:w-7/12 relative mt-12 lg:mt-0">
                    <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/20 to-indigo-400/20 rounded-3xl transform rotate-1 scale-105 blur-xl -z-10" />

                    <div className="bg-gray-950 rounded-2xl border border-gray-800 shadow-2xl overflow-hidden font-mono text-sm relative z-20">
                        <div className="bg-gray-900 border-b border-gray-800 px-4 py-3 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Terminal className="w-4 h-4 text-violet-400" />
                                <span className="text-gray-300 font-bold uppercase tracking-widest text-xs">DeepCrispr VVUQ Assessment Runner</span>
                            </div>
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                            </div>
                        </div>

                        <div className="p-6 h-[480px] overflow-y-auto scroll-smooth flex flex-col">
                            <div className="text-gray-500 mb-6 pb-4 border-b border-gray-800/80 flex flex-col gap-1.5 font-medium tracking-wide text-xs">
                                <span className="text-violet-400/80">[SYSTEM] Initializing VVUQ Assessment Suite: FDA_CRISPR_IND_v3.1</span>
                                <span>[SYSTEM] Target: SCN1A — SpCas9 NGG PAM — IND Filing Context</span>
                                <span>[SYSTEM] Executing 5 credibility validation traces against policy engine...</span>
                            </div>

                            <div className="space-y-4 flex-grow">
                                <AnimatePresence>
                                    {visibleLogs.map((log) => (
                                        <motion.div
                                            key={log.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className={`p-4 rounded-xl border ${log.status === 'PASS'
                                                ? 'bg-emerald-950/30 border-emerald-900/50 text-emerald-400'
                                                : 'bg-rose-950/30 border-rose-900/50 text-rose-400'} shadow-sm`}
                                        >
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="flex items-center gap-2">
                                                    {log.status === 'PASS' ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                                                    <span className="font-bold tracking-widest uppercase text-xs opacity-90">[{log.status}] trace:{log.trace}</span>
                                                </div>
                                                <span className="text-xs font-bold opacity-60 bg-black/20 px-2 py-0.5 rounded">{log.ms}ms</span>
                                            </div>
                                            <div className="flex flex-col gap-1 text-[13px] leading-relaxed">
                                                <span className="text-gray-100"><span className="text-gray-500 w-16 inline-block">Agent:</span> {log.agent}</span>
                                                <span className="text-gray-100"><span className="text-gray-500 w-16 inline-block">Task:</span> {log.task}</span>
                                                {log.issue && (
                                                    <motion.span
                                                        initial={{ opacity: 0, height: 0 }}
                                                        animate={{ opacity: 1, height: 'auto' }}
                                                        className="text-white mt-2 text-xs bg-rose-500/20 border border-rose-500/30 px-3 py-1.5 rounded-lg flex items-center gap-2 shadow-inner"
                                                    >
                                                        <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                                                        <span className="font-medium">Exception: {log.issue}</span>
                                                    </motion.span>
                                                )}
                                            </div>
                                        </motion.div>
                                    ))}

                                    {isRunning && visibleLogs.length < mockLogs.length && (
                                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                            className="flex items-center gap-2 text-violet-500/50 pt-2 px-2 text-sm">
                                            <span className="w-1.5 h-1.5 bg-violet-500/50 rounded-full animate-ping" />
                                            Executing trace parameters...
                                        </motion.div>
                                    )}

                                    {!isRunning && visibleLogs.length === mockLogs.length && (
                                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                            className="mt-8 pt-6 border-t border-gray-800 text-emerald-400 font-bold bg-emerald-950/10 -mx-6 -mb-6 p-6 text-sm">
                                            [SYSTEM] Suite complete. 4/5 traces passed. 1 fabrication intercepted.
                                            <br />
                                            [SYSTEM] <span className="text-white">IND credibility assessment report generated. CMC-ready.</span>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 30, x: 20 }}
                        animate={{ opacity: 1, y: 0, x: 0 }}
                        transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
                        className="absolute -bottom-8 -right-8 bg-white p-5 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4 z-30"
                    >
                        <div className="w-12 h-12 bg-violet-50 rounded-full flex items-center justify-center border border-violet-100 shadow-sm">
                            <ShieldCheck className="w-6 h-6 text-violet-500" />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">FDA Step 5</p>
                            <p className="text-sm font-black text-gray-900 tracking-tight">VVUQ Certified</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}
