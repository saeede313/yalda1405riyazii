import { useEffect, useReducer, useState } from 'react';
import { AnimatedBackground } from './components/AnimatedBackground';
import { CoverScreen } from './components/CoverScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import {
  playCorrectChime,
  playFinishFanfare,
  playSoftClick,
  playWrongTone,
} from './game/audio';
import { YALDA_QUESTIONS } from './game/questions';
import { createInitialState, gameReducer } from './game/rules';

function getInitialAutostart(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('autostart') === '1';
}

export default function App() {
  const [muted, setMuted] = useState(false);
  const [state, dispatch] = useReducer(
    (prev: ReturnType<typeof createInitialState>, action: Parameters<typeof gameReducer>[1]) =>
      gameReducer(prev, action),
    undefined,
    () => createInitialState(getInitialAutostart()),
  );

  useEffect(() => {
    document.body.dataset.state = state.phase;
  }, [state.phase]);

  useEffect(() => {
    if (state.phase !== 'title') return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        playSoftClick(muted);
        dispatch({ type: 'START' });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state.phase, muted]);

  const currentQuestion = YALDA_QUESTIONS[state.currentIndex];

  const handleStart = () => {
    playSoftClick(muted);
    dispatch({ type: 'START' });
  };

  const handlePick = (optionIndex: number) => {
    if (state.selectedOption !== null || !currentQuestion) return;
    if (optionIndex === currentQuestion.correctIndex) {
      playCorrectChime(muted);
    } else {
      playWrongTone(muted);
    }
    dispatch({ type: 'PICK', optionIndex });
  };

  const handleNext = () => {
    if (state.currentIndex === YALDA_QUESTIONS.length - 1) {
      playFinishFanfare(muted);
    } else {
      playSoftClick(muted);
    }
    dispatch({ type: 'NEXT' });
  };

  const maxWidthClass =
    state.phase === 'title'
      ? 'max-w-[960px]'
      : state.phase === 'playing'
        ? 'max-w-[780px]'
        : 'max-w-[660px]';

  return (
    <>
      <AnimatedBackground />
      <main className="relative z-10 flex min-h-screen w-full items-center justify-center px-5 py-8 max-[520px]:px-3.5 max-[520px]:py-5">
        <div
          className={`yalda-glass-card relative w-full rounded-[28px] p-7 transition-[max-width] duration-300 ease-out max-[520px]:rounded-[22px] max-[520px]:p-5 ${maxWidthClass}`}
        >
          {state.phase === 'title' && <CoverScreen onStart={handleStart} />}

          {state.phase === 'playing' && currentQuestion && (
            <QuizScreen
              question={currentQuestion}
              questionIndex={state.currentIndex}
              totalQuestions={YALDA_QUESTIONS.length}
              score={state.score}
              selectedOption={state.selectedOption}
              muted={muted}
              onToggleMute={() => setMuted((prev) => !prev)}
              onPick={handlePick}
              onNext={handleNext}
            />
          )}

          {state.phase === 'gameover' && (
            <ResultScreen
              score={state.score}
              correctCount={state.correctCount}
              totalQuestions={YALDA_QUESTIONS.length}
              onReplay={handleStart}
            />
          )}
        </div>
      </main>
    </>
  );
}
