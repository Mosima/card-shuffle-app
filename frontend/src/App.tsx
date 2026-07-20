import { useCallback, useEffect, useState } from "react";
import { CardData, DeckResponse, LastAction } from "./types/types";
import Card from "./components/Card";
import DeckStack from "./components/DeckStack";
import Controls from "./components/Controls";

const API_BASE = "/api";

function actionLabel(lastAction: LastAction | null): string {
  if (!lastAction) return "Loading the table…";
  if (lastAction.type === "initial") return "Fresh deck, sorted and ready";
  if (lastAction.type === "shuffle")
    return `Shuffled with ${lastAction.method ?? "Fisher-Yates"}`;
  if (lastAction.type === "sort")
    return `Sorted with ${lastAction.method ?? "an algorithm"}`;
  return "";
}

export default function App() {
  const [deck, setDeck] = useState<CardData[]>([]);
  const [lastAction, setLastAction] = useState<LastAction | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [animateKey, setAnimateKey] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const applyResponse = useCallback((data: DeckResponse) => {
    setDeck(data.deck);
    setLastAction(data.lastAction);
    setAnimateKey((k) => k + 1);
    setIsAnimating(true);
    window.setTimeout(() => setIsAnimating(false), 450);
  }, []);

  const request = useCallback(
    async (path: string) => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API_BASE}${path}`, {
          method: path === "/deck" ? "GET" : "POST",
        });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const data: DeckResponse = await res.json();
        applyResponse(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong talking to the backend."
        );
      } finally {
        setIsLoading(false);
      }
    },
    [applyResponse]
  );

  useEffect(() => {
    request("/deck");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleShuffle = () => request("/shuffle");
  const handleSort = () => request("/sort");
  const handleReset = () => request("/reset");

  return (
    <div className="min-h-screen px-4 py-10 sm:px-8">
      <header className="mx-auto mb-10 max-w-3xl text-center">

        <h1 className="mt-2 text-4xl font-semibold text-parchment sm:text-5xl">
          Shuffle &amp; Sort
        </h1>
      </header>

      <main className="mx-auto flex max-w-5xl flex-col items-center gap-10">
        <DeckStack
          topCard={deck[0]}
          cardsRemaining={deck.length}
          isAnimating={isAnimating}
          animateKey={animateKey}
        />

        <div className="flex flex-col items-center gap-4">
          <span className="rounded-full bg-felt-light/60 px-4 py-1.5 font-body text-xs font-medium text-parchment/90 shadow-card sm:text-sm">
            {error ? error : actionLabel(lastAction)}
          </span>

          <Controls
            onShuffle={handleShuffle}
            onSort={handleSort}
            onReset={handleReset}
            isLoading={isLoading}
          />
        </div>

        <section className="w-full rounded-2xl border border-gold-dark/40 felt-surface p-4 shadow-card sm:p-6">
          <h2 className="text-center font-display text-lg font-medium text-parchment/90 sm:text-xl">
            Current order
          </h2>
          <p className="mb-4 text-center font-body text-xs text-parchment/60 sm:text-sm">
            {actionLabel(lastAction)}
          </p>
          <div className="grid grid-cols-6 gap-2 sm:grid-cols-8 sm:gap-3 md:grid-cols-[repeat(13,minmax(0,1fr))]">
            {deck.map((card, index) => (
              <Card
                key={card.id}
                card={card}
                index={index}
                animateKey={animateKey}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
