import { useEffect, useReducer } from 'react';
import { CoverScreen } from './components/CoverScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { YALDA_QUESTIONS } from './game/questions';
import { createInitialState, gameReducer } from './game/rules';

function getInitialAutostart(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('autostart') === '1';
}

export default function App() {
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
        dispatch({ type: 'START' });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state.phase]);

  const currentQuestion = YALDA_QUESTIONS[state.currentIndex];
  const isGameMode = state.phase === 'playing';

  return (
    <main className="flex min-h-screen w-full items-center justify-center px-[18px] py-[18px]">
      <div
        className={`yalda-frame relative w-full rounded-[26px] px-6 pt-7 pb-[26px] transition-[max-width] duration-200 max-[520px]:px-[18px] max-[520px]:py-[22px] ${
          isGameMode ? 'max-w-[660px]' : 'max-w-[520px]'
        }`}
      >
        {state.phase === 'title' && (
          <CoverScreen onStart={() => dispatch({ type: 'START' })} />
        )}

        {state.phase === 'playing' && currentQuestion && (
          <QuizScreen
            question={currentQuestion}
            questionIndex={state.currentIndex}
            totalQuestions={YALDA_QUESTIONS.length}
            score={state.score}
            selectedOption={state.selectedOption}
            onPick={(optionIndex) => dispatch({ type: 'PICK', optionIndex })}
            onNext={() => dispatch({ type: 'NEXT' })}
          />
        )}

        {state.phase === 'gameover' && (
          <ResultScreen
            score={state.score}
            totalQuestions={YALDA_QUESTIONS.length}
            onReplay={() => dispatch({ type: 'START' })}
          />
        )}
      </div>
    </main>
  );
}
