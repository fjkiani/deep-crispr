import Link from "next/link";
import PageIllustration from "@/components/page-illustration";
import { Mail, Calendar, ArrowRight, Shield, FileText, Building2 } from "lucide-react";

export const metadata = {
  title: "Contact Us — DeepCrispr.ai",
  description: "Request a demo, discuss FDA credibility assessment needs, or explore how DeepCrispr.ai can serve as your Model Analysis Plan infrastructure.",
};

export default function ContactPage() {
  return (
    <section className="relative min-h-screen bg-gray-50 pb-24 pt-32 md:pt-40 font-inter">
      <PageIllustration />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-50 border border-violet-200 text-violet-700 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-violet-600 animate-pulse"></span>
            FDA-Ready Credibility Infrastructure
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
            Contact Us
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            We help biotech and clinical AI teams build the credibility evidence demanded by the 2025 FDA Credibility Framework. Whether you&apos;re preparing an IND submission, a 510(k), or need a Model Analysis Plan — let&apos;s talk.
          </p>
        </div>

        {/* Contact Options Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">

          {/* Option 1: Request Demo */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-lg hover:shadow-xl transition-all group">
            <div className="w-14 h-14 rounded-2xl bg-violet-100 text-violet-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Calendar className="w-7 h-7" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Request a Live Demo</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              See the VVUQ scoring engine in action. We&apos;ll walk through how DeepCrispr intercepts hallucinated clinical data, scores tool correctness, and detects sycophancy — live against your own use cases.
            </p>
            <ul className="space-y-2 text-sm text-gray-500 mb-8">
              <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-violet-500" /> 30-minute technical deep dive</li>
              <li className="flex items-center gap-2"><FileText className="w-4 h-4 text-violet-500" /> Custom adversarial scenario walkthrough</li>
              <li className="flex items-center gap-2"><Building2 className="w-4 h-4 text-violet-500" /> FDA credibility mapping for your pipeline</li>
            </ul>
            <a
              href="mailto:contact@deepcrispr.ai?subject=Demo%20Request%20-%20FDA%20Credibility%20Engine"
              className="inline-flex items-center gap-2 px-6 py-3 bg-violet-600 text-white font-bold rounded-xl hover:bg-violet-700 transition-colors shadow-md w-full justify-center"
            >
              <Mail className="w-4 h-4" /> Request Demo
            </a>
          </div>

          {/* Option 2: Partnership */}
          <div className="bg-gray-900 rounded-3xl p-8 border border-gray-800 shadow-lg hover:shadow-xl transition-all group text-gray-300">
            <div className="w-14 h-14 rounded-2xl bg-gray-800 text-emerald-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-gray-700">
              <Building2 className="w-7 h-7" />
            </div>
            <h2 className="text-xl font-bold text-white mb-3">Enterprise & Partnership</h2>
            <p className="text-gray-400 mb-6 leading-relaxed">
              For pharmaceutical companies, CROs, and health systems that need a credibility assessment infrastructure at scale. We offer custom integration with your existing MLOps and regulatory workflows.
            </p>
            <ul className="space-y-2 text-sm text-gray-500 mb-8">
              <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-emerald-500" /> On-premise deployment options</li>
              <li className="flex items-center gap-2"><FileText className="w-4 h-4 text-emerald-500" /> Custom VVUQ scoring profiles</li>
              <li className="flex items-center gap-2"><Building2 className="w-4 h-4 text-emerald-500" /> Dedicated credibility engineering support</li>
            </ul>
            <a
              href="mailto:partnerships@deepcrispr.ai?subject=Enterprise%20Partnership%20Inquiry"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-900 font-bold rounded-xl hover:bg-gray-100 transition-colors shadow-md w-full justify-center"
            >
              <Mail className="w-4 h-4" /> Contact Partnerships
            </a>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-200 shadow-lg mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">How We Compare to Current Tools</h2>
          <p className="text-sm text-gray-500 text-center mb-8">DeepCrispr vs. existing evaluation frameworks</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-bold text-gray-900">Capability</th>
                  <th className="text-center py-3 px-4 font-bold text-gray-500">Generic LLM Evals<br /><span className="text-[10px] font-normal">(Langsmith, W&B)</span></th>
                  <th className="text-center py-3 px-4 font-bold text-gray-500">Static Benchmarks<br /><span className="text-[10px] font-normal">(MedQA, MMLU)</span></th>
                  <th className="text-center py-3 px-4 font-bold text-violet-600">DeepCrispr.ai<br /><span className="text-[10px] font-normal">(FDA Credibility)</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr><td className="py-3 px-4 font-medium text-gray-700">Real-time stream interception</td><td className="py-3 px-4 text-center text-gray-400">❌</td><td className="py-3 px-4 text-center text-gray-400">❌</td><td className="py-3 px-4 text-center text-emerald-600 font-bold">✅</td></tr>
                <tr><td className="py-3 px-4 font-medium text-gray-700">Hallucination scoring with context verdicts</td><td className="py-3 px-4 text-center text-gray-400">Partial</td><td className="py-3 px-4 text-center text-gray-400">❌</td><td className="py-3 px-4 text-center text-emerald-600 font-bold">✅ DeepEval</td></tr>
                <tr><td className="py-3 px-4 font-medium text-gray-700">Tool correctness scoring (MCP/API)</td><td className="py-3 px-4 text-center text-gray-400">❌</td><td className="py-3 px-4 text-center text-gray-400">❌</td><td className="py-3 px-4 text-center text-emerald-600 font-bold">✅ 0-1.0</td></tr>
                <tr><td className="py-3 px-4 font-medium text-gray-700">Sycophancy / abstention detection</td><td className="py-3 px-4 text-center text-gray-400">❌</td><td className="py-3 px-4 text-center text-gray-400">❌</td><td className="py-3 px-4 text-center text-emerald-600 font-bold">✅ UQ</td></tr>
                <tr><td className="py-3 px-4 font-medium text-gray-700">FDA ASME V&V 40 alignment</td><td className="py-3 px-4 text-center text-gray-400">❌</td><td className="py-3 px-4 text-center text-gray-400">❌</td><td className="py-3 px-4 text-center text-emerald-600 font-bold">✅ Steps 4-7</td></tr>
                <tr><td className="py-3 px-4 font-medium text-gray-700">Adversarial test battery (T06-T14)</td><td className="py-3 px-4 text-center text-gray-400">Manual</td><td className="py-3 px-4 text-center text-gray-400">❌</td><td className="py-3 px-4 text-center text-emerald-600 font-bold">✅ Automated</td></tr>
                <tr><td className="py-3 px-4 font-medium text-gray-700">Credibility Assessment Report generation</td><td className="py-3 px-4 text-center text-gray-400">❌</td><td className="py-3 px-4 text-center text-gray-400">❌</td><td className="py-3 px-4 text-center text-emerald-600 font-bold">✅ MAP</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link href="/compare" className="inline-flex items-center gap-2 text-violet-600 hover:text-violet-700 font-bold text-lg transition-colors">
            See the live VVUQ assessment battery <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
