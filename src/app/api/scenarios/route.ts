import { NextResponse } from "next/server";
import { createGameSession } from "@/game/engine/game-engine";
import { getScenarioGenerationMode, isAiScenarioModeAvailable } from "@/game/generators/ai-scenario-mode";

export async function GET() {
  const session = createGameSession({
    playerName: "Preview",
    businessName: "Kopi Preview",
    businessStyle: "komunitas",
    ownerAvatar: "barista",
    seed: "api-preview",
  });

  return NextResponse.json({
    mode: getScenarioGenerationMode(),
    aiAvailable: isAiScenarioModeAvailable(),
    fallback: "procedural",
    scenarios: session.generatedScenarios,
  });
}
