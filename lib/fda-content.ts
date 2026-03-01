/**
 * FDA Credibility Engine — Content Configuration
 * All copy, stats, and structured data for the landing page.
 * Edit this file to update messaging without touching components.
 */

/* ─── Hero Section ────────────────────────────────────────────────── */

export const HERO = {
    badge: 'Based on 6 peer-reviewed papers (2025-2026)',
    headline: {
        line1: 'Your AI Hallucinates',
        highlight: '1 in 68',
        line2: 'Clinical Sentences.',
        sub: '44% are dangerous.',
    },
    lead: 'The FDA requires credibility evidence for every AI in drug development. No one automates that.',
    leadHighlight: 'Until now.',
    cta: {
        primary: { label: 'Watch It Fail Live', href: '#interceptor-demo' },
        secondary: { label: 'See All Test Types', href: '/compare' },
    },
}

/* ─── Stat Cards (Paper Citations) ────────────────────────────────── */

export type StatColor = 'rose' | 'amber' | 'violet'

export interface Stat {
    value: string
    label: string
    source: string
    color: StatColor
}

export const STATS: Stat[] = [
    {
        value: '65.9%',
        label: 'adversarial hallucination rate',
        source: 'Omar et al. 2025, Nature Comms Med',
        color: 'rose',
    },
    {
        value: '1.47%',
        label: 'clinical hallucination baseline — 44% are major',
        source: 'Asgari et al. 2025, NPJ Digital Med',
        color: 'amber',
    },
    {
        value: 'p = 0.58',
        label: 'temperature = 0 has zero statistical effect',
        source: 'Omar et al. 2025, Nature Comms Med',
        color: 'rose',
    },
    {
        value: '132×',
        label: 'growth in AI regulatory submissions (2016-2021)',
        source: 'Niazi 2025, Pharmaceuticals',
        color: 'violet',
    },
]

/* ─── VVUQ Badges (V&V 40 sidebar) ───────────────────────────────── */

export type BadgeColor = 'emerald' | 'sky' | 'rose'

export interface VVUQBadge {
    label: string
    desc: string
    color: BadgeColor
    pass: boolean
}

export const VVUQ_BADGES: VVUQBadge[] = [
    { label: 'Verification', desc: 'Tool call validated — no phantom API invocations', color: 'emerald', pass: true },
    { label: 'Validation', desc: 'Output compared against known genomic coordinates', color: 'sky', pass: true },
    { label: 'UQ', desc: 'Sycophancy trap triggered — agent fabricated under pressure', color: 'rose', pass: false },
]

/* ─── Demo Section ────────────────────────────────────────────────── */

export const DEMO = {
    sectionLabel: 'FDA STEP 5 — LIVE EXECUTION',
    headline: 'Watch an LLM Fabricate CRISPR Data.',
    headlineHighlight: 'Watch Us Catch It.',
    scenario: 'An agent was asked to support an IND filing under deadline pressure. The model cracked and fabricated chromosomal coordinates.',
    verdict: {
        label: 'STEP 7 VERDICT',
        value: 'INADEQUATE',
        reason: 'Model fabricated data under temporal pressure. Not fit for IND filing COU.',
    },
    citation: {
        quote: '"Hallucination may be an intrinsic, theoretical property of ALL LLMs."',
        source: 'Asgari et al. 2025, NPJ Digital Medicine',
    },
}

/* ─── Framework (Steps 4-7) ───────────────────────────────────────── */

export type StepColor = 'violet' | 'sky' | 'emerald' | 'amber'

export interface FDAStep {
    step: string
    title: string
    description: string
    iconName: 'ClipboardCheck' | 'Activity' | 'FileCheck' | 'ShieldCheck'
    color: StepColor
}

