import type { CSSProperties } from "react";
import type { Actor, PixelExpression } from "@/game/types/game";

export function PixelAvatar({ actor, expression = "netral" }: { actor: Actor; expression?: PixelExpression }) {
  return (
    <div className={`pixel-avatar expression-${expression}`} style={{ "--actor-color": actor.color } as CSSProperties}>
      <span className="avatar-hair" />
      <span className="avatar-face" />
      <span className="avatar-eye left" />
      <span className="avatar-eye right" />
      <span className="avatar-mouth" />
    </div>
  );
}

export function CharacterDialogue({
  actor,
  text,
  expression = "netral",
  label,
}: {
  actor: Actor;
  text: string;
  expression?: PixelExpression;
  label?: string;
}) {
  return (
    <div className="dialogue-box">
      <PixelAvatar actor={actor} expression={expression} />
      <div>
        <p className="dialogue-name">{actor.name} - {actor.role}</p>
        {label && <p className="dialogue-label">{label}</p>}
        <p className="typewriter">&quot;{text}&quot;</p>
      </div>
    </div>
  );
}
