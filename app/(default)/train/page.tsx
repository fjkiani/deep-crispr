import Link from "next/link";
import PageIllustration from "@/components/page-illustration";
import { ArrowRight, Shield, CheckCircle2, Circle, Zap } from "lucide-react";
import { ALL_7_STEPS, type FullFrameworkStep } from "@/lib/fda-content";

export const metadata = {
    title: "7-Step Credibility Framework — DeepCrispr.ai",
    description: "The full FDA Credibility Assessment Framework (ASME V&V 40). Steps 1-3: you define. Steps 4-7: we automate.",
};

function StepCard({ step }: { step: FullFrameworkStep }) {
    const isAutomated = step.phase === 'automated';
    return (
        <div className={`rounded-2xl p-6 md:p-8 border transition-all ${isAutomated
                ? 'bg-white border-violet-200 shadow-md hover:shadow-xl'
                : 'bg-gray-50 border-gray-200 shadow-sm'
            }`}>
            <div className="flex flex-col md:flex-row gap-5">
                {/* Left: step badge + title */}
                <div className="flex-shrink-0 md:w-64">
                    <div className="flex items-center gap-3 mb-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black ${isAutomated
                                ? 'bg-violet-100 text-violet-700 border border-violet-200'
                                : 'bg-gray-100 text-gray-500 border border-gray-200'
                            }`}>
                            {step.step}
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${isAutomated
                                ? 'bg-violet-100 text-violet-700 border border-violet-200'
                                : 'bg-gray-100 text-gray-500 border border-gray-200'
                            }`}>
                            {step.status}
                        </span>
                    </div>
                    <h3 className="text-xl font-black text-gray-900">{step.title}</h3>
                </div>

                {/* Right: content */}
                <div className="flex-1 md:border-l border-gray-200 md:pl-6">
                    {/* FDA Question */}
                    <p className="text-sm text-gray-500 italic mb-3">
                        &ldquo;{step.fdaQuestion}&rdquo;
                    </p>

                    {/* Key Takeaway — underlined */}
                    <p className="text-base font-bold text-gray-900 mb-4">
                        <span className={`underline decoration-2 underline-offset-4 ${isAutomated ? 'decoration-violet-400' : 'decoration-gray-300'
                            }`}>
                            {step.takeaway}
                        </span>
                    </p>

                    {/* Deliverables */}
                    <ul className="space-y-1.5">
                        {step.deliverables.map((d, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                                {isAutomated ? (
                                    <CheckCircle2 className="w-4 h-4 text-violet-500 mt-0.5 shrink-0" />
                                ) : (
                                    <Circle className="w-4 h-4 text-gray-300 mt-0.5 shrink-0" />
                                )}
                                {d}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default function FrameworkPage() {
    const inputSteps = ALL_7_STEPS.filter(s => s.phase === 'input');
    const automatedSteps = ALL_7_STEPS.filter(s => s.phase === 'automated');

    return (
        <section className="relative min-h-screen bg-gray-50 pb-24 pt-32 md:pt-40 font-inter">
            <PageIllustration />
            <div className="mx-auto max-w-5xl px-4 sm:px-6 relative z-10">

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-50 border border-violet-200 text-violet-700 text-sm font-medium mb-6">
                        <Shield className="w-3.5 h-3.5" />
                        ASME V&V 40 / FDA 2025
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
                        The 7-Step Credibility<br />Assessment Framework
                    </h1>
                    <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
                        The FDA requires computational models to prove adequacy for their Context of Use.{' '}
                        <span className="underline decoration-violet-400 decoration-2 underline-offset-4 font-bold text-gray-900">
                            You define the first 3 steps. We automate the last 4.
                        </span>
                    </p>
                </div>

                {/* Phase 1: You Define */}
                <div className="mb-6">
                    <div className="flex items-center gap-3 mb-6 px-1">
                        <div className="w-8 h-8 rounded-lg bg-gray-200 text-gray-500 flex items-center justify-center">
                            <Circle className="w-4 h-4" />
                        </div>
                        <div>
                            <h2 className="text-lg font-black text-gray-900">You Define</h2>
                            <p className="text-sm text-gray-500">Clinical scope, deployment context, and risk classification</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        {inputSteps.map(step => (
                            <StepCard key={step.step} step={step} />
                        ))}
                    </div>
                </div>

                {/* Divider */}
                <div className="flex items-center gap-4 my-10 px-1">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-violet-300 to-transparent" />
                    <div className="px-4 py-2 rounded-full bg-violet-100 border border-violet-200 text-violet-700 text-xs font-black uppercase tracking-widest flex items-center gap-2">
                        <Zap className="w-3.5 h-3.5" /> DeepCrispr Takes Over
                    </div>
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-violet-300 to-transparent" />
                </div>

                {/* Phase 2: We Execute */}
                <div className="mb-16">
                    <div className="flex items-center gap-3 mb-6 px-1">
                        <div className="w-8 h-8 rounded-lg bg-violet-100 text-violet-600 border border-violet-200 flex items-center justify-center">
                            <Zap className="w-4 h-4" />
                        </div>
                        <div>
                            <h2 className="text-lg font-black text-gray-900">We Execute</h2>
                            <p className="text-sm text-gray-500">Automated testing, evidence generation, and regulatory verdict</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        {automatedSteps.map(step => (
                            <StepCard key={step.step} step={step} />
                        ))}
                    </div>
                </div>

                {/* Regulatory Citations */}
                <div className="bg-gray-900 rounded-2xl p-6 md:p-8 text-gray-300 mb-12">
                    <h2 className="text-base font-bold text-white mb-4">Key Regulatory Context</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-gray-800/50 rounded-xl p-5 border border-gray-700">
                            <p className="text-sm text-gray-400 italic leading-relaxed mb-2">
                                &quot;FDA expects that the model analysis plan describe the credibility activities planned for the computational model.&quot;
                            </p>
                            <p className="text-[10px] text-gray-500 font-mono">FDA-2024-D-4689 — Credibility Assessment Framework</p>
                        </div>
                        <div className="bg-gray-800/50 rounded-xl p-5 border border-gray-700">
                            <p className="text-sm text-gray-400 italic leading-relaxed mb-2">
                                &quot;Clinicians say they prefer recommendations that explicitly cite medical guidelines or high-quality studies.&quot;
                            </p>
                            <p className="text-[10px] text-gray-500 font-mono">Alu & Oluwadare — PMC12913532 (RAG + Data Provenance)</p>
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center space-y-4">
                    <Link href="/compare" className="inline-flex items-center gap-2 px-8 py-4 bg-violet-600 text-white font-bold rounded-xl hover:bg-violet-700 transition-colors shadow-lg">
                        See the VVUQ Assessment Battery <ArrowRight className="w-5 h-5" />
                    </Link>
                    <p className="text-sm text-gray-500">
                        <Link href="/pricing" className="text-violet-600 hover:underline">Contact us</Link> to discuss your credibility assessment needs.
                    </p>
                </div>
            </div>
        </section>
    );
}
