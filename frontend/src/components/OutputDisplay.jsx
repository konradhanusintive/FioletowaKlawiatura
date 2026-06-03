export function OutputDisplay({ output = '', skipped = [] }) {
  return (
    <div className="output-display" data-testid="output-display">
      <div data-testid="output-text">{output}</div>
      {skipped.length > 0 && (
        <div className="output-display__skipped" data-testid="skipped-chars">
          Pominięte: {skipped.join(', ')}
        </div>
      )}
    </div>
  );
}
