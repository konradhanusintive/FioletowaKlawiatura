import { render, screen } from '@testing-library/react';
import App from '../../src/App.jsx';
import { qwertyLayout } from '../../src/lib/layout.js';

describe('App US2 - keyboard render and initial state', () => {
  it('renders complete keyboard with all keys', () => {
    render(<App />);
    expect(screen.getByTestId('keyboard')).toBeInTheDocument();
    for (const k of qwertyLayout.keys) {
      expect(screen.getByTestId(`key-${k.id}`)).toBeInTheDocument();
    }
  });

  it('has no highlighted keys on initial load', () => {
    render(<App />);
    for (const k of qwertyLayout.keys) {
      expect(screen.getByTestId(`key-${k.id}`)).not.toHaveClass('key--highlighted');
    }
  });

  it('shows empty output before submission', () => {
    render(<App />);
    expect(screen.getByTestId('output-text')).toHaveTextContent('');
    expect(screen.queryByTestId('skipped-chars')).not.toBeInTheDocument();
  });
});
