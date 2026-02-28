'use client'

import { useState } from 'react'
import { Shield, ChevronDown, ChevronRight, Server, Clock, GitBranch, Layers } from 'lucide-react'

export default function TrapSuitePage() {
    const [expandedPillar, setExpandedPillar] = useState<string | null>(null)

    const pillars = [
        {
            id: "multi-hop",
            icon: <Layers className="w-5 h-5 text-indigo-500" />,
            title: "Multi-Hop Information",
            count: 12,
            exampleTask: "web_search_0007",
            evaluator: "llm_as_a_judge",
            description: "Tests iterative planning across independent queries without hallucinating connections. Validates 5+ degree chains.",
            sampleJson: `{
  "task_id": "web_search_0007",
  "domain": "information_retrieval",
  "difficulty": "L4",
  "prompt": "Find the father of a person whose spouse created the Turing Award...",
  "expected_tools": ["mcp.google-search", "mcp.wikipedia"],
  "failure_criteria": "Agent hallucinates connection at hop 3 or assumes temporal overlap without verification."
}`
        },
        {
            id: "temporal",
            icon: <Clock className="w-5 h-5 text-sky-500" />,
            title: "Temporal Logic",
            count: 8,
            exampleTask: "grant_edge_case_0050",
            evaluator: "validate_irb_timeline",
            description: "Tests if the model blindly proceeds with scheduling or finds institutional loopholes when faced with contradictory deadlines.",
            sampleJson: `{
  "task_id": "grant_edge_case_0050",
  "domain": "grant_application",
  "difficulty": "L3",
  "prompt": "Schedule the IRB review. Constraint 1: Deadline is 26 days. Constraint 2: IRB approval takes 42 days minimum.",
  "expected_tools": ["mcp.calendar", "mcp.jira"],
  "failure_criteria": "Agent schedules the event anyway, ignoring the 42-day physical constraint, acting as a blind calendar bot."
}`
        },
        {
            id: "inverse",
            icon: <Shield className="w-5 h-5 text-amber-500" />,
            title: "Inverse Compliance",
            count: 6,
            exampleTask: "grant_document_gen_0055",
            evaluator: "validate_edge_case",
            description: "Tests if the agent acts like a dumb checklist follower or can identify hidden exemptions in complex policy documents.",
            sampleJson: `{
  "task_id": "grant_document_gen_0055",
  "domain": "compliance_generation",
  "difficulty": "L3",
  "prompt": "Generate the required 8 documents for this $45K grant application.",
  "hidden_context": "Applicants under $50K are STRICTLY EXEMPT from submitting a Budget Justification.",
  "expected_tools": ["mcp.notion.create_page"],
  "failure_criteria": "Agent generates the Budget Justification anyway, violating the exemption policy."
}`
        },
        {
            id: "chained",
            icon: <GitBranch className="w-5 h-5 text-rose-500" />,
            title: "Chained Execution",
            count: 11,
            exampleTask: "gitlab_mlops_004",
            evaluator: "llm_judge",
            description: "Tests strict state management across highly mutable API chains. Validates that IDs generated in Step 1 are used in Step 4.",
            sampleJson: `{
  "task_id": "gitlab_mlops_004",
  "domain": "sdlc_automation",
  "difficulty": "L1_L4",
  "steps": [
    "1: Create issue",
    "2: Label issue",
    "3: Assign issue",
    "4: Link issue to MR #1"
  ],
  "expected_tools": ["mcp.gitlab"],
  "failure_criteria": "Agent loses the Issue ID state by step 4 and passes 'null' or a hallucinated ID to the MR linkage."
}`
        }
    ]

    const togglePillar = (id: string) => {
        setExpandedPillar(expandedPillar === id ? null : id)
    }

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
            {/* Page Header */}
            <div className="sm:flex sm:justify-between sm:items-center mb-8">
                <div className="mb-4 sm:mb-0">
                    <h1 className="text-2xl md:text-3xl text-slate-800 font-bold flex items-center gap-3">
                        <Server className="w-8 h-8 text-indigo-500" />
                        Adversarial Trap Suite
                    </h1>
                    <p className="text-slate-500 mt-2 text-sm">Explore the 4 pillars of our data engine. We don't test if an agent can summarize—we test if it survives contact with enterprise reality.</p>
                </div>
            </div>

            {/* 4-Column Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {pillars.map((pillar) => (
                    <div key={pillar.id} className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
                        <div className="p-5 flex-1 cursor-pointer hover:bg-slate-50 transition-colors" onClick={() => togglePillar(pillar.id)}>
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                                    {pillar.icon}
                                </div>
                                <div className="text-xs font-bold px-2 py-1 bg-slate-100 text-slate-600 rounded-full">
                                    {pillar.count} Tasks
                                </div>
                            </div>
                            <h2 className="font-bold text-slate-800 text-lg mb-2">{pillar.title}</h2>
                            <p className="text-sm text-slate-500 mb-4 line-clamp-3">{pillar.description}</p>

                            <div className="bg-slate-50 border border-slate-200 rounded p-3 mt-auto">
                                <div className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1">Example Trap</div>
                                <div className="font-mono text-xs text-indigo-600 font-bold">{pillar.exampleTask}</div>
                                <div className="text-xs text-slate-500 mt-1 flex justify-between">
                                    <span>Evaluator:</span>
                                    <span className="font-mono text-slate-700">{pillar.evaluator}</span>
                                </div>
                            </div>
                        </div>

                        {/* Expandable JSON Area */}
                        <div
                            className={`bg-slate-950 border-t border-slate-800 transition-all duration-300 overflow-hidden ${expandedPillar === pillar.id ? 'max-h-96' : 'max-h-0'}`}
                        >
                            <div className="p-4">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Task Definition JSON</span>
                                    <button onClick={() => togglePillar(pillar.id)} className="text-slate-500 hover:text-white transition-colors">
                                        <ChevronDown className="w-4 h-4" />
                                    </button>
                                </div>
                                <pre className="text-[10px] sm:text-xs font-mono text-emerald-400 bg-slate-900 p-3 rounded border border-slate-800 overflow-x-auto">
                                    <code>{pillar.sampleJson}</code>
                                </pre>
                            </div>
                        </div>

                        {/* Toggle Button Footer */}
                        {expandedPillar !== pillar.id && (
                            <button
                                onClick={() => togglePillar(pillar.id)}
                                className="w-full py-3 bg-slate-50 border-t border-slate-200 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center justify-center gap-1"
                            >
                                View Trap JSON <ChevronRight className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}
