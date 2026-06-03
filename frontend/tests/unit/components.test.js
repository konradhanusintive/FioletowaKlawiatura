import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TextInput } from '../../src/components/TextInput.jsx';
import { OutputDisplay } from '../../src/components/OutputDisplay.jsx';

describe('TextInput', () => {
  it('calls onChange when user types', async () => {
    const onChange = jest.fn();
    render(<TextInput value="" onChange={onChange} onStart={jest.fn()} />);
    await userEvent.type(screen.getByTestId('input-field'), 'a');
    expect(onChange).toHaveBeenCalled();
  });

  it('disables input when inputDisabled is true', () => {
    render(<TextInput value="hi" onChange={jest.fn()} onStart={jest.fn()} inputDisabled />);
    expect(screen.getByTestId('input-field')).toBeDisabled();
    expect(screen.getByTestId('start-button')).not.toBeDisabled();
  });
});

describe('OutputDisplay', () => {
  it('renders empty output by default', () => {
    render(<OutputDisplay />);
    expect(screen.getByTestId('output-text')).toHaveTextContent('');
    expect(screen.queryByTestId('skipped-chars')).not.toBeInTheDocument();
  });

  it('renders skipped characters when present', () => {
    render(<OutputDisplay output="a€" skipped={['€']} />);
    expect(screen.getByTestId('skipped-chars')).toHaveTextContent('€');
  });
});
