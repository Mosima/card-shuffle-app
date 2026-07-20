import { CardData } from "../types/types";

const SUIT_SYMBOL: Record<CardData["suit"], string> = {
  Spades: "♠",
  Hearts: "♥",
  Clubs: "♣",
  Diamonds: "♦",
};

interface CardProps {
  card: CardData;
  index: number;
  animateKey: number;
}

/**
 * Renders one playing card as a small parchment-colored tile with corner
 * indices and a central suit pip. Red suits (Hearts/Diamonds) use the ember
 * accent; black suits (Spades/Clubs) use ink.
 */
export default function Card({ card, index, animateKey }: CardProps) {
  const isRed = card.suit === "Hearts" || card.suit === "Diamonds";
  const suitSymbol = SUIT_SYMBOL[card.suit];

  return (
    <div
      key={`${card.id}-${animateKey}`}
      className="animate-dealIn relative flex aspect-[2/3] w-full select-none flex-col justify-between rounded-md border border-ink/10 bg-parchment px-1.5 py-1 shadow-card transition-transform duration-150 hover:-translate-y-1 hover:shadow-card-hover sm:rounded-lg sm:px-2 sm:py-1.5"
      style={{ animationDelay: `${Math.min(index, 24) * 8}ms` }}
      title={`${card.rank} of ${card.suit}`}
    >
      <div
        className={`flex flex-col items-center leading-none ${
          isRed ? "text-ember" : "text-ink"
        }`}
      >
        <span className="font-body text-[10px] font-bold sm:text-xs">
          {card.short}
        </span>
      </div>

      <div
        className={`self-center text-lg sm:text-2xl ${
          isRed ? "text-ember" : "text-ink"
        }`}
      >
        {suitSymbol}
      </div>
    </div>
  );
}