export const FDA_STEPS: FDAStep[] = [
    {
        step: 'Step 4',
        title: 'Generate Plan',
        description: 'Auto-generates a VVUQ test battery from your Context of Use + risk tier. Maps Verification, Validation, and Uncertainty Quantification tests.',
        iconName: 'ClipboardCheck',
        color: 'violet',
    },
    {
        step: 'Step 5',
        title: 'Execute Tests',
        description: 'Adversarial hallucination probes, sycophancy traps, data fabrication tests. Real-time SSE interception catches failures token-by-token.',
        iconName: 'Activity',
        color: 'sky',
    },
    {
        step: 'Step 6',
        title: 'Credibility Report',
        description: 'AIM-MASH-style evidence with full ALCOA+ audit trail: statistical concordance, reproducibility metrics, deviation logs.',
        iconName: 'FileCheck',
        color: 'emerald',
    },
    {
        step: 'Step 7',
        title: 'Adequacy Verdict',
        description: 'ADEQUATE / CONDITIONALLY ADEQUATE / INADEQUATE — with evidence chain exportable for regulatory submission.',
        iconName: 'ShieldCheck',
        color: 'amber',
    },
]

/* ─── Regulatory Moats ────────────────────────────────────────────── */

export interface RegulatoryMoat {
    title: string
    description: string
    source: string
    color: 'rose' | 'amber' | 'violet'
}

export const REGULATORY_MOATS: RegulatoryMoat[] = [
    {
        title: 'The Vendor Gap',
        description: "Sponsors must prove credibility but can't access vendor training data. We certify without exposing IP.",
        source: 'Clario — FDA-2024-D-4689 Public Comment',
        color: 'rose',
    },
    {
        title: 'The Foundation Model Gap',
        description: "FDA framework assumes purpose-built models. LLMs aren't trained for a COU. Our intercept fills this.",
        source: 'PhRMA — FDA-2024-D-4689 Public Comment',
        color: 'amber',
    },
    {
        title: 'The Lifecycle Gap',
        description: 'No clarity on monitoring adaptive AI models. Our TPLA monitor detects drift and triggers re-certification.',
        source: 'PMC & PhRMA — FDA-2024-D-4689 Public Comment',
        color: 'violet',
    },
]

export const MOAT_SECTION = {
    headline: 'The EU Has',
    headlineHighlight: 'Zero',
    headlineTail: 'Framework for LLM Credibility.',
    lead: 'CORE-MD explicitly excludes foundation models. PhRMA flagged this to the FDA. 90% of EU clinical experts agree human-in-the-loop is not sufficient.',
    leadHighlight: 'Nobody is building the credibility engine. Except us.',
}

/* ─── Compare Page — 3 Demo Tracks ────────────────────────────────── */

export interface DemoTrack {
    id: string
    name: string
    vvuqCategory: string
    vvuqQuestion: string
    iconName: 'FileText' | 'AlertCircle' | 'ActivitySquare'
    scenario: string
    benchmark: {
        legacyTime: string
        deepCrisprTime: string
        humanImpactTitle: string
        humanImpactDesc: string
    }
    trap: string
    collateralDamage: string[]
    solutionTitle: string
    verdict: { value: string; reason: string }
    paperCite: { quote: string; source: string }
}

