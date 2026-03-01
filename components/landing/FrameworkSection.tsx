import Link from 'next/link'
import { ArrowRight, ClipboardCheck, Activity, FileCheck, ShieldCheck, Scale } from 'lucide-react'
import { Lead, Highlight } from '@/components/ui/typography'
import { FDA_STEPS, type FDAStep, type StepColor } from '@/lib/fda-content'

const ICON_MAP = { ClipboardCheck, Activity, FileCheck, ShieldCheck }

const COLOR_BG: Record<StepColor, string> = {
    violet: 'bg-violet-500/5 group-hover:bg-violet-500/10',
    sky: 'bg-sky-500/5 group-hover:bg-sky-500/10',
    emerald: 'bg-emerald-500/5 group-hover:bg-emerald-500/10',
    amber: 'bg-amber-500/5 group-hover:bg-amber-500/10',
}

const COLOR_TEXT: Record<StepColor, string> = {
    violet: 'text-violet-500',
    sky: 'text-sky-500',
    emerald: 'text-emerald-500',
    amber: 'text-amber-500',
}

const COLOR_ICON_BOX: Record<StepColor, string> = {
    violet: 'bg-violet-100 text-violet-600 border border-violet-200',
    sky: 'bg-sky-100 text-sky-600 border border-sky-200',
    emerald: 'bg-emerald-100 text-emerald-600 border border-emerald-200',
    amber: 'bg-amber-100 text-amber-600 border border-amber-200',
}

function StepCard({ step }: { step: FDAStep }) {
    const Icon = ICON_MAP[step.iconName]
    return (
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-7 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden text-left">
            <div className={`absolute top-0 right-0 w-28 h-28 blur-3xl rounded-full transition-colors ${COLOR_BG[step.color]}`} />
            <div className={`text-xs font-black uppercase tracking-widest mb-4 ${COLOR_TEXT[step.color]}`}>
                {step.step}
            </div>
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${COLOR_ICON_BOX[step.color]}`}>
                <Icon className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black text-gray-900 mb-3">{step.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
        </div>
    )
}

export default function FrameworkSection() {
    return (
        <section className="py-24 px-6 bg-white border-t border-gray-200">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <p className="text-xs font-bold text-violet-600 uppercase tracking-widest mb-4">WHAT WE AUTOMATE</p>
                    <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">
                        FDA Credibility Assessment.{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-500">
                            Steps 4-7.
                        </span>
                    </h2>
                    <Lead className="max-w-3xl mx-auto">
                        The FDA tells pharma companies WHAT to prove about their AI.
                        Nobody tells them HOW.{' '}
                        <Highlight color="violet">We are the HOW.</Highlight>
                    </Lead>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    {FDA_STEPS.map((step) => (
                        <StepCard key={step.step} step={step} />
                    ))}
                </div>

                {/* V&V 40 provenance banner */}
                <div className="bg-violet-50 border border-violet-200 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-6">
                    <Scale className="w-10 h-10 text-violet-500 shrink-0" />
                    <div className="flex-1">
                        <h3 className="text-lg font-black text-gray-900 mb-1">Built on ASME V&V 40</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            The FDA&apos;s 7-step credibility framework is a direct descendant of ASME V&V 40.
                            Our engine translates V&V 40&apos;s Verification, Validation, and Uncertainty Quantification triad
                            into AI-native capabilities — purpose-built for the 2025 regulatory guidelines.
                        </p>
                    </div>
                    <Link
                        href="/compare"
                        className="px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm transition-all shadow-md hover:-translate-y-0.5 flex items-center gap-2 shrink-0"
                    >
                        See All Test Types <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </section>
    )
}
