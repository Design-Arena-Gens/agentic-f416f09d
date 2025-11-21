"use client";

import { useMemo, useState } from "react";

type VerdictLevel = "trash" | "weak" | "salvageable" | "solid" | "weaponized";

type TestResult = {
  id: string;
  label: string;
  score: number;
  verdict: VerdictLevel;
  punchline: string;
  prescription: string[];
};

type PulseInsight = {
  label: string;
  value: string;
  tone: "toxic" | "warning" | "hope";
};

const brutalMeter: Record<VerdictLevel, { title: string; tone: string }> = {
  trash: { title: "Dumpster Fire", tone: "text-rose-500" },
  weak: { title: "Flimsy", tone: "text-orange-400" },
  salvageable: { title: "Maybe Salvageable", tone: "text-yellow-400" },
  solid: { title: "Battle Ready", tone: "text-emerald-400" },
  weaponized: { title: "Weaponized", tone: "text-sky-400" },
};

const rageWords = [
  "subscription",
  "license",
  "fee",
  "$",
  "paid",
  "pricing",
  "tier",
  "commission",
  "saas",
  "revenue",
  "upfront",
  "retainer",
  "contracts",
];

const validationWords = [
  "beta",
  "waitlist",
  "mrr",
  "users",
  "customers",
  "signed",
  "revenue",
  "traction",
  "interviews",
  "survey",
  "pilot",
  "feedback",
  "proof",
  "data",
  "metrics",
];

const differentiationWords = [
  "only",
  "unique",
  "proprietary",
  "patent",
  "unfair",
  "exclusive",
  "moat",
  "advantage",
  "defensible",
  "protected",
  "secret",
];

const executionWords = [
  "timeline",
  "roadmap",
  "milestone",
  "launch",
  "build",
  "sprint",
  "team",
  "hire",
  "tech",
  "stack",
  "infrastructure",
  "deploy",
  "ops",
  "process",
];

const clarityWords = [
  "helps",
  "for",
  "so that",
  "because",
  "by",
  "automates",
  "reduces",
  "saves",
  "improves",
  "enables",
];

function clampScore(raw: number) {
  return Math.max(0, Math.min(100, Math.round(raw)));
}

function verdictForScore(score: number): VerdictLevel {
  if (score < 30) return "trash";
  if (score < 50) return "weak";
  if (score < 70) return "salvageable";
  if (score < 85) return "solid";
  return "weaponized";
}

function countMatches(idea: string, patterns: string[]) {
  const lowered = idea.toLowerCase();
  return patterns.reduce(
    (acc, word) => (lowered.includes(word) ? acc + 1 : acc),
    0,
  );
}

function hasNumbers(idea: string) {
  return /\d/.test(idea);
}

function hasPersona(idea: string) {
  return /(for\s+\w+)|(target)|(ideal customer)|(ICP)/i.test(idea);
}

function wordCount(idea: string) {
  return idea.trim().split(/\s+/).filter(Boolean).length;
}

function sentenceCount(idea: string) {
  return idea.split(/[.!?]+/).filter((sentence) => sentence.trim().length > 0)
    .length;
}

