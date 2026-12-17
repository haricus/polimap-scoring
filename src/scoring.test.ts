import { describe, expect, it } from 'vitest';
import { QUIZ_QUESTIONS } from './quiz-questions';
import { inputScore, scoreAnswers, type AgreementLevel } from './scoring';

const answerAll = (pick: (polarity: '-' | '+') => AgreementLevel): Record<string, number> =>
  Object.fromEntries(QUIZ_QUESTIONS.map((question) => [question.id, pick(question.polarity)]));

describe('inputScore', () => {
  it('maps agreement to -2..+2 and reverses it for "-" questions', () => {
    expect(([1, 2, 4, 5] as const).map((rating) => inputScore(rating, '+'))).toEqual([-2, -1, 1, 2]);
    expect(([1, 2, 4, 5] as const).map((rating) => inputScore(rating, '-'))).toEqual([2, 1, -1, -2]);
  });
});

describe('scoreAnswers', () => {
  it('has 10 questions per axis, balanced 5/5 by polarity', () => {
    for (const axis of ['economic', 'social'] as const) {
      const onAxis = QUIZ_QUESTIONS.filter((question) => question.axis === axis);
      expect(onAxis).toHaveLength(10);
      expect(onAxis.filter((question) => question.polarity === '+')).toHaveLength(5);
    }
  });

  it('reaches +10 / +10 when every answer points right and authoritarian', () => {
    expect(scoreAnswers(answerAll((polarity) => (polarity === '+' ? 5 : 1)))).toEqual({ economic: 10, social: 10 });
  });

  it('reaches -10 / -10 when every answer points left and libertarian', () => {
    expect(scoreAnswers(answerAll((polarity) => (polarity === '+' ? 1 : 5)))).toEqual({ economic: -10, social: -10 });
  });

  it('cancels to the centre when every statement gets the same answer', () => {
    expect(scoreAnswers(answerAll(() => 5))).toEqual({ economic: 0, social: 0 });
    expect(scoreAnswers(answerAll(() => 1))).toEqual({ economic: 0, social: 0 });
  });

  it('scores a mixed set of answers', () => {
    // Economic: E1 strongly agree (-2), E2 somewhat agree (+1), E7 strongly agree (-2) = -3, halved.
    // Social: S1 strongly disagree (-2), S2 strongly agree (-2), S7 somewhat agree (+1) = -3, halved.
    expect(scoreAnswers({ E1: 5, E2: 4, E7: 5, S1: 1, S2: 5, S7: 4 })).toEqual({ economic: -1.5, social: -1.5 });
  });

  it('counts missing or invalid answers as zero', () => {
    expect(scoreAnswers({})).toEqual({ economic: 0, social: 0 });
    expect(scoreAnswers({ E2: 3, S1: 9, X1: 5 })).toEqual({ economic: 0, social: 0 });
  });
});
