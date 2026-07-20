import { Router, Request, Response } from "express";
import { Card, createSortedDeck } from "../deck";
import { sortDeckRandomly } from "../sorting";

const router = Router();

// In-memory deck state.
let deck: Card[] = createSortedDeck();
let lastAction: { type: "initial" | "shuffle" | "sort"; method?: string } = {
  type: "initial",
};

/**
 * Fisher-Yates shuffle.
 */
function shuffleDeck(cards: Card[]): Card[] {
  const arr = [...cards];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// GET /api/deck - returns the current deck state.
router.get("/deck", (_req: Request, res: Response) => {
  res.json({ deck, lastAction });
});

// POST /api/reset - resets the deck to a fresh, sorted 52-card deck.
router.post("/reset", (_req: Request, res: Response) => {
  deck = createSortedDeck();
  lastAction = { type: "initial" };
  res.json({ deck, lastAction });
});

// POST /api/shuffle - shuffles the current deck using a Fisher-Yates shuffle.
router.post("/shuffle", (_req: Request, res: Response) => {
  deck = shuffleDeck(deck);
  lastAction = { type: "shuffle", method: "Fisher-Yates" };
  res.json({ deck, lastAction });
});

// POST /api/sort - sorts the current deck using one of two randomly chosen algorithms.
router.post("/sort", (_req: Request, res: Response) => {
  const { sorted, method } = sortDeckRandomly(deck);
  deck = sorted;
  lastAction = { type: "sort", method };
  res.json({ deck, lastAction });
});

export default router;
