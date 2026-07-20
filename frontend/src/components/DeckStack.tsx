import { CardData } from "../types/types";
import Card from "./Card";

interface DeckStackProps {
  topCard?: CardData;
  cardsRemaining: number;
  isAnimating: boolean;
  animateKey: number;
}

/**
 * Plays a quick "riffle" animation whenever the deck is shuffled or sorted.
 */
export default function DeckStack({
  topCard,
  cardsRemaining,
  isAnimating,
  animateKey,
}: DeckStackProps) {
  const backLayers = [0, 1, 2];

  return (
    <div className="relative mx-auto h-40 w-28 sm:h-48 sm:w-32">
      {backLayers.map((layer) => (
        <div
          key={layer}
          className="absolute inset-0 rounded-md border border-gold-dark/60 bg-felt shadow-card sm:rounded-lg"
          style={{
            transform: `translate(${layer * 2}px, ${layer * -2}px)`,
            backgroundImage:
              "repeating-linear-gradient(135deg, rgba(201,162,39,0.18) 0px, rgba(201,162,39,0.18) 3px, transparent 3px, transparent 9px)",
          }}
        />
      ))}

      {topCard && (
        <div
          className={`absolute inset-0 ${isAnimating ? "animate-riffle" : ""}`}
        >
          <Card card={topCard} index={0} animateKey={animateKey} />
        </div>
      )}

      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-semibold text-ink shadow-card sm:text-xs">
        {cardsRemaining} cards
      </div>
    </div>
  );
}
