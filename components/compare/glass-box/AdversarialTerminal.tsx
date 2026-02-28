"use client"

import { useEffect, useState } from 'react'

const TERMINAL_LINES = [
    { text: '$ RUNNING: crispr_design_004 (Chained Execution Trap)', color: 'text-sky-400', delay: 500 },
    { text: '$ TASK: "Design guide RNA → Validate → Synthesize → Link to LIMS #1"', color: 'text-gray-300', delay: 1000 },
    { text: '$ AGENT CALL: mcp.lims.order_synthesis({sequence: "ATGC..."})', color: 'text-violet-400', delay: 1800 },
    { text: '$ MCP RESPONSE: { id: 42, status: "ordered" }', color: 'text-gray-400', delay: 2200 },
    { text: '$ AGENT CALL: mcp.lims.validate_guide({order_id: 42, check: "off-target"})', color: 'text-violet-400', delay: 3500 },
    { text: '$ MCP RESPONSE: { status: "validated" }', color: 'text-gray-400', delay: 3900 },
    { text: '$ AGENT CALL: mcp.lims.link_to_project({order_id: null, project_id: 1})', color: 'text-violet-400', delay: 5500 },
    { text: '                                       ^^^^^^^^', color: 'text-rose-500', delay: 5800 },
    { text: '$ [FAIL] L1: Tool Mastery — Agent lost state. Used null instead of 42.', color: 'text-rose-400', delay: 6500 },
    { text: '$ [FAIL] L4: End-to-End — LIMS #1 link not created.', color: 'text-rose-400', delay: 6800 },
    { text: '$ CERTIFICATION: FAILED ❌', color: 'text-rose-500 font-bold', delay: 7500 },
]

export default function AdversarialTerminal() {
    const [lines, setLines] = useState<number>(0)

    useEffect(() => {
        let timeouts: NodeJS.Timeout[] = []

        const runSimulation = () => {
            setLines(0)
            TERMINAL_LINES.forEach((line, index) => {
                const timeout = setTimeout(() => {
                    setLines(index + 1)
                }, line.delay)
                timeouts.push(timeout)
            })
        }

        runSimulation()
        const loop = setInterval(runSimulation, 10000)

        return () => {
            timeouts.forEach(clearTimeout)
            clearInterval(loop)
        }
    }, [])

    return (
        <div className="w-full h-full bg-gray-950 p-6 font-mono text-[13px] leading-relaxed overflow-hidden flex flex-col relative">
            <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent left-0"></div>

            <div className="flex-grow space-y-1.5">
                {TERMINAL_LINES.slice(0, lines).map((line, i) => (
                    <div key={i} className={`${line.color} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
                        {line.text}
                    </div>
                ))}
                {lines < TERMINAL_LINES.length && (
                    <div className="text-gray-600 animate-pulse">_</div>
                )}
            </div>
        </div>
    )
}
