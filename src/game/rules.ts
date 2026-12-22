import { YALDA_QUESTIONS, type YaldaQuestion } from './questions';

export const POINTS_PER_QUESTION = 20;

export type GamePhase = 'title' | 'playing' | 'gameover';

export interface GameState {
  phase: GamePhase;
  currentIndex: number;
  score: number;
  correctCount: number;
  selectedOption: number | null;
}

export type GameAction =
  | { type: 'START' }
  | { type: 'PICK'; optionIndex: number }
  | { type: 'NEXT' };

export interface RankResult {
  title: string;
  note: string;
}

const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

export function getTotalMaxScore(questionCount: number = YALDA_QUESTIONS.length): number {
  return questionCount * POINTS_PER_QUESTION;
}

export function calculateProgressPercent(
  phase: GamePhase,
  currentIndex: number,
  questionCount: number = YALDA_QUESTIONS.length,
): number {
  if (phase === 'gameover') return 100;
  if (questionCount <= 0) return 0;
  return Math.max(0, Math.min(100, (currentIndex / questionCount) * 100));
}

export function getRankResult(score: number): RankResult {
  if (score >= 100) {
    return {
      title: 'لقب شما: ستاره‌ی شب یلدا',
      note: 'فوق‌العاده! هم در هندسه و نسبت‌ها دقیق بودی، هم در شانس و احتمالِ سفره‌ی یلدا.',
    };
  }
  if (score >= 60) {
    return {
      title: 'لقب شما: حافظِ ریاضی‌دان',
      note: 'خیلی خوب بود! با یک دورِ دیگر می‌توانی به امتیاز کامل برسی.',
    };
  }
  return {
    title: 'لقب شما: همراهِ سفره‌ی یلدا',
    note: 'شروعِ شیرینی بود؛ یک بار دیگر معماها را امتحان کن تا نکته‌ها کاملاً جا بیفتند.',
  };
}

export function buildFeedbackMessage(
  question: YaldaQuestion,
  selectedOption: number,
): { isCorrect: boolean; message: string } {
  const isCorrect = selectedOption === question.correctIndex;
  if (isCorrect) {
    return {
      isCorrect: true,
      message: `آفرین، درست بود! ${question.explanation}`,
    };
  }
  return {
    isCorrect: false,
    message: `پاسخ درست: «${question.options[question.correctIndex]}» — ${question.explanation}`,
  };
}

export function createInitialState(autostart = false): GameState {
  return {
    phase: autostart ? 'playing' : 'title',
    currentIndex: 0,
    score: 0,
    correctCount: 0,
    selectedOption: null,
  };
}

export function gameReducer(
  state: GameState,
  action: GameAction,
  questions: YaldaQuestion[] = YALDA_QUESTIONS,
): GameState {
  switch (action.type) {
    case 'START':
      return {
        phase: 'playing',
        currentIndex: 0,
        score: 0,
        correctCount: 0,
        selectedOption: null,
      };
    case 'PICK': {
      if (state.phase !== 'playing' || state.selectedOption !== null) {
        return state;
      }
      const question = questions[state.currentIndex];
      if (!question || action.optionIndex < 0 || action.optionIndex >= question.options.length) {
        return state;
      }
      const isCorrect = action.optionIndex === question.correctIndex;
      return {
        ...state,
        selectedOption: action.optionIndex,
        score: isCorrect ? state.score + POINTS_PER_QUESTION : state.score,
        correctCount: isCorrect ? state.correctCount + 1 : state.correctCount,
      };
    }
    case 'NEXT': {
      if (state.phase !== 'playing' || state.selectedOption === null) {
        return state;
      }
      const nextIndex = state.currentIndex + 1;
      if (nextIndex >= questions.length) {
        return {
          ...state,
          phase: 'gameover',
        };
      }
      return {
        ...state,
        currentIndex: nextIndex,
        selectedOption: null,
      };
    }
  }
}
