export type Suit = "Spades" | "Hearts" | "Clubs" | "Diamonds";

export type Rank =
  | "Ace"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "8"
  | "9"
  | "10"
  | "Jack"
  | "Queen"
  | "King";

export interface Card {
  suit: Suit;
  rank: Rank;
  rankValue: number;
  short: string;
  id: string;
}

const SUITS: Suit[] = ["Spades", "Hearts", "Clubs", "Diamonds"];

const RANKS: { rank: Rank; value: number; short: string }[] = [
  { rank: "Ace", value: 1, short: "A" },
  { rank: "2", value: 2, short: "2" },
  { rank: "3", value: 3, short: "3" },
  { rank: "4", value: 4, short: "4" },
  { rank: "5", value: 5, short: "5" },
  { rank: "6", value: 6, short: "6" },
  { rank: "7", value: 7, short: "7" },
  { rank: "8", value: 8, short: "8" },
  { rank: "9", value: 9, short: "9" },
  { rank: "10", value: 10, short: "10" },
  { rank: "Jack", value: 11, short: "J" },
  { rank: "Queen", value: 12, short: "Q" },
  { rank: "King", value: 13, short: "K" },
];

// Canonical suit ordering used for sorting (bridge order: Spades > Hearts > Clubs > Diamonds)
export const SUIT_ORDER: Record<Suit, number> = {
  Spades: 0,
  Hearts: 1,
  Clubs: 2,
  Diamonds: 3,
};

/**
 * Builds a brand-new, sorted 52-card deck.
 */
export function createSortedDeck(): Card[] {
  const deck: Card[] = [];

  for (const suit of SUITS) {
    for (const { rank, value, short } of RANKS) {
      deck.push({
        suit,
        rank,
        rankValue: value,
        short,
        id: `${suit}-${rank}`,
      });
    }
  }

  return deck;
}
