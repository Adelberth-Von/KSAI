export type ScenarioGenerationMode = "procedural" | "ai" | "hybrid";

export function getScenarioGenerationMode(): ScenarioGenerationMode {
  const value = process.env.SCENARIO_GENERATION_MODE;
  if (value === "ai" || value === "hybrid") return value;
  return "procedural";
}

export function isAiScenarioModeAvailable() {
  return Boolean(process.env.OPENAI_API_KEY) && getScenarioGenerationMode() !== "procedural";
}
