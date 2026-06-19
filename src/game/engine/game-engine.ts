import { endings } from "@/data/game/endings";
import { upgrades } from "@/data/game/upgrades";
import { generateScenarioPlan } from "@/game/generators/scenario-generator";
import type {
  AvatarId,
  BusinessStyleId,
  DeferredEvent,
  GameDecision,
  GameEnding,
  GameSession,
  GeneratedChoice,
  GeneratedScenario,
  Objective,
} from "@/game/types/game";
import type { BusinessMetrics } from "@/types/simulation";
import { createSeed } from "@/utils/seeded-random";
import { addMetrics, clampMetrics, sumImpact, zeroImpact } from "@/utils/metric";
import { calculateScore } from "@/lib/simulation";

const baseMetrics: BusinessMetrics = {
  cash: 15000000,
  stock: 70,
  customerSatisfaction: 65,
  reputation: 55,
  operations: 70,
};

export const businessStyles: Record<
  BusinessStyleId,
  { title: string; description: string; metrics: BusinessMetrics; flag: string }
> = {
  hemat: {
    title: "Usaha Hemat",
    description: "Biaya awal lebih ringan, tetapi reputasi belum terlalu kuat.",
    metrics: { cash: 17000000, stock: 66, customerSatisfaction: 62, reputation: 50, operations: 70 },
    flag: "style_hemat",
  },
  premium: {
    title: "Usaha Premium",
    description: "Reputasi awal lebih baik, tetapi biaya bahan terasa lebih mahal.",
    metrics: { cash: 13500000, stock: 72, customerSatisfaction: 70, reputation: 64, operations: 70 },
    flag: "style_premium",
  },
  komunitas: {
    title: "Usaha Komunitas",
    description: "Pelanggan lebih loyal, tetapi pertumbuhan kas lebih pelan.",
    metrics: { cash: 14500000, stock: 70, customerSatisfaction: 72, reputation: 60, operations: 68 },
    flag: "style_komunitas",
  },
};

export const ownerAvatars: { id: AvatarId; title: string; description: string }[] = [
  { id: "barista", title: "Barista Cepat", description: "Fokus pada layanan harian." },
  { id: "planner", title: "Perencana Rapi", description: "Fokus pada data dan proses." },
  { id: "maker", title: "Peracik Kreatif", description: "Fokus pada menu dan eksperimen." },
];

function createObjectives(): Objective[] {
  return [
    { id: "survive", label: "Bertahan sampai minggu ke-10", completed: false },
    { id: "cash", label: "Kas akhir minimal Rp10.000.000", completed: false },
    { id: "reputation", label: "Reputasi akhir minimal 65", completed: false },
    { id: "satisfaction", label: "Kepuasan pelanggan akhir minimal 65", completed: false },
    { id: "stock-safe", label: "Jangan biarkan stok di bawah 15", completed: true, bonus: true },
    { id: "large-order", label: "Selesaikan satu pesanan besar", completed: false, bonus: true },
    { id: "two-upgrades", label: "Miliki minimal dua peningkatan bisnis", completed: false, bonus: true },
    { id: "complaints", label: "Jangan menerima lebih dari tiga keluhan serius", completed: true, bonus: true },
  ];
}

export function createGameSession(input: {
  playerName: string;
  businessName: string;
  businessStyle: BusinessStyleId;
  ownerAvatar: AvatarId;
  seed?: string;
  seenSignatures?: string[];
}): GameSession {
  const seed = input.seed ?? createSeed("bizlab");
  const style = businessStyles[input.businessStyle];
  const draft = {
    schemaVersion: 2 as const,
    sessionId: crypto.randomUUID(),
    seed,
    playerName: input.playerName,
    businessName: input.businessName,
    businessType: "Kedai Kopi",
    businessStyle: input.businessStyle,
    ownerAvatar: input.ownerAvatar,
    currentWeek: 1,
    status: "in_progress" as const,
    businessMetrics: clampMetrics(style.metrics ?? baseMetrics),
    generatedScenarios: [],
    generatedScenarioIds: [],
    generatedScenarioSignatures: [],
    activeFlags: [style.flag],
    deferredEvents: [],
    decisions: [],
    upgrades: [],
    objectives: createObjectives(),
    characterRelationships: {},
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    seenScenarioTexts: [],
    seriousComplaints: 0,
    largeOrderCompleted: false,
  };
  const generatedScenarios = generateScenarioPlan(draft, input.seenSignatures ?? []);
  return {
    ...draft,
    generatedScenarios,
    generatedScenarioIds: generatedScenarios.map((scenario) => scenario.id),
    generatedScenarioSignatures: generatedScenarios.map((scenario) => scenario.signature),
    seenScenarioTexts: generatedScenarios.map((scenario) => `${scenario.title} ${scenario.description}`),
  };
}

