import { actors, defaultBusinessContext } from "@/data/game/actors";
import { constraintTypes, scenarioModifiers, triggerTypes } from "@/data/game/modifiers";
import { buildChoice } from "@/data/game/strategies";
import { scenarioTemplates } from "@/data/game/scenario-templates";
import type {
  Actor,
  BusinessContext,
  EventType,
  GeneratedScenario,
  GameSession,
  ScenarioTemplate,
  StrategyType,
} from "@/game/types/game";
import type { BusinessMetrics } from "@/types/simulation";
import { getMetricTier } from "@/utils/metric";
import type { SeededRandom } from "@/utils/seeded-random";
import { createSeededRandom } from "@/utils/seeded-random";
import { isScenarioTooSimilar } from "@/utils/text-similarity";

export function createScenarioSignature(input: {
  category: string;
  eventType: EventType;
  actorId: string;
  triggerType: string;
  constraintType: string;
  strategySet: StrategyType[];
  businessStateTier: string;
  modifier: string;
}) {
  return [
    input.category,
    input.eventType,
    input.actorId,
    input.triggerType,
    input.constraintType,
    input.strategySet.join("-"),
    input.businessStateTier,
    input.modifier,
  ]
    .join("|")
    .toLowerCase()
    .replace(/\s+/g, "-");
}

function pickActor(template: ScenarioTemplate, random: SeededRandom): Actor {
  const available = actors.filter((actor) => template.actorIds.includes(actor.id));
  return random.pick(available.length > 0 ? available : actors);
}

function getBusinessStateTier(metrics: BusinessMetrics) {
  const lowMetric = Math.min(
    metrics.stock,
    metrics.customerSatisfaction,
    metrics.reputation,
    metrics.operations,
  );
  if (metrics.cash < 5000000) return "cash-low";
  return getMetricTier(lowMetric);
}

function fillTemplate(text: string, values: Record<string, string>) {
  return Object.entries(values).reduce((result, [key, value]) => result.replaceAll(`{${key}}`, value), text);
}

function createCandidate({
  week,
  seed,
  template,
  random,
  metrics,
  forcedEventType,
  triggeredByFlag,
  context = defaultBusinessContext,
}: {
  week: number;
  seed: string;
  template: ScenarioTemplate;
  random: SeededRandom;
  metrics: BusinessMetrics;
  forcedEventType?: EventType;
  triggeredByFlag?: string;
  context?: BusinessContext;
}): GeneratedScenario {
  const actor = pickActor(template, random);
  const eventType = forcedEventType ?? random.pick(template.eventTypes);
  const triggerType = random.pick([...template.triggerTypes, ...triggerTypes]);
  const constraintType = random.pick([...template.constraintTypes, ...constraintTypes]);
  const modifier = random.pick(scenarioModifiers);
  const strategySet = random.pick(template.strategySets);
  const businessStateTier = getBusinessStateTier(metrics);
  const title = random.pick(template.titleTemplates)
    .replace(template.category, `${template.category} ${modifier === "akhir pekan ramai" ? "di Akhir Pekan" : ""}`)
    .trim();
  const description = fillTemplate(random.pick(template.descriptionTemplates), {
    actor: actor.name,
    trigger: triggerType,
    constraint: constraintType,
    location: context.locationType,
  });
  const signature = createScenarioSignature({
    category: template.category,
    eventType,
    actorId: actor.id,
    triggerType,
    constraintType,
    strategySet,
    businessStateTier,
    modifier,
  });

  return {
    id: `${seed}-${week}-${template.id}-${Math.abs(signature.length + title.length)}`,
    seed,
    signature,
    week,
    category: template.category,
    eventType,
    actor,
    title,
    description,
    urgency: eventType === "mendadak" ? "tinggi" : eventType === "kesempatan" ? "sedang" : "sedang",
    choices: random.shuffle(strategySet).map((strategy, index) => buildChoice(strategy, index, `${seed}-${week}`)),
    generationMetadata: {
      templateId: template.id,
      triggerType,
      constraintType,
      modifier,
      businessStateTier,
    },
    triggeredByFlag,
    createdAt: new Date().toISOString(),
  };
}

