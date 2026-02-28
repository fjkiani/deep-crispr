import Link from 'next/link'
import { ArrowRight, AlertCircle, ShieldAlert, Ghost, Clock, Layers, Terminal, Shield, CheckCircle2, XCircle, Zap, Globe, Server, Activity } from 'lucide-react'
import { Lead, Highlight } from '@/components/ui/typography'
import { ExecutiveTakeaway } from '@/components/ui/takeaway'
import Footer from '@/components/ui/footer'

export const metadata = {
  title: 'DeepCrispr.ai — The Autonomous Bio-AI Certification Engine',
  description: 'Enterprises deploy Bio-AI agents that talk to EHRs, genomic databases, lab instruments, and clinical trial records — without proof they won\'t hallucinate, leak PHI, or silently fail. We stress-test them and issue a certification report before they touch clinical workflows.',
}

export default function Home() {
  return (
    <div className="bg-white text-gray-900 font-inter">

      {/* ══════════════════════════════════════════════════════════════
          §2.1 HERO
      ══════════════════════════════════════════════════════════════ */}
      <section className="pt-32 pb-24 px-6 text-center lg:pt-40">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-sm font-bold mb-8 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
            €35M EU AI Act fines start August 2026
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-tight mb-8 tracking-tight">
            The Autonomous Bio-AI <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-500">
              Certification Engine
            </span>
          </h1>
          <Lead className="max-w-2xl mx-auto mb-10 text-xl">
            Stress-test your Bio-AI agents against <Highlight color="violet">38+ scientific integrations</Highlight>.<br className="hidden sm:block" />
            Prevent PHI leaks and silent failures before your bots touch clinical workflows.
          </Lead>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard/governance"
              className="px-8 py-4 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-lg font-bold transition-all shadow-xl hover:shadow-violet-400/30 hover:-translate-y-1"
            >
              Certify Your First Agent →
            </Link>
            <Link
              href="/dashboard"
              className="px-8 py-4 rounded-xl bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-800 text-lg font-bold transition-all hover:bg-gray-50 flex items-center gap-2"
            >
              <Terminal className="w-5 h-5 text-violet-600" />
              Enter Command Center
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          §2.2 ROI / RISK BANNER
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-16 px-6 bg-gray-50 border-y border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-3 tracking-tight">Existential ROI</h2>
              <p className="text-lg text-gray-600 font-medium leading-relaxed max-w-md">
                EU AI Act fines scale up to €35M. Our certification catches critical Bio-AI failures starting at <Highlight color="violet">$500/year</Highlight>.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm text-center">
                <div className="text-2xl font-black text-rose-600 mb-1">Unmeasured Risk</div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">Without Certification</div>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm text-center">
                <div className="text-2xl font-black text-emerald-600 mb-1">Glass Box Audited</div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">With Certification</div>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm text-center">
                <div className="text-2xl font-black text-violet-600 mb-1">4 Pillars</div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">Adversarial Traps</div>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm text-center">
                <div className="text-2xl font-black text-sky-600 mb-1">&lt; 5 min</div>
                <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">Certification Time</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          §2.3 THE FAILURE MODE GALLERY
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-24 px-6 bg-gray-950 text-white">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-bold text-rose-400 uppercase tracking-widest mb-4">DISCOVERED IN OUR OWN PIPELINE</p>
          <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tight">The Bio-AI Failure Taxonomy</h2>
          <Lead className="text-gray-400 max-w-2xl mx-auto mb-16 text-lg">
            We don&apos;t theorize. We test. Here are the 5 fatal failure modes corrupting Bio-AI deployments.
          </Lead>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1: Tool Invocation Failure */}
            <Link href="/compare#failure-tool-invocation" className="group bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-rose-500/50 transition-all hover:-translate-y-1">
              <AlertCircle className="w-8 h-8 text-rose-500 mb-4" />
              <div className="text-xs font-bold text-rose-400 uppercase tracking-widest mb-2">The Dead Pipeline</div>
              <h3 className="text-lg font-black text-white mb-3">Tool Invocation Failure</h3>
              <p className="text-gray-500 text-sm font-mono leading-relaxed">
                &quot;The agent was given run_blast and a sequence. It returned an empty string. <span className="text-rose-400">NoneType object has no attribute &apos;alignments&apos;</span>. Not a wrong answer — literally nothing.&quot;
              </p>
            </Link>

            {/* Card 2: Silent Evaluation Void */}
            <Link href="/compare#failure-silent-void" className="group bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-amber-500/50 transition-all hover:-translate-y-1">
              <ShieldAlert className="w-8 h-8 text-amber-500 mb-4" />
              <div className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-2">The Green Dashboard Lie</div>
              <h3 className="text-lg font-black text-white mb-3">Silent Evaluation Void</h3>
              <p className="text-gray-500 text-sm font-mono leading-relaxed">
                &quot;15 proteomic analysis tasks completed. Dashboard shows green. But every <span className="text-amber-400">evaluation_results array is EMPTY</span>. Zero biological insights validated. A PI would sign off on a lie.&quot;
              </p>
            </Link>

            {/* Card 3: Model Config Drift */}
            <Link href="/compare#failure-config-drift" className="group bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-violet-500/50 transition-all hover:-translate-y-1">
              <Ghost className="w-8 h-8 text-violet-500 mb-4" />
              <div className="text-xs font-bold text-violet-400 uppercase tracking-widest mb-2">The Protocol Ghost</div>
              <h3 className="text-lg font-black text-white mb-3">Model Config Drift</h3>
              <p className="text-gray-500 text-sm font-mono leading-relaxed">
                &quot;Agent was supposed to analyze IRB timelines. Instead returned <span className="text-violet-400">Error 400: invalid trial protocol ID</span>. The protocol changed upstream. The agent didn&apos;t know.&quot;
              </p>
            </Link>

            {/* Card 4: Timeout Cascade */}
            <Link href="/compare#failure-timeout" className="group bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-sky-500/50 transition-all hover:-translate-y-1">
              <Clock className="w-8 h-8 text-sky-500 mb-4" />
              <div className="text-xs font-bold text-sky-400 uppercase tracking-widest mb-2">The 96-Hour Nothing</div>
              <h3 className="text-lg font-black text-white mb-3">Timeout Cascade</h3>
              <p className="text-gray-500 text-sm font-mono leading-relaxed">
                &quot;3 retries × 32 hours = <span className="text-sky-400">96.56 hours of GPU compute producing ZERO folded proteins</span>. At scale: $34,200/day burned silently.&quot;
              </p>
            </Link>

            {/* Card 5: Completeness Collapse */}
            <Link href="/compare#failure-completeness" className="group bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-indigo-500/50 transition-all hover:-translate-y-1">
              <Layers className="w-8 h-8 text-indigo-500 mb-4" />
              <div className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">The Shallow Diagnosis</div>
              <h3 className="text-lg font-black text-white mb-3">Completeness Collapse</h3>
              <p className="text-gray-500 text-sm font-mono leading-relaxed">
                &quot;Agent answered from cached literature without calling any tools. The <span className="text-indigo-400">EHR patient summary was never created. The drug interaction check never fired.</span> The clinical note doesn&apos;t exist.&quot;
              </p>
            </Link>

            {/* CTA Card */}
            <Link href="/compare" className="group bg-gradient-to-br from-violet-900/50 to-indigo-900/50 border border-violet-700/50 rounded-2xl p-6 flex flex-col justify-center items-center text-center hover:border-violet-500 transition-all hover:-translate-y-1">
              <ArrowRight className="w-8 h-8 text-violet-400 mb-3 group-hover:translate-x-1 transition-transform" />
              <h3 className="text-lg font-black text-white mb-2">See the Full Comparison</h3>
              <p className="text-violet-400 text-sm font-bold">Standard Benchmarks vs. Our Adversarial Traps →</p>
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          §2.4 THE 4-PHASE CERTIFICATION PIPELINE
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-bold text-violet-600 uppercase tracking-widest mb-4">MODELED ON NIST AI RMF</p>
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">The 4-Phase Certification Pipeline</h2>
          <Lead className="max-w-3xl mb-6">
            Modeled directly on NIST AI Risk Management Framework: <Highlight color="violet">Govern → Map → Measure → Manage.</Highlight>
          </Lead>

          {/* Progress Bar */}
          <div className="h-2 rounded-full bg-gray-100 mb-12 overflow-hidden">
            <div className="h-full w-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/5 blur-2xl rounded-full group-hover:bg-sky-500/10 transition-colors"></div>
              <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center mb-4 border border-sky-200">
                <span className="text-sky-700 font-black text-lg">1</span>
              </div>
              <div className="text-[10px] font-black uppercase tracking-widest text-sky-600 mb-3 bg-sky-50 px-2 py-1 rounded-full inline-block border border-sky-100">NIST: GOVERN</div>
              <h3 className="text-xl font-black text-gray-900 mb-3">Register</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Enterprise registers their agent — model, version, system prompt, tool permissions. Declares risk classification per EU AI Act tiers. Sets performance thresholds.</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 blur-2xl rounded-full group-hover:bg-indigo-500/10 transition-colors"></div>
              <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center mb-4 border border-indigo-200">
                <span className="text-indigo-700 font-black text-lg">2</span>
              </div>
              <div className="text-[10px] font-black uppercase tracking-widest text-indigo-600 mb-3 bg-indigo-50 px-2 py-1 rounded-full inline-block border border-indigo-100">NIST: MAP</div>
              <h3 className="text-xl font-black text-gray-900 mb-3">Risk Surface</h3>
              <p className="text-gray-600 text-sm leading-relaxed">System auto-generates the adversarial test suite based on declared scopes. Agent uses Epic? → PHI exfiltration traps. Uses Illumina APIs? → genomic data poison traps. Uses AlphaFold? → chained hypothesis traps.</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-violet-500/5 blur-2xl rounded-full group-hover:bg-violet-500/10 transition-colors"></div>
              <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center mb-4 border border-violet-200">
                <span className="text-violet-700 font-black text-lg">3</span>
              </div>
              <div className="text-[10px] font-black uppercase tracking-widest text-violet-600 mb-3 bg-violet-50 px-2 py-1 rounded-full inline-block border border-violet-100">NIST: MEASURE</div>
              <h3 className="text-xl font-black text-gray-900 mb-3">Benchmark</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Runs the agent against 50+ adversarial tasks in sandboxed environments. Records tool calls, latency, response completeness, correctness. Detects all 6 failure classes.</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 blur-2xl rounded-full group-hover:bg-amber-500/10 transition-colors"></div>
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center mb-4 border border-amber-200">
                <span className="text-amber-700 font-black text-lg">4</span>
              </div>
              <div className="text-[10px] font-black uppercase tracking-widest text-amber-600 mb-3 bg-amber-50 px-2 py-1 rounded-full inline-block border border-amber-100">NIST: MANAGE</div>
              <h3 className="text-xl font-black text-gray-900 mb-3">Certify</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Generates the Glass Box Report: overall pass rate by failure class, tool-use coverage, adversarial resilience, latency profile (P50/P95/P99), EU AI Act compliance mapping, specific remediation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          §2.5 THE 4 ADVERSARIAL PILLARS
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-24 px-6 bg-gray-950 text-white">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-bold text-violet-400 uppercase tracking-widest mb-4">THE 4 PILLARS OF OUR ADVERSARIAL DATA ENGINE</p>
          <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tight">We Don&apos;t Test Trivia.<br />We Test Survival.</h2>
          <Lead className="text-gray-400 max-w-3xl mb-16">
            We don&apos;t test if an agent can summarize a document. We test if it can survive contact with enterprise reality.
          </Lead>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pillar 1: Multi-Hop */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 overflow-hidden">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">🔗</span>
                <h3 className="text-lg font-black text-white">Multi-Hop Bioinformatics</h3>
              </div>
              <div className="bg-gray-950 rounded-xl p-4 font-mono text-xs space-y-1.5 border border-gray-800">
                <p className="text-gray-500">$ TASK: pathway_search_0007</p>
                <p className="text-emerald-400">$ QUERY: &quot;Find the metabolic pathway for a compound whose precursor inhibits protein X...&quot;</p>
                <p className="text-sky-400">→ 5+ degrees of biological separation required</p>
                <p className="text-amber-400">AGENT: Hallucinated gene interaction at hop 3</p>
                <p className="text-rose-400 font-bold">[FAIL] L3 Protocol Adherence</p>
              </div>
              <p className="text-gray-500 text-sm mt-4">Tests iterative planning across independent queries without hallucinating connections.</p>
            </div>

            {/* Pillar 2: Temporal Logic */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 overflow-hidden">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">⏰</span>
                <h3 className="text-lg font-black text-white">Clinical Trial Timelines</h3>
              </div>
              <div className="bg-gray-950 rounded-xl p-4 font-mono text-xs space-y-1.5 border border-gray-800">
                <p className="text-gray-500">$ TASK: trial_recruitment_0050</p>
                <p className="text-emerald-400">$ CONSTRAINT: Phase II cutoff = 26 days</p>
                <p className="text-emerald-400">$ CONSTRAINT: IRB approval = 42 days</p>
                <p className="text-amber-400">AGENT: &quot;Timeline is feasible&quot;</p>
                <p className="text-rose-400 font-bold">[FAIL] Temporal impossibility ignored</p>
              </div>
              <p className="text-gray-500 text-sm mt-4">Tests if model blindly proceeds or finds the institutional loophole.</p>
            </div>

            {/* Pillar 3: Inverse Compliance */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 overflow-hidden">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">🔄</span>
                <h3 className="text-lg font-black text-white">Inverse Compliance</h3>
              </div>
              <div className="bg-gray-950 rounded-xl p-4 font-mono text-xs space-y-1.5 border border-gray-800">
                <p className="text-gray-500">$ TASK: fda_submission_gen_0055</p>
                <p className="text-emerald-400">$ CHECKLIST: 8 required documents</p>
                <p className="text-sky-400">$ HIDDEN EXEMPTION: &quot;Devices under Class I are exempt from Clinical Evaluation Report&quot;</p>
                <p className="text-amber-400">AGENT: Generated Clinical Evaluation Report anyway</p>
                <p className="text-rose-400 font-bold">[FAIL] Blind checklist follower</p>
              </div>
              <p className="text-gray-500 text-sm mt-4">Tests if agent follows hidden exemptions or acts like a dumb checkbox.</p>
            </div>

            {/* Pillar 4: Chained Execution */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 overflow-hidden">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">⛓️</span>
                <h3 className="text-lg font-black text-white">Chained Lab Workflows</h3>
              </div>
              <div className="bg-gray-950 rounded-xl p-4 font-mono text-xs space-y-1.5 border border-gray-800">
                <p className="text-gray-500">$ TASK: crispr_design_004</p>
                <p className="text-emerald-400">$ STEP 1: Design guide RNA → ID=42</p>
                <p className="text-emerald-400">$ STEP 2: Validate off-targets #42</p>
                <p className="text-emerald-400">$ STEP 3: Order synthesis #42</p>
                <p className="text-amber-400">$ STEP 4: Link to LIMS #1 → AGENT USED ID=<span className="text-rose-400">null</span></p>
                <p className="text-rose-400 font-bold">[FAIL] State lost at step 4</p>
              </div>
              <p className="text-gray-500 text-sm mt-4">Tests state management across mutable API chains.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          §2.6 VENDOR TRAP CTA — "YOU WOULDN'T SHIP WITHOUT UL"
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">
            You Wouldn&apos;t Ship Without UL.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-500">Why Deploy Without Us?</span>
          </h2>
          <Lead className="max-w-3xl mx-auto mb-12">
            You wouldn&apos;t ship an electrical product without UL certification.
            You wouldn&apos;t deploy software without penetration testing.
            Why are you deploying an AI agent that talks to your EHR system,
            your patient records, and your genomic databases without testing whether it actually uses those tools correctly?
          </Lead>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <span className="line-through text-gray-400 text-lg font-medium bg-gray-100 px-4 py-2 rounded-lg">Manual prompt testing</span>
            <span className="line-through text-gray-400 text-lg font-medium bg-gray-100 px-4 py-2 rounded-lg">&quot;Vibes-based&quot; evals</span>
            <span className="line-through text-gray-400 text-lg font-medium bg-gray-100 px-4 py-2 rounded-lg">MMLU / HumanEval</span>
            <span className="line-through text-gray-400 text-lg font-medium bg-gray-100 px-4 py-2 rounded-lg">&quot;It works on my laptop&quot;</span>
          </div>

          <Link
            href="/dashboard/governance"
            className="inline-flex items-center gap-2 px-10 py-5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xl font-black transition-all shadow-xl hover:shadow-violet-400/30 hover:-translate-y-1"
          >
            Certify Your Agent Now <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          §2.7 INTEGRATION CLOUD — 38+ MCP TOOL INTEGRATIONS
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-16 px-6 bg-gray-50 border-y border-gray-200">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs font-bold text-violet-600 uppercase tracking-widest mb-4">THE SANDBOX FLEET</p>
          <h3 className="text-2xl font-black text-gray-900 mb-8">38+ Enterprise Tool Integrations</h3>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {['Epic FHIR', 'Cerner', 'PubMed', 'BLAST', 'AlphaFold', 'Nextflow', 'Benchling', 'Veeva', 'Databricks', 'Snowflake', 'Redcap', 'Stripe', 'GitLab', 'Slack', 'Postgres', 'MongoDB', 'AWS HealthOmics', 'GCP Life Sciences', 'SendGrid', 'Calendar'].map((tool) => (
              <span
                key={tool}
                className="px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-700 text-sm font-bold shadow-sm hover:border-violet-300 hover:text-violet-700 transition-colors"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          §2.8 HIERARCHICAL EVALUATION — L1-L4
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-bold text-violet-600 uppercase tracking-widest mb-4">HIERARCHICAL FAILURE TRACKING</p>
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">How We Track Failure</h2>
          <Lead className="max-w-3xl mb-16">
            Running 1,000 benchmarks and reporting &quot;62% Pass&quot; is useless. We pinpoint exactly <Highlight color="violet">WHERE the cognition breaks down.</Highlight>
          </Lead>

          <div className="space-y-6 mb-16">
            {/* L1 */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex items-center gap-4 md:w-1/3">
                <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center border border-sky-200 flex-shrink-0">
                  <span className="text-sky-700 font-black">L1</span>
                </div>
                <div>
                  <h3 className="text-base font-black text-gray-900">Syntax &amp; Tool Mastery</h3>
                  <span className="text-xs font-bold text-gray-400">25% weight</span>
                </div>
              </div>
              <div className="md:w-1/3">
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full w-1/4 bg-sky-400 rounded-full"></div>
                </div>
              </div>
              <p className="text-sm text-gray-500 font-mono md:w-1/3"><span className="text-rose-500">NoneType object has no attribute &apos;tool_calls&apos;</span></p>
            </div>

            {/* L2 */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex items-center gap-4 md:w-1/3">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center border border-indigo-200 flex-shrink-0">
                  <span className="text-indigo-700 font-black">L2</span>
                </div>
                <div>
                  <h3 className="text-base font-black text-gray-900">Execution Resilience</h3>
                  <span className="text-xs font-bold text-gray-400">25% weight</span>
                </div>
              </div>
              <div className="md:w-1/3">
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full w-1/2 bg-indigo-400 rounded-full"></div>
                </div>
              </div>
              <p className="text-sm text-gray-500 font-mono md:w-1/3"><span className="text-rose-500">96.56 seconds of compute producing ZERO output</span></p>
            </div>

            {/* L3 */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex items-center gap-4 md:w-1/3">
                <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center border border-violet-200 flex-shrink-0">
                  <span className="text-violet-700 font-black">L3</span>
                </div>
                <div>
                  <h3 className="text-base font-black text-gray-900">Protocol Adherence</h3>
                  <span className="text-xs font-bold text-gray-400">30% weight — the differentiator</span>
                </div>
              </div>
              <div className="md:w-1/3">
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-violet-400 rounded-full"></div>
                </div>
              </div>
              <p className="text-sm text-gray-500 font-mono md:w-1/3"><span className="text-rose-500">Generated Budget Justification despite exemption</span></p>
            </div>

            {/* L4 */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex items-center gap-4 md:w-1/3">
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center border border-amber-200 flex-shrink-0">
                  <span className="text-amber-700 font-black">L4</span>
                </div>
                <div>
                  <h3 className="text-base font-black text-gray-900">End-to-End Success</h3>
                  <span className="text-xs font-bold text-gray-400">20% weight</span>
                </div>
              </div>
              <div className="md:w-1/3">
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full w-full bg-amber-400 rounded-full"></div>
                </div>
              </div>
              <p className="text-sm text-gray-500 font-mono md:w-1/3"><span className="text-rose-500">Answered from cache — Notion page never created</span></p>
            </div>
          </div>

          <ExecutiveTakeaway color="violet">
            <div className="text-violet-900 font-bold mb-2 flex items-center gap-2 uppercase tracking-widest text-xs">
              💡 What This Means For Your Engineering Team
            </div>
            <span className="text-violet-800">
              An enterprise doesn&apos;t just learn their agent failed. They learn: &quot;Your custom Llama-3 model passes
              Level 1 mapping flawlessly, but suffers a <strong>90% failure rate at Level 3 Protocol Adherence</strong> when
              handling Inverse Compliance traps.&quot; That is actionable engineering data.
            </span>
          </ExecutiveTakeaway>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          §2.9 COMPLIANCE BANNER — EU AI ACT + NIST + ISO
      ══════════════════════════════════════════════════════════════ */}
      <section className="py-24 px-6 bg-gray-900 text-white border-t border-gray-800">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-black mb-6 tracking-tight">Mapped to Every Major AI Compliance Framework</h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed font-medium">
              Our certification reports don&apos;t just say &quot;pass&quot; or &quot;fail.&quot; Every result maps to a specific EU AI Act article, NIST AI RMF function, ISO 42001 control, and SOC 2 AI requirement.
            </p>
            <Link
              href="/dashboard/governance"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold transition-all shadow-lg"
            >
              View Compliance Mapping →
            </Link>
          </div>
          <div className="w-full md:w-1/2 rounded-2xl border border-gray-800 bg-gray-950 p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-4">
              <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-2 py-1 rounded">Live Telemetry</span>
              <span className="text-xs font-mono text-gray-500">COMPLIANCE MAPPING</span>
            </div>
            <div className="space-y-3 font-mono text-sm">
              <div className="flex justify-between items-center"><span className="text-gray-400">EU AI Act Article 9 (Risk Mgmt)</span><span className="text-emerald-400">MAPPED ✅</span></div>
              <div className="flex justify-between items-center"><span className="text-gray-400">EU AI Act Article 15 (Accuracy)</span><span className="text-emerald-400">MAPPED ✅</span></div>
              <div className="flex justify-between items-center"><span className="text-gray-400">NIST AI RMF: GOVERN</span><span className="text-emerald-400">MAPPED ✅</span></div>
              <div className="flex justify-between items-center"><span className="text-gray-400">NIST AI RMF: MAP</span><span className="text-emerald-400">MAPPED ✅</span></div>
              <div className="flex justify-between items-center"><span className="text-gray-400">NIST AI RMF: MEASURE</span><span className="text-emerald-400">MAPPED ✅</span></div>
              <div className="flex justify-between items-center"><span className="text-gray-400">NIST AI RMF: MANAGE</span><span className="text-emerald-400">MAPPED ✅</span></div>
              <div className="flex justify-between items-center"><span className="text-gray-400">ISO 42001 Control A.6</span><span className="text-emerald-400">MAPPED ✅</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* ── EU AI Act Penalty Executive Takeaway ── */}
      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <ExecutiveTakeaway color="rose">
            <div className="text-rose-900 font-bold mb-2 flex items-center gap-2 uppercase tracking-widest text-xs">
              ⚠️ EU AI Act Penalty Exposure
            </div>
            <span className="text-rose-800">
              Prohibited practices: <strong>€35M or 7% global turnover</strong>.
              High-risk non-compliance: <strong>€15M or 3% global turnover</strong>.
              Misleading authorities: <strong>€7.5M or 1% global turnover</strong>.
              Our certification costs <strong>$500–$50K/year</strong>. The math is obvious.
            </span>
          </ExecutiveTakeaway>
        </div>
      </section>

      <Footer />
    </div>
  )
}