export function getCurrentScenario(session: GameSession): GeneratedScenario | undefined {
  return session.generatedScenarios.find((scenario) => scenario.week === session.currentWeek);
}

export function evaluateConditionalOutcome(metrics: BusinessMetrics, choice: GeneratedChoice) {
  return choice.conditionalRules.reduce(
    (result, rule) => {
      const value = metrics[rule.metric];
      const matched = rule.operator === "<" ? value < rule.value : value >= rule.value;
      if (!matched) return result;
      return {
        impact: sumImpact(result.impact, rule.impact),
        narratives: [...result.narratives, rule.narrative],
      };
    },
    { impact: zeroImpact, narratives: [] as string[] },
  );
}

export function applyOutcome(session: GameSession, scenario: GeneratedScenario, choice: GeneratedChoice, note?: string) {
  const before = session.businessMetrics;
  const conditional = evaluateConditionalOutcome(before, choice);
  const afterImmediate = addMetrics(before, choice.immediateImpact);
  const after = addMetrics(afterImmediate, conditional.impact);
  const flagsAdded = choice.persistentFlag ? [choice.persistentFlag] : [];
  const deferredEvents: DeferredEvent[] = choice.deferredEffect
    ? [
        {
          ...choice.deferredEffect,
          id: `${scenario.id}-${choice.id}-deferred`,
          sourceScenarioId: scenario.id,
          triggerWeek: session.currentWeek + choice.deferredEffect.triggerWeek,
          resolved: false,
        },
      ]
    : [];
  const seriousComplaints =
    after.customerSatisfaction < before.customerSatisfaction - 5 || after.reputation < before.reputation - 5
      ? session.seriousComplaints + 1
      : session.seriousComplaints;
  const largeOrderCompleted =
    session.largeOrderCompleted || choice.persistentFlag === "large_order_handled" || scenario.category === "Pesanan besar";

  const decision: GameDecision = {
    week: session.currentWeek,
    scenarioId: scenario.id,
    scenarioTitle: scenario.title,
    signature: scenario.signature,
    selectedChoiceId: choice.id,
    selectedChoiceTitle: choice.title,
    strategyType: choice.strategyType,
    metricsBefore: before,
    metricsAfter: after,
    immediateImpact: choice.immediateImpact,
    conditionalImpact: conditional.impact,
    note,
    resultNarrative:
      conditional.narratives.length > 0
        ? `${choice.resultNarrative} ${conditional.narratives.join(" ")}`
        : choice.resultNarrative,
    actorReaction: choice.actorReaction,
    flagsAdded,
    deferredEventIds: deferredEvents.map((event) => event.id),
  };

  return updateObjectives({
    ...session,
    businessMetrics: after,
    decisions: [...session.decisions, decision],
    activeFlags: [...new Set([...session.activeFlags, ...flagsAdded])],
    deferredEvents: [...session.deferredEvents, ...deferredEvents],
    seriousComplaints,
    largeOrderCompleted,
    updatedAt: new Date().toISOString(),
  });
}

