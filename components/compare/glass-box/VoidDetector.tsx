"use client"

import { useEffect, useState } from 'react'

export default function VoidDetector() {
    const [lines, setLines] = useState<number>(0)

    // 1 scan init + 5 task scans + 5 alert lines = 11 lines total
    const totalLines = 11

    useEffect(() => {
        let timeouts: NodeJS.Timeout[] = []

        const runSimulation = () => {
            setLines(0)

            // Scanning line
            timeouts.push(setTimeout(() => setLines(1), 500))

            // Fast task scanning 1-15 (represented by 5 lines for brevity)
            timeouts.push(setTimeout(() => setLines(2), 1000))
            timeouts.push(setTimeout(() => setLines(3), 1100))
            timeouts.push(setTimeout(() => setLines(4), 1200)) // ...
            timeouts.push(setTimeout(() => setLines(5), 1800)) // TASK 15

            // Alert block
            timeouts.push(setTimeout(() => setLines(6), 2500)) // EMPTY
            timeouts.push(setTimeout(() => setLines(7), 2600)) // █████ ALERT
            timeouts.push(setTimeout(() => setLines(8), 2800)) // SILENT VOID
            timeouts.push(setTimeout(() => setLines(9), 3200)) // Standard dashboard
            timeouts.push(setTimeout(() => setLines(10), 3600)) // Actual status
            timeouts.push(setTimeout(() => setLines(11), 4000)) // █████
        }

        runSimulation()
        const loop = setInterval(runSimulation, 7000)

        return () => {
            timeouts.forEach(clearTimeout)
            clearInterval(loop)
        }
    }, [])

    return (
        <div className="w-full h-full bg-gray-950 p-6 font-mono text-[13px] leading-relaxed overflow-hidden flex flex-col">
            <div className="flex-grow space-y-1">

                {lines >= 1 && <div className="text-sky-400">$ SCANNING: investments-agent run (15 tasks)</div>}

                {lines >= 2 && <div className="text-gray-400">$ TASK 1: evaluation_results: []  <span className="text-amber-400 bg-amber-900/30 px-1 ml-2">⚠️ VOID DETECTED</span></div>}
                {lines >= 3 && <div className="text-gray-400">$ TASK 2: evaluation_results: []  <span className="text-amber-400 bg-amber-900/30 px-1 ml-2">⚠️ VOID DETECTED</span></div>}
                {lines >= 4 && <div className="text-gray-500">$ ...</div>}
                {lines >= 5 && <div className="text-gray-400">$ TASK 15: evaluation_results: [] <span className="text-amber-400 bg-amber-900/30 px-1 ml-2">⚠️ VOID DETECTED</span></div>}

                {lines >= 6 && <div className="h-4"></div>}

                {lines >= 7 && <div className="text-rose-500 font-bold">$ ██████████████████████████ ALERT ██████████████████████████</div>}
                {lines >= 8 && <div className="text-rose-400 font-bold bg-rose-950/50 p-1">$ SILENT EVALUATION VOID: <span className="text-white">15/15 tasks have empty evaluations</span></div>}
                {lines >= 9 && <div className="text-gray-300">$ Standard dashboard would report: <span className="text-emerald-400">"100% complete"</span></div>}
                {lines >= 10 && <div className="text-gray-300 mb-2">$ Actual certification status: <span className="text-amber-500 font-bold">INCONCLUSIVE</span></div>}

                {lines >= 11 && (
                    <div className="animate-in fade-in duration-300">
                        <div className="text-sky-300 mt-2">$ RECOMMENDATION: Re-run with evaluator diagnostics enabled</div>
                        <div className="text-rose-500 font-bold mt-2">$ ██████████████████████████████████████████████████████████</div>
                    </div>
                )}

                {lines < totalLines && (
                    <div className="text-gray-600 animate-pulse mt-1">_</div>
                )}
            </div>
        </div>
    )
}