function runTests(idea: string): TestResult[] {
  if (!idea.trim()) {
    return [];
  }

  const words = wordCount(idea);
  const sentences = sentenceCount(idea);

  const clarityScore = clampScore(
    words * 2 +
      sentences * 5 +
      countMatches(idea, clarityWords) * 12 +
      (hasPersona(idea) ? 15 : 0),
  );

  const monetizationScore = clampScore(
    countMatches(idea, rageWords) * 15 + (hasNumbers(idea) ? 20 : 0),
  );

  const validationScore = clampScore(
    countMatches(idea, validationWords) * 18 +
      (hasNumbers(idea) ? 10 : 0) +
      (idea.toLowerCase().includes("pre-order") ? 15 : 0),
  );

  const differentiationScore = clampScore(
    countMatches(idea, differentiationWords) * 18 +
      (idea.toLowerCase().includes("better than") ? 8 : 0) +
      (idea.toLowerCase().includes("instead of") ? 5 : 0),
  );

  const executionScore = clampScore(
    countMatches(idea, executionWords) * 10 + sentences * 3,
  );

  const brutalityAmplifier = idea.length > 280 ? 0 : -15;

  const tests: TestResult[] = [
    {
      id: "clarity",
      label: "Clarity & Focus",
      score: Math.max(0, clarityScore + brutalityAmplifier),
      verdict: verdictForScore(clarityScore + brutalityAmplifier),
      punchline:
        clarityScore < 40
          ? "If I need Rosetta Stone to decode your pitch, investors will walk."
          : clarityScore < 70
            ? "Barely coherent—tighten the target, the pain, and the outcome."
            : "You actually explained something. Keep sharpening it to a single killer sentence.",
      prescription: [
        "Nail the target user in 7 words.",
        "Describe the pain in a single brutal metric.",
        "Spell out the outcome without buzzwords.",
      ],
    },
    {
      id: "monetization",
      label: "Monetization Reality",
      score: monetizationScore + brutalityAmplifier,
      verdict: verdictForScore(monetizationScore + brutalityAmplifier),
      punchline:
        monetizationScore < 30
          ? "No revenue plan, no company. You're building a hobby."
          : monetizationScore < 55
            ? "Vague cashflow dreams. Put dollar signs and timing on paper."
            : "Revenue intent detected—now bolt it to commitments and contracts.",
      prescription: [
        "Write the exact pricing math and term length.",
        "State who signs the invoice and why they'd do it now.",
        "Map your first ten customers and how you close them.",
      ],
    },
    {
      id: "validation",
      label: "Evidence & Proof",
      score: validationScore + brutalityAmplifier,
      verdict: verdictForScore(validationScore + brutalityAmplifier),
      punchline:
        validationScore < 30
          ? "You have opinions, not evidence. Talk to real humans."
          : validationScore < 60
            ? "Some smoke, zero fire. Get commitments, not compliments."
            : "Better than vapor—convert that signal into signed intent.",
      prescription: [
        "Collect quantified feedback from 10 painful conversations.",
        "Secure written or recorded commitments with actual dates.",
        "Instrument one metric you can show me weekly.",
      ],
    },
    {
      id: "differentiation",
      label: "Moat & Differentiation",
      score: differentiationScore + brutalityAmplifier,
      verdict: verdictForScore(differentiationScore + brutalityAmplifier),
      punchline:
        differentiationScore < 30
          ? "You're a bland clone in a red ocean. Find the knife edge."
          : differentiationScore < 55
            ? "You claim you're different. Prove why copycats will bleed."
            : "There's a glimpse of a moat. Pressure-test how it scales.",
      prescription: [
        "Write the line competitors panic about.",
        "List the unfair resources you own that others can't fake.",
        "Explain how defensibility grows with every customer.",
      ],
    },
    {
      id: "execution",
      label: "Execution Spine",
      score: executionScore + brutalityAmplifier,
      verdict: verdictForScore(executionScore + brutalityAmplifier),
      punchline:
        executionScore < 35
          ? "You have dreams, not a plan. Nothing ships without a schedule."
          : executionScore < 60
            ? "Vague steps. Translate hopes into ruthless milestones."
            : "You’ve got a spine. Keep shipping weekly and kill fluff fast.",
      prescription: [
        "Define the next 3 milestones with dates and owners.",
        "Commit to a weekly deliverable that scares you.",
        "Remove any feature that doesn't move a metric.",
      ],
    },
  ];

  return tests.map((test) => ({
    ...test,
    score: clampScore(test.score),
    verdict: verdictForScore(test.score),
  }));
}

