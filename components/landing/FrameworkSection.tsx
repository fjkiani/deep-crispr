import Link from 'next/link'
import { ArrowRight, ClipboardCheck, Activity, FileCheck, ShieldCheck } from 'lucide-react'
import { Lead, Highlight } from '@/components/ui/typography'
import { FDA_STEPS, type FDAStep, type StepColor } from '@/lib/fda-content'

const ICON_MAP = { ClipboardCheck, Activity, FileCheck, ShieldCheck }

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
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all group text-left">
            <div className={`text-xs font-black uppercase tracking-widest mb-3 ${COLOR_TEXT[step.color]}`}>
                {step.step}
            </div>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${COLOR_ICON_BOX[step.color]}`}>
                <Icon className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black text-gray-900 mb-2">{step.title}</h3>
            <p className="text-sm text-gray-600">{step.shortDescription}</p>
        </div>
    )
}

export default function FrameworkSection() {
    return (
        <section className="py-24 px-6 bg-white border-t border-gray-200">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-14">
                    <p className="text-xs font-bold text-violet-600 uppercase tracking-widest mb-4">WHAT WE AUTOMATE</p>
                    <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">
                        FDA Credibility Assessment.{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-500">
                            Steps 4-7.
                        </span>
                    </h2>
                    <Lead className="max-w-2xl mx-auto">
                        The FDA tells pharma WHAT to prove.{' '}
                        <Highlight color="violet">We are the HOW.</Highlight>
                    </Lead>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
                    {FDA_STEPS.map((step) => (
                        <StepCard key={step.step} step={step} />
                    ))}
                </div>

                <div className="text-center">
                    <Link
                        href="/train"
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-lg transition-all shadow-lg hover:-translate-y-0.5"
                    >
                        See Full 7-Step Framework <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        </section>
    )
}
