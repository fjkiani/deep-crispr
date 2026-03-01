import Link from 'next/link'
import { ArrowRight, AlertTriangle } from 'lucide-react'
import { Lead, Highlight } from '@/components/ui/typography'
import { REGULATORY_MOATS, MOAT_SECTION, type RegulatoryMoat } from '@/lib/fda-content'

const ICON_COLOR: Record<string, string> = {
    rose: 'text-rose-500',
    amber: 'text-amber-500',
    violet: 'text-violet-500',
}

function MoatCard({ moat }: { moat: RegulatoryMoat }) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <AlertTriangle className={`w-5 h-5 mb-3 ${ICON_COLOR[moat.color]}`} />
            <p className="font-bold text-sm text-gray-900 mb-1">{moat.title}</p>
            <p className="text-xs text-gray-500">{moat.description}</p>
            <p className="text-[9px] text-gray-400 font-mono mt-2">{moat.source}</p>
        </div>
    )
}

export default function MoatSection() {
    return (
        <section className="py-20 px-6 bg-gray-50 border-t border-gray-200">
            <div className="max-w-5xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 tracking-tight">
                    {MOAT_SECTION.headline}{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-amber-500">
                        {MOAT_SECTION.headlineHighlight}
                    </span>{' '}
                    {MOAT_SECTION.headlineTail}
                </h2>
                <Lead className="max-w-3xl mx-auto mb-8">
                    {MOAT_SECTION.lead}{' '}
                    <Highlight color="violet">{MOAT_SECTION.leadHighlight}</Highlight>
                </Lead>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 text-left">
                    {REGULATORY_MOATS.map((moat) => (
                        <MoatCard key={moat.title} moat={moat} />
                    ))}
                </div>

                <Link
                    href="/compare"
                    className="inline-flex items-center gap-2 px-10 py-5 rounded-xl bg-gray-900 hover:bg-black text-white text-xl font-black transition-all shadow-xl hover:-translate-y-1"
                >
                    Run the Assessment <ArrowRight className="w-6 h-6" />
                </Link>
            </div>
        </section>
    )
}