function chooseTemplate({
  random,
  week,
  usedCategories,
  lastCategory,
  metrics,
  activeFlags,
}: {
  random: SeededRandom;
  week: number;
  usedCategories: Map<string, number>;
  lastCategory?: string;
  metrics: BusinessMetrics;
  activeFlags: readonly string[];
}) {
  const criticalTemplates = scenarioTemplates.filter((template) => {
    if (metrics.stock < 25) return template.category === "Stok" || template.category === "Bahan baku";
    if (metrics.customerSatisfaction < 25) return template.category === "Pelayanan pelanggan";
    if (metrics.reputation < 25) return template.category === "Ulasan dan reputasi";
    if (metrics.operations < 25) return template.category === "Operasional" || template.category === "Pegawai";
    return false;
  });
  if (week >= 3 && criticalTemplates.length > 0) return random.pick(criticalTemplates);
  if (activeFlags.includes("growth_pressure") && week >= 4) {
    return scenarioTemplates.find((template) => template.category === "Beban kerja") ?? random.pick(scenarioTemplates);
  }

  const candidates = scenarioTemplates.filter((template) => {
    const count = usedCategories.get(template.category) ?? 0;
    return count < 2 && template.category !== lastCategory;
  });
  return random.pick(candidates.length > 0 ? candidates : scenarioTemplates);
}

export function generateUniqueScenario({
  week,
  seed,
  metrics,
  usedSignatures,
  usedTexts,
  usedCategories,
  lastCategory,
  seenSignatures,
  activeFlags,
}: {
  week: number;
  seed: string;
  metrics: BusinessMetrics;
  usedSignatures: Set<string>;
  usedTexts: string[];
  usedCategories: Map<string, number>;
  lastCategory?: string;
  seenSignatures: readonly string[];
  activeFlags: readonly string[];
}) {
  const random = createSeededRandom(`${seed}:week:${week}`);
  let fallback: GeneratedScenario | undefined;
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const template = chooseTemplate({ random, week, usedCategories, lastCategory, metrics, activeFlags });
    const forcedEventType: EventType | undefined =
      week === 2 || week === 7 ? "kesempatan" : week === 5 ? "mendadak" : undefined;
    const triggeredByFlag = activeFlags.includes("delayed_issue_returned") && week > 2 ? "delayed_issue_returned" : undefined;
    const candidate = createCandidate({
      week,
      seed,
      template,
      random: random.fork(`attempt:${attempt}`),
      metrics,
      forcedEventType: triggeredByFlag ? "konsekuensi" : forcedEventType,
      triggeredByFlag,
    });
    const text = `${candidate.title} ${candidate.description}`;
    fallback = candidate;
    if (usedSignatures.has(candidate.signature)) continue;
    if (seenSignatures.includes(candidate.signature)) continue;
    if (isScenarioTooSimilar(text, usedTexts)) continue;
    return candidate;
  }
  return fallback!;
}

export function generateScenarioPlan(session: Pick<GameSession, "seed" | "businessMetrics" | "activeFlags">, seenSignatures: readonly string[] = []) {
  const usedSignatures = new Set<string>();
  const usedTexts: string[] = [];
  const usedCategories = new Map<string, number>();
  let lastCategory: string | undefined;
  const scenarios: GeneratedScenario[] = [];

  for (let week = 1; week <= 10; week += 1) {
    const scenario = generateUniqueScenario({
      week,
      seed: session.seed,
      metrics: session.businessMetrics,
      usedSignatures,
      usedTexts,
      usedCategories,
      lastCategory,
      seenSignatures,
      activeFlags: session.activeFlags,
    });
    scenarios.push(scenario);
    usedSignatures.add(scenario.signature);
    usedTexts.push(`${scenario.title} ${scenario.description}`);
    usedCategories.set(scenario.category, (usedCategories.get(scenario.category) ?? 0) + 1);
    lastCategory = scenario.category;
  }

  return scenarios;
}
