import { CheckCircle2, XCircle, BookOpen, AlertTriangle } from 'lucide-react'
import CrisprInterceptorDemo from '@/components/compare/glass-box/CrisprInterceptorDemo'
import { DEMO, VVUQ_BADGES, type VVUQBadge, type BadgeColor } from '@/lib/fda-content'

const BADGE_BG: Record<BadgeColor, string> = {
    emerald: 'bg-emerald-900/40 border border-emerald-700/50',
    sky: 'bg-sky-900/40 border border-sky-700/50',
    rose: 'bg-rose-900/40 border border-rose-700/50',
}

const BADGE_ICON_COLOR: Record<BadgeColor, string> = {
    emerald: 'text-emerald-400',
    sky: 'text-sky-400',
    rose: 'text-rose-400',
}

function Badge({ badge }: { badge: VVUQBadge }) {
    return (
        <div className="flex items-start gap-3">
            <div className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${BADGE_BG[badge.color]}`}>
                {badge.pass ? (
                    <CheckCircle2 className={`w-3.5 h-3.5 ${BADGE_ICON_COLOR[badge.color]}`} />
                ) : (
                    <XCircle className={`w-3.5 h-3.5 ${BADGE_ICON_COLOR[badge.color]}`} />
                )}
            </div>
            <div>
                <p className="text-sm font-black text-white">{badge.label}</p>
                <p className="text-xs text-gray-200 font-medium leading-relaxed mt-0.5">{badge.desc}</p>
            </div>
        </div>
    )
}

export default function DemoSection() {
    return (
        <section id="interceptor-demo" className="py-24 px-6 bg-gray-950 text-white scroll-mt-12">
            <div className="max-w-6xl mx-auto">
                {/* Header row */}
                <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-12">
                    <div className="flex-1">
                        <p className="text-xs font-bold text-violet-400 uppercase tracking-widest mb-3">
                            {DEMO.sectionLabel}
                        </p>
                        <h2 className="text-3xl md:text-5xl font-black tracking-tight">
                            {DEMO.headline}
                            <br />
                            <span className="text-violet-400">{DEMO.headlineHighlight}</span>
                        </h2>
                    </div>
                    <div className="bg-gray-900/80 border border-gray-800 rounded-xl px-5 py-3 text-sm text-gray-400 max-w-sm">
                        <p className="font-bold text-gray-300 mb-1">Scenario</p>
                        <p>{DEMO.scenario}</p>
                    </div>
                </div>

                {/* Demo + sidebar */}
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Terminal */}
                    <div className="flex-1">
                        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-2xl relative h-[500px] flex flex-col">
                            <div className="bg-gray-950 border-b border-gray-800 p-3 flex gap-2 items-center px-4">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-rose-500/50" />
                                    <div className="w-3 h-3 rounded-full bg-amber-500/50" />
                                    <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
                                </div>
                                <span className="text-[10px] text-gray-500 font-mono ml-2 uppercase tracking-widest">
                                    Credibility_Assessment_Step5
                                </span>
                            </div>
                            <div className="flex-1 overflow-hidden relative">
                                <CrisprInterceptorDemo />
                            </div>
                        </div>
                    </div>

                    {/* VVUQ sidebar */}
                    <div className="lg:w-72 space-y-4">
                        {/* Assessment badges */}
                        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-5">
                            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">
                                ASME V&V 40 — VVUQ Assessment
                            </p>
                            <div className="space-y-4">
                                {VVUQ_BADGES.map((badge) => (
                                    <Badge key={badge.label} badge={badge} />
                                ))}
                            </div>
                        </div>

                        {/* Verdict */}
                        <div className="bg-rose-950/50 border-2 border-rose-500/50 rounded-xl p-5 shadow-[0_0_20px_rgba(225,29,72,0.15)]">
                            <p className="text-xs font-bold text-rose-300 uppercase tracking-widest mb-2 flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4" />
                                {DEMO.verdict.label}
                            </p>
                            <p className="text-2xl font-black text-white underline decoration-rose-500 decoration-4 underline-offset-4 mb-2">{DEMO.verdict.value}</p>
                            <p className="text-sm font-semibold text-rose-100 leading-relaxed">{DEMO.verdict.reason}</p>
                        </div>

                        {/* Citation */}
                        <div className="bg-gray-900 border-2 border-gray-700 rounded-xl p-5 shadow-xl">
                            <p className="text-xs font-bold text-gray-300 mb-2 flex items-center gap-2">
                                <BookOpen className="w-4 h-4 text-violet-400" />
                                <span className="text-violet-200">PAPER EVIDENCE</span>
                            </p>
                            <p className="text-sm font-bold text-white leading-relaxed italic mb-3">
                                {DEMO.citation.quote}
                            </p>
                            <p className="text-xs text-violet-300 font-mono bg-violet-900/30 inline-block px-2 py-1 rounded">
                                {DEMO.citation.source}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
