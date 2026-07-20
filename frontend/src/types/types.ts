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

export interface CardData {
  suit: Suit;
  rank: Rank;
  rankValue: number;
  short: string;
  id: string;
}

export type ActionType = "initial" | "shuffle" | "sort";

export interface LastAction {
  type: ActionType;
  method?: string;
}

export interface DeckResponse {
  deck: CardData[];
  lastAction: LastAction;
}