function extractInsights(results: TestResult[]): PulseInsight[] {
  if (!results.length) {
    return [];
  }

  const avg = Math.round(
    results.reduce((acc, current) => acc + current.score, 0) / results.length,
  );

  const weakest = [...results].sort((a, b) => a.score - b.score)[0];
  const strongest = [...results].sort((a, b) => b.score - a.score)[0];

  const tone =
    avg < 35 ? "toxic" : avg < 55 ? "warning" : avg < 70 ? "warning" : "hope";

  return [
    {
      label: "Overall Pain Score",
      value: `${avg}/100`,
      tone,
    },
    {
      label: "Weakest Link",
      value: `${weakest.label} — ${brutalMeter[weakest.verdict].title}`,
      tone: "toxic",
    },
    {
      label: "Slim Redemption",
      value: `${strongest.label} — ${brutalMeter[strongest.verdict].title}`,
      tone: strongest.score > 60 ? "hope" : "warning",
    },
  ];
}

function overallVerdict(results: TestResult[]): VerdictLevel {
  if (!results.length) return "trash";
  const avg = results.reduce((acc, test) => acc + test.score, 0) / results.length;
  return verdictForScore(avg);
}

function toneRing(verdict: VerdictLevel) {
  switch (verdict) {
    case "trash":
      return "from-rose-500/40 to-rose-500/0";
    case "weak":
      return "from-orange-400/40 to-orange-500/0";
    case "salvageable":
      return "from-yellow-400/40 to-yellow-500/0";
    case "solid":
      return "from-emerald-400/40 to-emerald-500/0";
    case "weaponized":
      return "from-sky-400/40 to-sky-500/0";
  }
}

const ruthlessPromises = [
  "I will torch fluff on sight.",
  "You get honesty, not hugs.",
  "No idea survives untested.",
  "Evidence beats ego every time.",
  "Execution is your only alibi.",
];

