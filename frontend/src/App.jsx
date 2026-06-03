import { useCallback, useRef, useState } from 'react';
import { Keyboard } from './components/Keyboard.jsx';
import { TextInput } from './components/TextInput.jsx';
import { OutputDisplay } from './components/OutputDisplay.jsx';
import { qwertyLayout } from './lib/layout.js';
import { buildKeyPressSequence, accumulateOutput } from './lib/typingEngine.js';
import { createPlayback } from './lib/playback.js';
import { shouldStartPlayback } from './lib/startGuard.js';
import './styles/theme.css';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [highlightedKeyId, setHighlightedKeyId] = useState(null);
  const [output, setOutput] = useState('');
  const [skipped, setSkipped] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const playbackRef = useRef(null);
  const processedEventsRef = useRef([]);

  const handleStart = useCallback(() => {
    if (!shouldStartPlayback(inputText, isPlaying)) {
      return;
    }

    const events = buildKeyPressSequence(inputText, qwertyLayout);
    processedEventsRef.current = [];

    playbackRef.current?.stop();
    playbackRef.current = createPlayback(events, {
      onStep: (event) => {
        processedEventsRef.current.push(event);
        setHighlightedKeyId(event.type === 'press' ? event.keyId : null);
        const result = accumulateOutput(processedEventsRef.current);
        setOutput(result.output);
        setSkipped(result.skipped);
      },
      onComplete: () => {
        setHighlightedKeyId(null);
        setIsPlaying(false);
      },
    });

    setIsPlaying(true);
    setOutput('');
    setSkipped([]);
    setHighlightedKeyId(null);
    playbackRef.current.start();
  }, [inputText, isPlaying]);

  return (
    <main className="app" data-testid="app">
      <h1>FioletowaKlawiatura</h1>
      <TextInput
        value={inputText}
        onChange={setInputText}
        onStart={handleStart}
        inputDisabled={isPlaying}
      />
      <OutputDisplay output={output} skipped={skipped} />
      <Keyboard layout={qwertyLayout} highlightedKeyId={highlightedKeyId} />
    </main>
  );
}
