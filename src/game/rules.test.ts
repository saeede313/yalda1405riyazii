import test from 'node:test';
import assert from 'node:assert/strict';
import { YALDA_QUESTIONS } from './questions';
import {
  POINTS_PER_QUESTION,
  buildFeedbackMessage,
  calculateProgressPercent,
  createInitialState,
  gameReducer,
  getRankResult,
  getTotalMaxScore,
  toPersianDigits,
} from './rules';

test('toPersianDigits converts ASCII numerals to Persian numerals', () => {
  assert.equal(toPersianDigits(0), '۰');
  assert.equal(toPersianDigits(120), '۱۲۰');
  assert.equal(toPersianDigits('معمای 4 از 6'), 'معمای ۴ از ۶');
});

test('all 6 questions have valid options, custom artwork, and accurate answers', () => {
  assert.equal(YALDA_QUESTIONS.length, 6);
  const seenImages = new Set<string>();
  for (const q of YALDA_QUESTIONS) {
    assert.equal(q.options.length, 4);
    assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
    assert.ok(q.explanation.length > 10);
    assert.ok(q.imageUrl.startsWith('/src/assets/images/'));
    assert.ok(q.imageAlt.length > 8);
    assert.ok(!seenImages.has(q.imageUrl), `Duplicate image URL for question ${q.id}`);
    seenImages.add(q.imageUrl);
  }
  // Q5 fix verification: 15 pistachios out of 30 nuts = 1 to 2 (index 1)
  assert.equal(YALDA_QUESTIONS[4].options[YALDA_QUESTIONS[4].correctIndex], '۱ به ۲');
  // Q6 verification: (3 hopeful + 1 wise) / 8 = 4 / 8 = 1 to 2 (index 1)
  assert.equal(YALDA_QUESTIONS[5].options[YALDA_QUESTIONS[5].correctIndex], '۱ به ۲');
});

test('scoring and progression across full perfect run', () => {
  let state = createInitialState(false);
  assert.equal(state.phase, 'title');
  assert.equal(getTotalMaxScore(), 120);

  state = gameReducer(state, { type: 'START' });
  assert.equal(state.phase, 'playing');
  assert.equal(state.currentIndex, 0);
  assert.equal(state.score, 0);

  for (let idx = 0; idx < YALDA_QUESTIONS.length; idx += 1) {
    const q = YALDA_QUESTIONS[idx];
    assert.equal(
      calculateProgressPercent(state.phase, state.currentIndex),
      (idx / YALDA_QUESTIONS.length) * 100,
    );

    state = gameReducer(state, { type: 'PICK', optionIndex: q.correctIndex });
    assert.equal(state.score, (idx + 1) * POINTS_PER_QUESTION);
    // Double-picking same question is ignored
    const afterDoublePick = gameReducer(state, { type: 'PICK', optionIndex: (q.correctIndex + 1) % 4 });
    assert.equal(afterDoublePick.score, state.score);

    state = gameReducer(state, { type: 'NEXT' });
  }

  assert.equal(state.phase, 'gameover');
  assert.equal(state.score, 120);
  assert.equal(state.correctCount, 6);
  assert.equal(calculateProgressPercent(state.phase, state.currentIndex), 100);
});

test('incorrect answer does not add points and shows correct option in feedback', () => {
  const q = YALDA_QUESTIONS[2]; // 360/45 = 8 guests (index 1)
  const wrongPick = buildFeedbackMessage(q, 0);
  assert.equal(wrongPick.isCorrect, false);
  assert.ok(wrongPick.message.includes('۸ مهمان'));

  const rightPick = buildFeedbackMessage(q, q.correctIndex);
  assert.equal(rightPick.isCorrect, true);
  assert.ok(rightPick.message.startsWith('آفرین'));

  let state = createInitialState(true);
  state = gameReducer(state, { type: 'PICK', optionIndex: 2 }); // wrong for Q1
  assert.equal(state.score, 0);
  assert.equal(state.correctCount, 0);
});

test('rank thresholds return expected Persian titles', () => {
  assert.equal(getRankResult(120).title, 'لقب شما: ستاره‌ی شب یلدا');
  assert.equal(getRankResult(100).title, 'لقب شما: ستاره‌ی شب یلدا');
  assert.equal(getRankResult(80).title, 'لقب شما: حافظِ ریاضی‌دان');
  assert.equal(getRankResult(60).title, 'لقب شما: حافظِ ریاضی‌دان');
  assert.equal(getRankResult(40).title, 'لقب شما: همراهِ سفره‌ی یلدا');
  assert.equal(getRankResult(0).title, 'لقب شما: همراهِ سفره‌ی یلدا');
});