export default function Home() {
  const [idea, setIdea] = useState("");

  const results = useMemo(() => runTests(idea), [idea]);
  const insights = useMemo(() => extractInsights(results), [results]);
  const verdict = useMemo(() => overallVerdict(results), [results]);

  const headline =
    results.length === 0
      ? "Drop your startup fantasy. I'll break it for you."
      : verdict === "trash"
        ? "This idea is trash. Here's the autopsy."
        : verdict === "weak"
          ? "Fragile nonsense. Harden it or scrap it."
          : verdict === "salvageable"
            ? "Barely standing. Reinforce every beam."
            : verdict === "solid"
              ? "Not awful. Prove it's unstoppable."
              : "You might have something. Now turn it into war.";

  return (
    <div className="bg-[radial-gradient(circle_at_top,#070707,transparent_60%)]">
      <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-10 px-6 pb-24 pt-14 text-zinc-100 sm:px-8 md:px-12">
        <header className="border border-white/10 bg-zinc-950/60 p-6 backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.4em] text-zinc-500">
            Ruthless Mentor Protocol
          </p>
          <h1 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">
            {headline}
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-zinc-400">
            No sugar, no fluff. Paste your idea. I&apos;ll dissect clarity,
            monetization, proof, differentiation, and execution. Nothing leaves
            this page until it survives five rounds of violence.
          </p>
          <div className="mt-6 grid gap-3 text-xs text-zinc-500 sm:grid-cols-5">
            {ruthlessPromises.map((promise) => (
              <div
                key={promise}
                className="flex items-center gap-2 rounded border border-white/5 bg-white/5 px-3 py-2"
              >
                <div className="h-1 w-1 rounded-full bg-rose-400" />
                {promise}
              </div>
            ))}
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.4fr,1fr]">
          <div className="flex flex-col gap-4 rounded border border-white/10 bg-zinc-950/70 p-6 shadow-[0_0_120px_-60px_rgba(244,63,94,0.8)]">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-zinc-400">Your Idea</p>
              <span className="text-xs text-zinc-500">
                {idea.trim().length === 0
                  ? "0 words"
                  : `${wordCount(idea)} words · ${sentenceCount(idea)} sentences`}
              </span>
            </div>
            <textarea
              value={idea}
              onChange={(event) => setIdea(event.target.value)}
              placeholder="Example: We build an AI ops assistant for CFOs that auto-reconciles enterprise ledgers, cuts close time by 60%, and bills $2k monthly per entity."
              className="h-48 resize-none rounded border border-white/10 bg-black/50 p-4 text-sm text-zinc-200 shadow-inner outline-none transition focus:border-rose-500/60 focus:ring-2 focus:ring-rose-500/30"
            />
            <p className="text-xs text-zinc-500">
              Bring receipts: pricing, target user, proof of pain, commitments,
              unfair advantages, execution plan. If you hand me fluff, expect
              carnage.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="relative overflow-hidden rounded border border-white/10 bg-zinc-950/80 p-6">
              <div
                className={`pointer-events-none absolute -inset-16 bg-gradient-to-br ${toneRing(verdict)} opacity-70 blur-3xl`}
              />
              <div className="relative flex flex-col gap-3">
                <p className="text-sm font-semibold text-zinc-400">Verdict</p>
                <p
                  className={`text-4xl font-black tracking-tight ${brutalMeter[verdict].tone}`}
                >
                  {brutalMeter[verdict].title}
                </p>
                <p className="text-xs text-zinc-400">
                  Verdict updates live as you actually add signal. I&apos;m not
                  impressed yet.
                </p>
              </div>
            </div>
            <div className="grid gap-3">
              {insights.map((insight) => (
                <div
                  key={insight.label}
                  className="flex items-start justify-between rounded border border-white/10 bg-zinc-950/60 px-4 py-3 text-xs"
                >
                  <div className="text-zinc-400">{insight.label}</div>
                  <div
                    className={`font-semibold ${
                      insight.tone === "toxic"
                        ? "text-rose-400"
                        : insight.tone === "warning"
                          ? "text-amber-300"
                          : "text-emerald-300"
                    }`}
                  >
                    {insight.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-2">
          {results.length === 0 ? (
            <div className="rounded border border-dashed border-white/10 bg-zinc-950/40 p-8 text-center text-sm text-zinc-500 lg:col-span-2">
              I&apos;m waiting. Drop your idea so I can dismantle it.
            </div>
          ) : (
            results.map((test) => (
              <article
                key={test.id}
                className="flex flex-col gap-4 rounded border border-white/10 bg-zinc-950/70 p-6"
              >
                <header className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                      {test.label}
                    </p>
                    <p className="text-sm text-zinc-400">
                      Score: {test.score}/100
                    </p>
                  </div>
                  <span
                    className={`text-sm font-semibold ${brutalMeter[test.verdict].tone}`}
                  >
                    {brutalMeter[test.verdict].title}
                  </span>
                </header>
                <p className="text-sm text-zinc-300">{test.punchline}</p>
                <div className="grid gap-2">
                  {test.prescription.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded border border-white/5 bg-black/40 px-3 py-2 text-xs text-zinc-400"
                    >
                      <span className="flex h-5 w-5 items-center justify-center rounded-full border border-rose-500/60 text-[10px] text-rose-300">
                        FIX
                      </span>
                      {item}
                    </div>
                  ))}
                </div>
              </article>
            ))
          )}
        </section>

        <section className="rounded border border-white/10 bg-zinc-950/70 p-6">
          <p className="text-sm font-semibold text-zinc-400">Hard Mode Drills</p>
          <div className="mt-4 grid gap-3 text-xs text-zinc-400 md:grid-cols-3">
            <div className="rounded border border-white/10 bg-black/50 p-4">
              <p className="font-semibold text-zinc-200">Kill the fluff</p>
              <p className="mt-2">
                Rewrite your pitch in 18 words. If you can&apos;t, it&apos;s not
                sharp enough to survive a boardroom.
              </p>
            </div>
            <div className="rounded border border-white/10 bg-black/50 p-4">
              <p className="font-semibold text-zinc-200">Evidence or silence</p>
              <p className="mt-2">
                Bring signed letters, invoices, or data screenshots. Opinions
                don&apos;t close funding rounds.
              </p>
            </div>
            <div className="rounded border border-white/10 bg-black/50 p-4">
              <p className="font-semibold text-zinc-200">Execution contract</p>
              <p className="mt-2">
                Commit to a milestone this week. Miss it, and the idea reverts
                to trash status by default.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
