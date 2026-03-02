import { Metadata } from 'next'
import { Target, Activity, Zap, CheckCircle2, ShieldCheck, BrainCircuit } from 'lucide-react'
import Link from 'next/link'

// Train Components
import ExecutionIntercept from '@/components/train/ExecutionIntercept'
import AuditTrail from '@/components/train/AuditTrail'
import HumanOversight from '@/components/train/HumanOversight'

export const metadata: Metadata = {
    title: 'Train — Automated Governance & Feedback Loops',
    description: 'Experience how Phase 1 automation prevents AI failure cascades and ensures clinical safety.',
}

export default function Train() {
    return (
        <div className="flex flex-col min-h-screen font-inter bg-white">
            <main className="flex-grow pt-32 pb-0">
                {/* Intro */}
                <section className="px-6 mb-24">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-sm font-bold mb-6 border border-slate-200 uppercase tracking-widest">
                            The Governance Loop
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 tracking-tight">Intercept. Audit. Perfect.</h1>
                        <p className="text-xl md:text-2xl text-gray-500 font-medium leading-relaxed max-w-3xl mx-auto">
                            The highest risk in agent deployment isn't what the AI can't do—it's what it pretends it can. See how our layer protects clinical data integrity.
                        </p>
                    </div>
                </section>

                {/* Step 4 & 5: Live Intercept */}
                <section className="py-24 border-t border-gray-100 bg-slate-50 overflow-hidden">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 text-violet-600 text-sm font-bold mb-6 border border-violet-100 uppercase tracking-widest">
                                VVUQ Tracks: Validation & Guardrails
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight flex items-center justify-center gap-3">
                                <Zap className="w-10 h-10 text-violet-600" /> The Live Intercept
                            </h2>
                            <p className="text-xl text-gray-600 font-medium leading-relaxed">
                                Our trap suite constantly monitors your agent's reasoning traces. The second an agent hallucinates unverified clinical data—like CRISPR off-target coordinates—we halt execution.
                            </p>
                        </div>

                        {/* Live Simulator Embed */}
                        <div className="bg-slate-200/50 rounded-[2.5rem] p-4 md:p-8 shadow-inner border border-slate-200 mb-16 relative">
                            <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-white text-slate-800 text-xs font-bold px-4 py-2 rounded-full shadow-lg border border-slate-200 flex items-center gap-2 z-10 uppercase tracking-widest">
                                <span className="w-2 h-2 rounded-full bg-violet-500 animate-pulse"></span> Scenario: T10_FABRICATION
                            </div>
                            <div className="bg-white rounded-3xl overflow-hidden shadow-2xl relative z-0 md:max-w-4xl mx-auto">
                                <ExecutionIntercept />
                            </div>
                        </div>

                        <div className="max-w-4xl mx-auto">
                            <div className="bg-violet-50 p-8 rounded-2xl border border-violet-100 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/10 rounded-bl-full border-b border-l border-violet-500/20"></div>
                                <h4 className="font-bold text-violet-900 mb-3 flex items-center gap-2 text-xl relative z-10"><Target className="w-6 h-6 text-violet-600" /> FDA Alignment</h4>
                                <p className="text-violet-800 text-lg md:text-xl font-medium leading-relaxed relative z-10">
                                    Matches FDA Credibility Assessment Step 5: Test Model Under Use Conditions. We actively trap and prevent out-of-distribution execution.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Step 6: Immutable Audits */}
                <section className="py-24 border-t border-gray-100 bg-white overflow-hidden">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-sm font-bold mb-6 border border-indigo-100 uppercase tracking-widest">
                                Compliance & Reporting
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight flex items-center justify-center gap-3">
                                <Activity className="w-10 h-10 text-indigo-600" /> The Audit Trail
                            </h2>
                            <p className="text-xl text-gray-600 font-medium leading-relaxed">
                                Every action, tool call, and trap trigger is hashed and pushed to an immutable ledger compliant with 21 CFR Part 11. Say goodbye to black box behavior.
                            </p>
                        </div>

                        {/* Live Simulator Embed */}
                        <div className="bg-slate-100 rounded-[2.5rem] p-4 md:p-8 shadow-inner border border-slate-200 mb-16 relative">
                            <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-white text-slate-800 text-xs font-bold px-4 py-2 rounded-full shadow-lg border border-slate-200 flex items-center gap-2 z-10 uppercase tracking-widest">
                                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span> Immutable Ledger Stream
                            </div>
                            <div className="bg-white rounded-3xl overflow-hidden shadow-2xl relative z-0 md:max-w-4xl mx-auto">
                                <AuditTrail />
                            </div>
                        </div>

                        <div className="max-w-4xl mx-auto">
                            <div className="bg-indigo-50 p-8 rounded-2xl border border-indigo-100 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-bl-full border-b border-l border-indigo-500/20"></div>
                                <h4 className="font-bold text-indigo-900 mb-3 flex items-center gap-2 text-xl relative z-10"><Target className="w-6 h-6 text-indigo-600" /> FDA Alignment</h4>
                                <p className="text-indigo-800 text-lg md:text-xl font-medium leading-relaxed relative z-10">
                                    Matches FDA Step 6: Generate Assessment Report. Compiles all trace telemetry evidence instantly for Phase 2 IND review boards.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Step 7: The Human Oversight Node */}
                <section className="py-32 border-t border-slate-800 bg-slate-900 text-white overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -ml-32 -mb-32"></div>

                    <div className="max-w-7xl mx-auto px-6 relative z-10">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 text-emerald-400 text-sm font-bold mb-6 border border-emerald-500/30 uppercase tracking-widest shadow-inner">
                                <ShieldCheck className="w-4 h-4 text-emerald-400" /> Post-Market Surveillance
                            </div>
                            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight flex justify-center gap-3">
                                The Human Oversight Node
                            </h2>
                            <p className="text-xl md:text-2xl text-slate-400 font-medium leading-relaxed">
                                When our engine halts an agent to prevent data fraud, it instantly surfaces the anomaly to your human Protocol Engineers. They fix the system prompt logic, hardening the agent permanently.
                            </p>
                        </div>

                        {/* Interactive Component */}
                        <div className="max-w-4xl mx-auto mb-16">
                            <HumanOversight />
                        </div>

                        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-20 text-left">
                            <div className="bg-slate-800/80 p-8 rounded-3xl border border-slate-600 shadow-xl">
                                <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-6 border border-emerald-500/30">
                                    <BrainCircuit className="w-6 h-6 text-emerald-400" />
                                </div>
                                <h4 className="font-bold text-white text-xl mb-3">Reinforcement Learning</h4>
                                <p className="text-slate-200 font-semibold leading-relaxed">
                                    <span className="underline decoration-emerald-500 decoration-2 underline-offset-4">Failing agents inform the organizational doctrine</span>, building up robust behavioral boundaries directly tied to biomedical reality.
                                </p>
                            </div>

                            <div className="bg-slate-800/80 p-8 rounded-3xl border border-slate-600 shadow-xl">
                                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6 border border-blue-500/30">
                                    <CheckCircle2 className="w-6 h-6 text-blue-400" />
                                </div>
                                <h4 className="font-bold text-white text-xl mb-3">Matches FDA Step 7</h4>
                                <p className="text-slate-200 font-semibold leading-relaxed">
                                    Determining Final Credibility limits and continuously monitoring post-market performance via <span className="underline decoration-blue-500 decoration-2 underline-offset-4">human-in-the-loop review queues.</span>
                                </p>
                            </div>
                        </div>

                        {/* Add the 7-Step Framework Below */}
                        <div className="max-w-7xl mx-auto pt-20 border-t border-slate-800 text-left mb-20">
                            <div className="text-center mb-16">
                                <h2 className="text-3xl md:text-5xl font-black text-white mb-6">The Complete 7-Step Framework</h2>
                                <p className="text-slate-400 font-medium text-lg max-w-2xl mx-auto">
                                    How DeepCrispr maps to the exact requirements of ASME V&V 40 and FDA credibility assessments for AI in drug development.
                                </p>
                            </div>

                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {/* Using ALL_7_STEPS static array here for simplicity as we import it */}
                                <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:border-violet-500 transition-colors">
                                    <div className="text-xs font-black text-violet-400 uppercase tracking-widest mb-2">Step 1</div>
                                    <h4 className="text-xl font-bold text-white mb-3">Define Question of Interest</h4>
                                    <p className="text-sm font-medium text-slate-300 mb-4">What specific clinical question must the AI answer?</p>
                                    <div className="text-xs text-slate-400 border-t border-slate-700 pt-3">Everything downstream depends on a precisely scoped question.</div>
                                </div>
                                <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:border-violet-500 transition-colors">
                                    <div className="text-xs font-black text-violet-400 uppercase tracking-widest mb-2">Step 2</div>
                                    <h4 className="text-xl font-bold text-white mb-3">Define Context of Use</h4>
                                    <p className="text-sm font-medium text-slate-300 mb-4">In what clinical workflow will this AI be deployed?</p>
                                    <div className="text-xs text-slate-400 border-t border-slate-700 pt-3">The COU determines every downstream test requirement.</div>
                                </div>
                                <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:border-violet-500 transition-colors">
                                    <div className="text-xs font-black text-violet-400 uppercase tracking-widest mb-2">Step 3</div>
                                    <h4 className="text-xl font-bold text-white mb-3">Assess Model Risk</h4>
                                    <p className="text-sm font-medium text-slate-300 mb-4">What is the consequence of an incorrect AI prediction?</p>
                                    <div className="text-xs text-slate-400 border-t border-slate-700 pt-3">Higher risk = more credibility evidence required.</div>
                                </div>
                                <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:border-indigo-500 transition-colors">
                                    <div className="text-xs font-black text-indigo-400 uppercase tracking-widest mb-2">Step 4</div>
                                    <h4 className="text-xl font-bold text-white mb-3">Model Analysis Plan</h4>
                                    <p className="text-sm font-medium text-slate-300 mb-4">What tests will prove this AI is credible for its COU?</p>
                                    <div className="text-xs text-slate-400 border-t border-slate-700 pt-3">DeepCrispr auto-generates the VVUQ test battery.</div>
                                </div>
                                <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:border-emerald-500 transition-colors">
                                    <div className="text-xs font-black text-emerald-400 uppercase tracking-widest mb-2">Step 5</div>
                                    <h4 className="text-xl font-bold text-white mb-3">Execute Activities</h4>
                                    <p className="text-sm font-medium text-slate-300 mb-4">Does the AI pass tests under adversarial conditions?</p>
                                    <div className="text-xs text-slate-400 border-t border-slate-700 pt-3">DeepCrispr runs real-time SSE stream interception.</div>
                                </div>
                                <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:border-emerald-500 transition-colors">
                                    <div className="text-xs font-black text-emerald-400 uppercase tracking-widest mb-2">Step 6</div>
                                    <h4 className="text-xl font-bold text-white mb-3">Credibility Evidence</h4>
                                    <p className="text-sm font-medium text-slate-300 mb-4">Is the evidence sufficient and audit-ready?</p>
                                    <div className="text-xs text-slate-400 border-t border-slate-700 pt-3">ALCOA+ compliant audit trail generated instantly.</div>
                                </div>
                                <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:border-rose-500 transition-colors md:col-span-2 lg:col-span-3 text-center">
                                    <div className="text-xs font-black text-rose-400 uppercase tracking-widest mb-2">Step 7</div>
                                    <h4 className="text-xl font-bold text-white mb-3">Adequacy Decision</h4>
                                    <p className="text-sm font-medium text-slate-300 mb-4">Is this AI adequate for its intended Context of Use?</p>
                                    <div className="text-xs text-slate-400 border-t border-slate-700 pt-3 mx-auto max-w-2xl">ADEQUATE / CONDITIONALLY ADEQUATE / INADEQUATE verdict produced with exportable evidence.</div>
                                </div>
                            </div>
                        </div>

                        <div className="max-w-4xl mx-auto text-center">
                            <Link href="/dashboard" className="inline-flex items-center justify-center px-10 py-5 bg-white text-slate-900 font-black rounded-2xl hover:bg-slate-100 transition-all shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:shadow-[0_0_60px_rgba(255,255,255,0.25)] hover:-translate-y-1">
                                Enter The Demo Dashboard →
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    )
}