export function processDeferredEvents(session: GameSession) {
  const due = session.deferredEvents.filter(
    (event) => !event.resolved && event.triggerWeek <= session.currentWeek && event.probability >= 0.45,
  );
  if (due.length === 0) return { session, narratives: [] as string[] };
  const metrics = due.reduce((current, event) => addMetrics(current, event.effect), session.businessMetrics);
  const activeFlags = [...session.activeFlags, ...due.map((event) => event.flag).filter(Boolean)] as string[];
  return {
    session: updateObjectives({
      ...session,
      businessMetrics: metrics,
      activeFlags: [...new Set(activeFlags)],
      deferredEvents: session.deferredEvents.map((event) =>
        due.some((item) => item.id === event.id) ? { ...event, resolved: true } : event,
      ),
      updatedAt: new Date().toISOString(),
    }),
    narratives: due.map((event) => event.narrative),
  };
}

export function advanceWeek(session: GameSession) {
  if (session.currentWeek >= 10) return finishGame(session);
  return processDeferredEvents({
    ...session,
    currentWeek: session.currentWeek + 1,
    updatedAt: new Date().toISOString(),
  }).session;
}

export function buyUpgrade(session: GameSession, upgradeId: string) {
  const upgrade = upgrades.find((item) => item.id === upgradeId);
  if (!upgrade || session.upgrades.includes(upgradeId) || session.businessMetrics.cash < upgrade.cost) return session;
  return updateObjectives({
    ...session,
    upgrades: [...session.upgrades, upgradeId],
    activeFlags: [...new Set([...session.activeFlags, upgrade.unlockFlag])],
    businessMetrics: addMetrics(session.businessMetrics, upgrade.metricBoost),
    updatedAt: new Date().toISOString(),
  });
}

export function getFailureReason(metrics: BusinessMetrics) {
  if (metrics.cash <= 0) return "Kas habis sehingga kedai tidak dapat membayar kebutuhan utama.";
  if (metrics.reputation <= 0) return "Reputasi mencapai titik terendah dan pelanggan berhenti percaya.";
  if (metrics.operations <= 0) return "Operasional berhenti dan kedai tidak mampu melayani pelanggan.";
  return undefined;
}

export function updateObjectives(session: GameSession): GameSession {
  const objectives = session.objectives.map((objective) => {
    let completed = objective.completed;
    if (objective.id === "survive") completed = session.currentWeek >= 10 && session.status !== "failed";
    if (objective.id === "cash") completed = session.businessMetrics.cash >= 10000000;
    if (objective.id === "reputation") completed = session.businessMetrics.reputation >= 65;
    if (objective.id === "satisfaction") completed = session.businessMetrics.customerSatisfaction >= 65;
    if (objective.id === "stock-safe" && session.businessMetrics.stock < 15) completed = false;
    if (objective.id === "large-order") completed = session.largeOrderCompleted;
    if (objective.id === "two-upgrades") completed = session.upgrades.length >= 2;
    if (objective.id === "complaints") completed = session.seriousComplaints <= 3;
    return { ...objective, completed };
  });
  return { ...session, objectives };
}

export function selectEnding(session: GameSession): GameEnding {
  const score = calculateFinalScore(session);
  const objectivesDone = session.objectives.filter((objective) => objective.completed).length;
  if (session.status === "failed" || getFailureReason(session.businessMetrics)) return endings.find((ending) => ending.id === "belajar-dari-krisis")!;
  if (score >= 82 && objectivesDone >= 5) return endings.find((ending) => ending.id === "kedai-bersinar")!;
  if (session.businessMetrics.cash >= 14000000 && session.businessMetrics.operations < 45) return endings.find((ending) => ending.id === "ramai-tapi-rapuh")!;
  return endings.find((ending) => ending.id === "bertahan-tipis")!;
}

export function calculateFinalScore(session: GameSession) {
  const base = calculateScore(session.businessMetrics);
  const bonus = session.objectives.filter((objective) => objective.completed).length * 3 + session.upgrades.length * 2;
  return Math.min(100, base + bonus);
}

export function finishGame(session: GameSession): GameSession {
  const failed = Boolean(getFailureReason(session.businessMetrics));
  const withStatus = updateObjectives({
    ...session,
    status: failed ? "failed" : "completed",
    completedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
  return {
    ...withStatus,
    finalScore: calculateFinalScore(withStatus),
    ending: selectEnding(withStatus),
  };
}
