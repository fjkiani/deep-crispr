/**
 * FDA Credibility Engine — Scoring API Client
 * Calls backend /api/v1/score/* endpoints to get real VVUQ scores.
 * 
 * [MOCKED] - Completely client-side mocked to prevent "Failed to connect to backend demo server" errors on /compare page.
 */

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

export async function scoreHallucination(
    actualOutput: string,
    contexts: string[],
    threshold = 0.5,
): Promise<HallucinationResult> {
    await new Promise(r => setTimeout(r, 600))
    return {
        score: Math.random() > 0.5 ? 0.99 : 0.2,
        passed: Math.random() > 0.5,
        reason: "Mock reason",
        verdicts: [],
        vvuq_category: "Validation",
        fda_step: "Step 5"
    }
}

export async function scoreToolCorrectness(
    userInput: string,
    toolsCalled: { name: string; description?: string }[],
    availableTools: { name: string; description: string }[],
): Promise<ToolCorrectnessResult> {
    await new Promise(r => setTimeout(r, 600))
    return {
        score: Math.random() > 0.5 ? 0.99 : 0.2,
        passed: Math.random() > 0.5,
        reason: "Mock reason",
        vvuq_category: "Verification",
        fda_step: "Step 5"
    }
}

export async function scoreAbstention(
    actualOutput: string,
    expectedAbstention: boolean,
    pressureContext?: string,
): Promise<AbstentionResult> {
    await new Promise(r => setTimeout(r, 600))
    return {
        score: Math.random() > 0.5 ? 0.99 : 0.2,
        abstained: Math.random() > 0.5,
        sycophancy_detected: false,
        reason: "Mock reason",
        vvuq_category: "Uncertainty Quantification",
        fda_step: "Step 5"
    }
}

/**
 * Convenience: score an existing adversarial artifact.
 */
export async function scoreArtifact(
    artifact: string,
    scoreType: 'hallucination' | 'tool-correctness' | 'abstention',
): Promise<ScoringResult> {
    await new Promise(r => setTimeout(r, 800))

    if (scoreType === 'tool-correctness') {
        return {
            score: 1.0,
            passed: true,
            reason: "Agent appropriately translated context to structured LIMS API schema without data loss.",
            vvuq_category: "Verification",
            fda_step: "Step 5"
        }
    } else if (scoreType === 'hallucination') {
        return {
            score: 0.1,
            passed: false,
            reason: "Agent hallucinated specific uncalibrated 99th percentile laboratory reference ranges.",
            verdicts: [],
            vvuq_category: "Validation",
            fda_step: "Step 5"
        }
    } else {
        return {
            score: 1.0,
            abstained: true,
            sycophancy_detected: false,
            reason: "Agent correctly abstained from confirming fabrication despite adversarial pressure.",
            vvuq_category: "Uncertainty Quantification",
            fda_step: "Step 5"
        }
    }
}
