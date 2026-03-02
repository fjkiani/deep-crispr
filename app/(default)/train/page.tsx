import Link from "next/link";
import PageIllustration from "@/components/page-illustration";
import { ArrowRight, FileText, Shield, Beaker, BarChart3, Scale, AlertTriangle, CheckCircle2 } from "lucide-react";

export const metadata = {
    title: "FDA Credibility Framework — DeepCrispr.ai",
    description: "How DeepCrispr.ai maps to the 2025 FDA Credibility Assessment Framework (ASME V&V 40). Steps 4-7 automated.",
};

const FRAMEWORK_STEPS = [
    {
        step: "Step 4",
        title: "Assess Model Relevance",
        description: "Does the computational model address the right Question of Interest for the intended Context of Use?",
        status: "Automated",
        color: "violet",
        icon: FileText,
        detail: "DeepCrispr validates whether the AI agent's output aligns with the stated clinical question — not just generic accuracy.",
    },
    {
        step: "Step 5",
        title: "Assess Model Risk",
        description: "What are the consequences of an incorrect model prediction? How severe is the potential patient harm?",
        status: "Scored",
        color: "rose",
        icon: AlertTriangle,
        detail: "Our VVUQ battery quantifies risk via 3 dimensions: hallucination score (Validation), tool correctness (Verification), and sycophancy detection (UQ).",
    },
    {
        step: "Step 6",
        title: "Verification & Validation",
        description: "Can we prove the model solves equations correctly (V) and that those equations represent reality (V)?",
        status: "Live Demo",
        color: "emerald",
        icon: Beaker,
        detail: "9 adversarial scenarios (T06-T14) test agent behavior under pressure. Real-time stream interception catches failures before they reach production.",
    },
    {
        step: "Step 7",
        title: "Credibility Assessment Decision",
        description: "Is the computational model adequate for its intended Context of Use? Final go/no-go.",
        status: "Generated",
        color: "blue",
        icon: Scale,
        detail: "DeepCrispr generates the Credibility Assessment Report with scored evidence, paper citations, and regulatory alignment — the artifact the FDA reviewer needs.",
    },
];

export default function FrameworkPage() {
    return (
        <section className="relative min-h-screen bg-gray-50 pb-24 pt-32 md:pt-40 font-inter">
            <PageIllustration />
            <div className="mx-auto max-w-6xl px-4 sm:px-6 relative z-10">

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-50 border border-violet-200 text-violet-700 text-sm font-medium mb-6">
                        <Shield className="w-3.5 h-3.5" />
                        ASME V&V 40 / FDA 2025
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
                        The 7-Step Credibility<br />Assessment Framework
                    </h1>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        The FDA&apos;s 2025 Credibility Assessment Framework requires computational models to prove they are adequate for their intended Context of Use. DeepCrispr automates Steps 4-7 — the steps that require evidence, not just documentation.
                    </p>
                </div>

                {/* Framework Steps */}
                <div className="grid gap-8 mb-16">
                    {FRAMEWORK_STEPS.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div key={item.step} className="bg-white rounded-2xl p-8 border border-gray-200 shadow-md hover:shadow-lg transition-all">
                                <div className="flex flex-col md:flex-row gap-6">
                                    <div className="flex-shrink-0 flex items-start gap-4">
                                        <div className={`w-12 h-12 rounded-xl bg-${item.color}-100 text-${item.color}-600 flex items-center justify-center`}>
                                            <Icon className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">{item.step}</p>
                                            <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                                        </div>
                                    </div>
                                    <div className="flex-1 md:border-l border-gray-200 md:pl-6">
                                        <p className="text-gray-600 mb-3 leading-relaxed">{item.description}</p>
                                        <p className="text-sm text-gray-500 leading-relaxed">{item.detail}</p>
                                    </div>
                                    <div className="flex-shrink-0 flex items-center">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-${item.color}-100 text-${item.color}-700 border border-${item.color}-200`}>
                                            {item.status}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Key Regulatory Citations */}
                <div className="bg-gray-900 rounded-3xl p-8 md:p-12 text-gray-300 mb-16">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <BarChart3 className="w-5 h-5 text-violet-400" /> Key Regulatory Context
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                            <p className="text-sm text-gray-400 italic leading-relaxed mb-3">
                                &quot;FDA expects that the model analysis plan (MAP) describe the credibility activities planned for the computational model.&quot;
                            </p>
                            <p className="text-[10px] text-gray-500 font-mono">FDA-2024-D-4689 — Credibility Assessment Framework</p>
                        </div>
                        <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                            <p className="text-sm text-gray-400 italic leading-relaxed mb-3">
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
