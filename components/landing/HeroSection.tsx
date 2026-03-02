import Link from 'next/link'
import { Zap, FlaskConical, BarChart3 } from 'lucide-react'
import { Lead, Highlight } from '@/components/ui/typography'
import { HERO, STATS, type Stat, type StatColor } from '@/lib/fda-content'

const COLOR_MAP: Record<StatColor, string> = {
    rose: 'text-rose-600',
    amber: 'text-amber-600',
    violet: 'text-violet-600',
}

function StatCard({ stat }: { stat: Stat }) {
    return (
        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all group text-left">
            <div className={`text-3xl md:text-4xl font-black tracking-tight mb-2 ${COLOR_MAP[stat.color]}`}>
                {stat.value}
            </div>
            <p className="text-sm text-gray-600 font-medium leading-snug mb-3">{stat.label}</p>
            <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">{stat.source}</p>
        </div>
    )
}

export default function HeroSection() {
    return (
        <section className="pt-32 pb-20 px-6 text-center lg:pt-40 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-gray-50/80 to-white pointer-events-none" />

            <div className="max-w-5xl mx-auto relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-50 border border-violet-200 text-violet-700 text-sm font-bold mb-8 shadow-sm">
                    <FlaskConical className="w-4 h-4" />
                    {HERO.badge}
                </div>

                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 leading-[1.1] mb-8 tracking-tight">
                    {HERO.headline.line1}{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-amber-500">
                        {HERO.headline.highlight}
                    </span>{' '}
                    {HERO.headline.line2}
                    <br />
                    <span className="text-3xl md:text-4xl lg:text-5xl text-gray-500 font-bold mt-2 block">
                        {HERO.headline.sub}
                    </span>
                </h1>

                <Lead className="max-w-3xl mx-auto mb-12 text-xl text-gray-600">
                    {HERO.lead}{' '}
                    <Highlight color="violet">{HERO.leadHighlight}</Highlight>
                </Lead>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
                    <Link
                        href={HERO.cta.primary.href}
                        className="px-8 py-4 rounded-xl bg-gray-900 hover:bg-black text-white text-lg font-bold transition-all shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
                    >
                        <Zap className="w-5 h-5" />
                        {HERO.cta.primary.label}
                    </Link>
                    <Link
                        href={HERO.cta.secondary.href}
                        className="px-8 py-4 rounded-xl bg-white border-2 border-gray-200 hover:border-violet-300 text-gray-800 text-lg font-bold transition-all hover:bg-violet-50/50 flex items-center gap-2"
                    >
                        <BarChart3 className="w-5 h-5 text-gray-500" />
                        {HERO.cta.secondary.label}
                    </Link>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
                    {STATS.map((stat) => (
                        <StatCard key={stat.value} stat={stat} />
                    ))}
                </div>

                <p className="text-center mt-8 text-lg text-gray-500 font-medium">
                    <span className="underline decoration-violet-400 decoration-2 underline-offset-4 text-gray-900 font-bold">
                        We automate FDA Steps 4-7 so you ship, not stall.
                    </span>
                </p>
            </div>
        </section>
    )
}
