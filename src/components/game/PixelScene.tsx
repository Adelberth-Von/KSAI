import type { GameSession, GeneratedScenario } from "@/game/types/game";
import { getMetricTier } from "@/utils/metric";

export function PixelScene({ session, scenario, resultMode = false }: { session: GameSession; scenario?: GeneratedScenario; resultMode?: boolean }) {
  const stockTier = getMetricTier(session.businessMetrics.stock);
  const reputationTier = getMetricTier(session.businessMetrics.reputation);
  const hasSignage = session.activeFlags.includes("upgrade_signage");
  const hasRack = session.activeFlags.includes("upgrade_stock_rack");
  const rainy = scenario?.generationMetadata.modifier.includes("hujan");

  return (
    <section className={`pixel-frame pixel-scene ${rainy ? "rainy" : ""}`} aria-label="Scene pixel-art kedai kopi">
      <div className="pixel-sky">
        <span className="pixel-sun" />
        {rainy && <span className="pixel-rain" />}
      </div>
      <div className="pixel-shop">
        <div className="pixel-sign">{hasSignage ? session.businessName.slice(0, 12) : "KEDAI"}</div>
        <div className="pixel-awning" />
        <div className="pixel-window">
          <span className={reputationTier === "critical" || reputationTier === "low" ? "pixel-face sad" : "pixel-face"} />
        </div>
        <div className="pixel-door" />
        <div className={`pixel-rack ${stockTier === "critical" ? "empty" : stockTier === "low" ? "low" : ""} ${hasRack ? "upgraded" : ""}`}>
          <span />
          <span />
          <span />
        </div>
        <div className={`pixel-barista ${resultMode ? "bounce" : ""}`} />
        <div className="pixel-customer customer-one" />
        <div className="pixel-customer customer-two" />
        {session.upgrades.includes("alat-baru") && <div className="pixel-machine glow" />}
      </div>
      <div className="pixel-ground">
        <span className="pixel-shadow" />
      </div>
    </section>
  );
}
