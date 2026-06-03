import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../src/App.jsx';

jest.useFakeTimers();

describe('App US1 - typing playback', () => {
  it('renders text input and start button', () => {
    render(<App />);
    expect(screen.getByTestId('input-field')).toBeInTheDocument();
    expect(screen.getByTestId('start-button')).toBeInTheDocument();
  });

  it('disables start when input is empty', () => {
    render(<App />);
    expect(screen.getByTestId('start-button')).toBeDisabled();
  });

  it('plays back text highlighting keys and building output', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    render(<App />);

    await user.type(screen.getByTestId('input-field'), 'hi');
    await user.click(screen.getByTestId('start-button'));

    jest.advanceTimersByTime(200);
    await waitFor(() => {
      expect(screen.getByTestId('key-key-h')).toHaveClass('key--highlighted');
    });

    jest.advanceTimersByTime(200);
    await waitFor(() => {
      expect(screen.getByTestId('output-text')).toHaveTextContent('hi');
    });
  });

  it('shows skipped characters', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    render(<App />);

    await user.type(screen.getByTestId('input-field'), 'a€');
    await user.click(screen.getByTestId('start-button'));

    jest.advanceTimersByTime(600);
    await waitFor(() => {
      expect(screen.getByTestId('skipped-chars')).toHaveTextContent('€');
    });
  });

  it('does not start playback when input is empty', async () => {
    render(<App />);
    expect(screen.getByTestId('start-button')).toBeDisabled();
  });

  it('does not restart when already playing', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    render(<App />);

    await user.type(screen.getByTestId('input-field'), 'hi');
    await user.click(screen.getByTestId('start-button'));
    await user.click(screen.getByTestId('start-button'));

    jest.advanceTimersByTime(200);
    await waitFor(() => {
      expect(screen.getByTestId('output-text')).toHaveTextContent('h');
    });
  });
});
