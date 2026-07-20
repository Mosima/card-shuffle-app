interface ControlsProps {
  onShuffle: () => void;
  onSort: () => void;
  onReset: () => void;
  isLoading: boolean;
}

/**
 * Chip-style action buttons. Each button is disabled while a request is in
 * flight so the user can't stack up overlapping animations/requests.
 */
export default function Controls({
  onShuffle,
  onSort,
  onReset,
  isLoading,
}: ControlsProps) {
  const baseChip =
    "rounded-full px-6 py-2.5 font-body text-sm font-semibold shadow-card transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-2 focus-visible:ring-offset-felt-dark";

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
      <button
        type="button"
        onClick={onShuffle}
        disabled={isLoading}
        className={`${baseChip} border-2 border-gold-light bg-ember text-parchment hover:-translate-y-0.5 hover:bg-ember/90`}
      >
        Shuffle
      </button>

      <button
        type="button"
        onClick={onSort}
        disabled={isLoading}
        className={`${baseChip} border-2 border-gold-light bg-felt-light text-parchment hover:-translate-y-0.5 hover:bg-felt-light/80`}
      >
        Sort
      </button>

      <button
        type="button"
        onClick={onReset}
        disabled={isLoading}
        className={`${baseChip} border-2 border-parchment/30 bg-transparent text-parchment/80 hover:-translate-y-0.5 hover:border-parchment/60 hover:text-parchment`}
      >
        Reset deck
      </button>
    </div>
  );
}
