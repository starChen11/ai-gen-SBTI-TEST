import React, { useState, useCallback } from 'react';
import IntroScreen from './components/IntroScreen';
import TestScreen from './components/TestScreen';
import ResultScreen from './components/ResultScreen';
import { ComputeResultOutput } from './data/types';
import { computeResult } from './data/logic';
import './styles/global.less';

type Screen = 'intro' | 'test' | 'result';

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('intro');
  const [result, setResult] = useState<ComputeResultOutput | null>(null);
  const [testKey, setTestKey] = useState(0);

  const handleStart = useCallback(() => {
    setTestKey(k => k + 1);
    setScreen('test');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSubmit = useCallback((answers: Record<string, number>) => {
    const r = computeResult(answers);
    setResult(r);
    setScreen('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleHome = useCallback(() => {
    setScreen('intro');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="shell">
      {screen === 'intro' && <IntroScreen onStart={handleStart} />}
      {screen === 'test' && (
        <TestScreen key={testKey} onSubmit={handleSubmit} onBack={handleHome} />
      )}
      {screen === 'result' && result && (
        <ResultScreen result={result} onRestart={handleStart} onHome={handleHome} />
      )}
    </div>
  );
};

export default App;
