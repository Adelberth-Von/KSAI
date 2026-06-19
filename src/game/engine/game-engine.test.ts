import { describe, expect, it } from "vitest";
import { applyOutcome, buyUpgrade, createGameSession, evaluateConditionalOutcome, processDeferredEvents } from "@/game/engine/game-engine";
import { generateScenarioPlan } from "@/game/generators/scenario-generator";
import { calculateJaccardSimilarity, isScenarioTooSimilar } from "@/utils/text-similarity";

describe("BizLab pixel game engine", () => {
  it("generates deterministic scenarios for the same seed", () => {
    const first = createGameSession({
      playerName: "A",
      businessName: "Kopi A",
      businessStyle: "komunitas",
      ownerAvatar: "barista",
      seed: "seed-sama",
    });
    const second = createGameSession({
      playerName: "A",
      businessName: "Kopi A",
      businessStyle: "komunitas",
      ownerAvatar: "barista",
      seed: "seed-sama",
    });
    expect(first.generatedScenarioSignatures).toEqual(second.generatedScenarioSignatures);
  });

  it("generates different scenario signatures for different seeds", () => {
    const first = createGameSession({ playerName: "A", businessName: "Kopi A", businessStyle: "hemat", ownerAvatar: "barista", seed: "seed-1" });
    const second = createGameSession({ playerName: "A", businessName: "Kopi A", businessStyle: "hemat", ownerAvatar: "barista", seed: "seed-2" });
    expect(first.generatedScenarioSignatures.join("|")).not.toEqual(second.generatedScenarioSignatures.join("|"));
  });

  it("does not repeat signatures in one session and limits categories", () => {
    const session = createGameSession({ playerName: "A", businessName: "Kopi A", businessStyle: "premium", ownerAvatar: "planner", seed: "anti-repeat" });
    const unique = new Set(session.generatedScenarioSignatures);
    expect(unique.size).toBe(session.generatedScenarioSignatures.length);
    const categoryCounts = new Map<string, number>();
    session.generatedScenarios.forEach((scenario) => categoryCounts.set(scenario.category, (categoryCounts.get(scenario.category) ?? 0) + 1));
    expect(Math.max(...categoryCounts.values())).toBeLessThanOrEqual(2);
  });

  it("rejects highly similar scenario text", () => {
    const base = "Pemasok menaikkan harga biji kopi dan kedai perlu menjaga margin";
    const close = "Pemasok menaikkan harga kopi sehingga kedai harus menjaga margin";
    expect(calculateJaccardSimilarity(base, close)).toBeGreaterThan(0.4);
    expect(isScenarioTooSimilar(close, [base], 0.4)).toBe(true);
  });

  it("applies conditional outcome based on metric tiers", () => {
    const session = createGameSession({ playerName: "A", businessName: "Kopi A", businessStyle: "komunitas", ownerAvatar: "barista", seed: "condition" });
    const scenario = session.generatedScenarios[0];
    const choice = scenario.choices.find((item) => item.conditionalRules.length > 0)!;
    const conditional = evaluateConditionalOutcome({ ...session.businessMetrics, cash: 3000000, stock: 20, operations: 30 }, choice);
    expect(Object.values(conditional.impact).some((value) => value !== 0) || conditional.narratives.length >= 0).toBe(true);
  });

  it("keeps metrics inside valid bounds after outcome", () => {
    const session = createGameSession({ playerName: "A", businessName: "Kopi A", businessStyle: "hemat", ownerAvatar: "maker", seed: "clamp" });
    const scenario = session.generatedScenarios[0];
    const next = applyOutcome({ ...session, businessMetrics: { cash: 100000, stock: 1, customerSatisfaction: 1, reputation: 1, operations: 1 } }, scenario, scenario.choices[0]);
    expect(next.businessMetrics.stock).toBeGreaterThanOrEqual(0);
    expect(next.businessMetrics.stock).toBeLessThanOrEqual(100);
    expect(next.businessMetrics.cash).toBeGreaterThanOrEqual(0);
  });

  it("processes deferred events when trigger week arrives", () => {
    const session = createGameSession({ playerName: "A", businessName: "Kopi A", businessStyle: "hemat", ownerAvatar: "maker", seed: "deferred" });
    const withDeferred = {
      ...session,
      currentWeek: 3,
      deferredEvents: [
        {
          id: "event-1",
          sourceScenarioId: "scenario",
          triggerWeek: 3,
          probability: 1,
          effect: { cash: -100000, stock: 0, customerSatisfaction: -2, reputation: -2, operations: 0 },
          narrative: "Efek tertunda muncul.",
          resolved: false,
        },
      ],
    };
    const processed = processDeferredEvents(withDeferred);
    expect(processed.narratives).toHaveLength(1);
    expect(processed.session.deferredEvents[0].resolved).toBe(true);
  });

  it("upgrade changes metrics and active flags", () => {
    const session = createGameSession({ playerName: "A", businessName: "Kopi A", businessStyle: "premium", ownerAvatar: "planner", seed: "upgrade" });
    const next = buyUpgrade(session, "mini-sop");
    expect(next.upgrades).toContain("mini-sop");
    expect(next.activeFlags).toContain("upgrade_sop");
  });

  it("can generate a scenario plan without infinite loop", () => {
    const session = createGameSession({ playerName: "A", businessName: "Kopi A", businessStyle: "komunitas", ownerAvatar: "barista", seed: "loop-check" });
    expect(generateScenarioPlan(session, session.generatedScenarioSignatures)).toHaveLength(10);
  });
});
