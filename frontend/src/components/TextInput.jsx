export function TextInput({ value, onChange, onStart, inputDisabled = false }) {
  return (
    <div className="text-input" data-testid="text-input">
      <label htmlFor="input-text">Tekst do wpisania</label>
      <input
        id="input-text"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={inputDisabled}
        data-testid="input-field"
      />
      <button
        type="button"
        onClick={onStart}
        disabled={!value}
        data-testid="start-button"
      >
        Start
      </button>
    </div>
  );
}
