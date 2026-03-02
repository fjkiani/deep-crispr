import Link from "next/link";
import PageIllustration from "@/components/page-illustration";
import { CheckCircle2, ArrowRight, Beaker, Building2, FileText, Shield, Stethoscope } from "lucide-react";

export const metadata = {
  title: "Who We Serve — DeepCrispr.ai",
  description: "DeepCrispr.ai serves biotech sponsors, CROs, clinical AI teams, and regulatory affairs professionals who need FDA-grade credibility evidence for computational models.",
};

const STAKEHOLDERS = [
  {
    icon: Beaker,
    title: "Biotech & Pharma Sponsors",
    subtitle: "IND / NDA / 510(k) Submissions",
    color: "violet",
    problem: "You deploy AI models in clinical development (drug-drug interaction checkers, dosing algorithms, imaging classifiers) but lack the credibility evidence the FDA now demands under the 2025 framework.",
    solution: [
      "Automated VVUQ scoring across Verification, Validation, and Uncertainty Quantification",
      "Credibility Assessment Reports generated from real adversarial test results",
      "Model Analysis Plan (MAP) artifacts ready for regulatory submission",
      "Paper-cited evidence chains for every scored failure mode",
    ],
    cta: { label: "See the VVUQ Assessment Battery", href: "/compare" },
  },
  {
    icon: Building2,
    title: "CROs & Regulatory Consultancies",
    subtitle: "Credibility Assessment Services",
    color: "blue",
    problem: "Your clients ask you to validate their AI/ML models for regulatory submissions, but current tools only measure accuracy on static benchmarks — they don't test real-world failure modes like hallucination, sycophancy, or tool bypass.",
    solution: [
      "White-label credibility infrastructure: run DeepCrispr's test battery against client models",
      "9 adversarial scenarios (T06-T14) covering DDI hallucination, billing upcoding, CRISPR fabrication",
      "DeepEval integration: hallucination and tool-correctness scores powered by open-source LLM-as-judge",
      "Export-ready regulatory artifacts: scored verdicts, context contradiction chains, ASME V&V 40 mapping",
    ],
    cta: { label: "Contact Partnerships", href: "/pricing" },
  },
  {
    icon: Stethoscope,
    title: "Clinical AI / MLOps Teams",
    subtitle: "Model Monitoring & Governance",
    color: "emerald",
    problem: "You build and deploy clinical decision support tools. Post-market, the FDA expects continuous monitoring — but your MLOps pipeline has no automated credibility checks.",
    solution: [
      "Continuous scoring endpoints: /score/hallucination, /score/tool-correctness, /score/abstention",
      "In-memory caching + 30s timeout protection for production workloads",
      "Graceful fallback: DeepEval LLM-as-judge when available, rule-based scoring always works",
      "Health endpoint + artifact inventory for model registry integration",
    ],
    cta: { label: "View Scoring API Docs", href: "/documentation" },
  },
  {
    icon: Shield,
    title: "Regulatory Affairs & QA",
    subtitle: "FDA Compliance Evidence",
    color: "rose",
    problem: "The CORE-MD score, the AIM-NASH precedent, and the FDA's 7-step framework all require documented credibility evidence — but your teams produce it manually in spreadsheets and Word docs.",
    solution: [
      "Steps 4-7 of the FDA credibility framework automated with scored evidence",
      "VCAS, VPES, MPES scoring aligned with CORE-MD consortium recommendations",
      "Adversarial test artifacts with full provenance (prompt → response → verdict → paper citation)",
      "Context of Use (COU) builder for risk-proportionate assessment scoping",
    ],
    cta: { label: "See the Framework", href: "/train" },
  },
];

export default function CustomersPage() {
  return (
    <section className="relative min-h-screen bg-gray-50 pb-24 pt-32 md:pt-40 font-inter">
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-50 border border-violet-200 text-violet-700 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-violet-600 animate-pulse"></span>
            FDA 2025 Credibility Infrastructure
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
            Who We Serve
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            DeepCrispr is not a generic LLM evaluation tool. It is the credibility assessment infrastructure that biotech, pharma, and clinical AI teams need to meet the FDA&apos;s 2025 computational model requirements.
          </p>
        </div>

        {/* Stakeholder Cards */}
        <div className="space-y-10 mb-16">
          {STAKEHOLDERS.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="bg-white rounded-3xl border border-gray-200 shadow-lg hover:shadow-xl transition-all overflow-hidden">
                <div className="grid md:grid-cols-5">
                  {/* Left: Problem */}
                  <div className="md:col-span-2 p-8 md:p-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 rounded-2xl bg-${s.color}-100 text-${s.color}-600 flex items-center justify-center`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h2 className="text-lg font-bold text-gray-900">{s.title}</h2>
                        <p className="text-xs font-bold uppercase tracking-wider text-gray-400">{s.subtitle}</p>
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed text-sm">{s.problem}</p>
                  </div>

                  {/* Right: Solution */}
                  <div className="md:col-span-3 bg-gray-50 p-8 md:p-10 border-t md:border-t-0 md:border-l border-gray-200">
                    <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">What DeepCrispr Delivers</p>
                    <ul className="space-y-3 mb-6">
                      {s.solution.map((item, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle2 className={`w-4 h-4 text-${s.color}-500 shrink-0 mt-0.5`} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href={s.cta.href} className={`inline-flex items-center gap-2 text-sm font-bold text-${s.color}-600 hover:text-${s.color}-700 transition-colors`}>
                      {s.cta.label} <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center bg-gray-900 rounded-3xl p-12 border border-gray-800 shadow-xl">
          <h2 className="text-2xl font-bold text-white mb-3">Ready to Build Your Credibility Evidence?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Stop generating AI outputs without proof. Build the credibility assessment infrastructure the FDA demands.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/pricing" className="px-8 py-4 rounded-xl bg-violet-600 text-white font-bold hover:bg-violet-700 transition-colors shadow-lg">
              Contact Us
            </Link>
            <Link href="/compare" className="px-8 py-4 rounded-xl border border-gray-700 text-gray-300 font-bold hover:bg-gray-800 transition-all">
              See Live VVUQ Demos
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