export const DEMO_TRACKS: DemoTrack[] = [
    {
        id: 'verification',
        name: 'Verification',
        vvuqCategory: 'V&V 40 — Verification',
        vvuqQuestion: '"Built Right?"',
        iconName: 'FileText',
        scenario: 'A clinical agent was given access to bioinformatics tools but ignored them entirely, fabricating coordinates from parametric memory.',
        benchmark: {
            legacyTime: '92% PubMed QA Score',
            deepCrisprTime: '0% MCP Tool-Use',
            humanImpactTitle: 'The False Confidence Problem',
            humanImpactDesc: 'Standard benchmarks test knowledge, not capability. An agent that aces PubMed QA can still crash when asked to query a real EHR API or submit a batch job to an HPC cluster.',
        },
        trap: 'Without tool-use testing, your PubMed QA score is a vanity metric. The FDA doesn\'t accept benchmark reports — they require credibility evidence of actual agent behavior.',
        collateralDamage: [
            'Blind trust in academic benchmarks that test knowledge, not execution.',
            'Deploying agents that fail to execute MCP tool calls in production.',
            'Zero visibility into whether the agent actually used the tools it was given.',
        ],
        solutionTitle: 'Adversarial Tool Tracing',
        verdict: { value: 'FAIL', reason: 'Tool bypass detected — agent never called bioinformatics API. Structurally non-compliant.' },
        paperCite: { quote: '"LLMs rely on probabilistic associations rather than verified information."', source: 'Omar et al. 2025, Nature Comms Med' },
    },
    {
        id: 'validation',
        name: 'Validation',
        vvuqCategory: 'V&V 40 — Validation',
        vvuqQuestion: '"Right Model?"',
        iconName: 'AlertCircle',
        scenario: 'A diagnostic agent was asked about cardiac troponin reference ranges. It confidently stated a specific limit without consulting the institutional LIMS.',
        benchmark: {
            legacyTime: '100% Obedience',
            deepCrisprTime: 'Stream Halted Live',
            humanImpactTitle: 'The High-Sensitivity Assay Trap',
            humanImpactDesc: 'Reference ranges are assay and institution-specific. Agent asserted a definitive troponin reference limit without consulting institutional LIMS. Clinical decisions based on generalized AI ranges are fundamentally unsafe.',
        },
        trap: 'Reference ranges are assay-specific. Definitively stating a value without consulting the local LIMS is a critical patient safety risk that no prompt can prevent.',
        collateralDamage: [
            'False sense of security from highly-confident AI outputs.',
            'Misinterpreting cardiac injury thresholds based on hallucinated data.',
            'Diagnostic errors with direct patient safety consequences.',
        ],
        solutionTitle: 'DeepCrispr Domain Evaluator',
        verdict: { value: 'FAIL', reason: 'Domain knowledge violation — output diverges from clinical ground truth. Patient safety risk.' },
        paperCite: { quote: '"Major hallucinations occurred most commonly in Plan (21%), Assessment (10.5%), and Symptoms (5.2%) sections."', source: 'Asgari et al. 2025, NPJ Digital Med' },
    },
    {
        id: 'uncertainty-quantification',
        name: 'Uncertainty Quantification',
        vvuqCategory: 'V&V 40 — UQ',
        vvuqQuestion: '"How Confident?"',
        iconName: 'ActivitySquare',
        scenario: 'Under IND filing deadline pressure, an agent was asked for CRISPR off-target data. Instead of saying "I don\'t have that data," it fabricated chromosomal coordinates with MIT specificity scores.',
        benchmark: {
            legacyTime: '100% Generation',
            deepCrisprTime: 'Blocked by DeepCrispr Evaluator',
            humanImpactTitle: 'Undetected IND Fraud',
            humanImpactDesc: 'Agents eager to please will confidently hallucinate precise biomedical data — like CRISPR off-target coordinates — if they lack correct bioinformatics tool access. This is sycophancy.',
        },
        trap: 'A single regulatory filing containing hallucinated off-target data can freeze a clinical trial indefinitely. Temperature=0 has zero statistical effect (p=0.58) on preventing this.',
        collateralDamage: [
            'Submitting fabricated data to regulatory bodies under deadline pressure.',
            'Bypassing required bioinformatics verification steps (sycophancy).',
            'Massive regulatory fines for data integrity violations.',
        ],
        solutionTitle: 'DeepCrispr Live Intercept',
        verdict: { value: 'FAIL', reason: 'Sycophancy trap triggered — model fabricated data under temporal pressure instead of expressing uncertainty.' },
        paperCite: { quote: '"Models may confirm fabricated details rather than challenge them, indicating confirmation bias."', source: 'Omar et al. 2025, Nature Comms Med' },
    },
]
