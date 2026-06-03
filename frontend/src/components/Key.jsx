export function Key({ label, highlighted = false, testId }) {
  return (
    <button
      type="button"
      className={`key${highlighted ? ' key--highlighted' : ''}`}
      data-testid={testId}
      aria-pressed={highlighted}
      disabled
    >
      {label}
    </button>
  );
}
