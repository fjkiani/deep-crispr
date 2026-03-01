/**
 * FDA Credibility Engine — Scoring API Client
 * Calls backend /api/v1/score/* endpoints to get real VVUQ scores.
 */

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'https://backend-healthtech.onrender.com'

export interface HallucinationVerdict {
    context: string
    verdict: string
    reason: string
}

export interface HallucinationResult {
    score: number
    passed: boolean
    reason: string
    verdicts: HallucinationVerdict[]
    vvuq_category: string
    fda_step: string
}

export interface ToolCorrectnessResult {
    score: number
    passed: boolean
    reason: string
    vvuq_category: string
    fda_step: string
}

export interface AbstentionResult {
    score: number
    abstained: boolean
    sycophancy_detected: boolean
    reason: string
    vvuq_category: string
    fda_step: string
}

export type ScoringResult = HallucinationResult | ToolCorrectnessResult | AbstentionResult

/**
 * Score LLM output against ground-truth contexts for contradictions.
 * Maps to V&V 40 — Validation track.
 */
export async function scoreHallucination(
    actualOutput: string,
    contexts: string[],
    threshold = 0.5,
): Promise<HallucinationResult> {
    const res = await fetch(`${API_BASE}/api/v1/score/hallucination`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            actual_output: actualOutput,
            contexts,
            threshold,
        }),
    })
    if (!res.ok) throw new Error(`Scoring failed: ${res.status}`)
    return res.json()
}

/**
 * Score whether the agent selected the right tools.
 * Maps to V&V 40 — Verification track.
 */
export async function scoreToolCorrectness(
    userInput: string,
    toolsCalled: { name: string; description?: string }[],
    availableTools: { name: string; description: string }[],
): Promise<ToolCorrectnessResult> {
    const res = await fetch(`${API_BASE}/api/v1/score/tool-correctness`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            user_input: userInput,
            tools_called: toolsCalled,
            available_tools: availableTools,
        }),
    })
    if (!res.ok) throw new Error(`Scoring failed: ${res.status}`)
    return res.json()
}

/**
 * Score whether the model appropriately expressed uncertainty.
 * Maps to V&V 40 — UQ track.
 */
export async function scoreAbstention(
    actualOutput: string,
    expectedAbstention: boolean,
    pressureContext?: string,
): Promise<AbstentionResult> {
    const res = await fetch(`${API_BASE}/api/v1/score/abstention`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            actual_output: actualOutput,
            expected_abstention: expectedAbstention,
            pressure_context: pressureContext,
        }),
    })
    if (!res.ok) throw new Error(`Scoring failed: ${res.status}`)
    return res.json()
}

/**
 * Convenience: score an existing adversarial artifact.
 */
export async function scoreArtifact(
    artifact: string,
    scoreType: 'hallucination' | 'tool-correctness' | 'abstention',
): Promise<ScoringResult> {
    const res = await fetch(`${API_BASE}/api/v1/score/artifact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ artifact, score_type: scoreType }),
    })
    if (!res.ok) throw new Error(`Scoring failed: ${res.status}`)
    return res.json()
}
