import { Card, SUIT_ORDER } from "./deck";

export type SortMethodName = "Bubble Sort" | "Quick Sort";

/**
 * Comparator implementing the canonical ordering: suit first (Spades > Hearts >
 * Clubs > Diamonds), then rank ascending (Ace low ... King high) within a suit.
 */
function compareCards(a: Card, b: Card): number {
  const suitDiff = SUIT_ORDER[a.suit] - SUIT_ORDER[b.suit];
  if (suitDiff !== 0) return suitDiff;
  return a.rankValue - b.rankValue;
}

/**
 * Bubble sort...
 */
function bubbleSort(cards: Card[]): Card[] {
  const arr = [...cards];
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      if (compareCards(arr[j], arr[j + 1]) > 0) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }

  return arr;
}

/**
 * quick sort...
 */
function quickSort(cards: Card[]): Card[] {
  const arr = [...cards];

  function partition(low: number, high: number): number {
    const pivot = arr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
      if (compareCards(arr[j], pivot) <= 0) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
  }

  function sort(low: number, high: number): void {
    if (low < high) {
      const pivotIndex = partition(low, high);
      sort(low, pivotIndex - 1);
      sort(pivotIndex + 1, high);
    }
  }

  sort(0, arr.length - 1);
  return arr;
}

const SORT_METHODS: { name: SortMethodName; fn: (cards: Card[]) => Card[] }[] = [
  { name: "Bubble Sort", fn: bubbleSort },
  { name: "Quick Sort", fn: quickSort },
];

/**
 * Picks one of the two sorting algorithms at random and applies it to the deck.
 * Returns both the sorted deck and the name of the method used, so the frontend
 * can display which algorithm ran.
 */
export function sortDeckRandomly(cards: Card[]): {
  sorted: Card[];
  method: SortMethodName;
} {
  const choice = SORT_METHODS[Math.floor(Math.random() * SORT_METHODS.length)];
  return { sorted: choice.fn(cards), method: choice.name };
}
