import { Key } from './Key.jsx';
import { getRowsFromLayout } from '../lib/layout.js';

export function Keyboard({ layout, highlightedKeyId = null }) {
  const rows = getRowsFromLayout(layout);

  return (
    <div className="keyboard" data-testid="keyboard">
      {rows.map((rowKeys, rowIndex) => (
        <div className="keyboard__row" key={`row-${rowIndex}`}>
          {rowKeys.map((k) => (
            <Key
              key={k.id}
              label={k.label}
              highlighted={highlightedKeyId === k.id}
              testId={`key-${k.id}`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
