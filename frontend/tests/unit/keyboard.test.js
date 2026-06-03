import { render, screen } from '@testing-library/react';
import { Key } from '../../src/components/Key.jsx';
import { Keyboard } from '../../src/components/Keyboard.jsx';
import { qwertyLayout } from '../../src/lib/layout.js';

describe('Key', () => {
  it('renders label', () => {
    render(<Key label="a" testId="key-key-a" />);
    expect(screen.getByTestId('key-key-a')).toHaveTextContent('a');
  });

  it('applies highlighted class when highlighted', () => {
    render(<Key label="a" highlighted testId="key-key-a" />);
    expect(screen.getByTestId('key-key-a')).toHaveClass('key--highlighted');
  });
});

describe('Keyboard', () => {
  it('renders all keys from layout data', () => {
    render(<Keyboard layout={qwertyLayout} />);
    expect(screen.getByTestId('keyboard')).toBeInTheDocument();
    for (const k of qwertyLayout.keys) {
      expect(screen.getByTestId(`key-${k.id}`)).toBeInTheDocument();
    }
  });

  it('highlights the specified key', () => {
    render(<Keyboard layout={qwertyLayout} highlightedKeyId="key-h" />);
    expect(screen.getByTestId('key-key-h')).toHaveClass('key--highlighted');
    expect(screen.getByTestId('key-key-a')).not.toHaveClass('key--highlighted');
  });
});
