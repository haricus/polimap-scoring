// The PoliMap scoring formula. This file is the reference implementation: the test page and
// the results page both call it, and it is published as open source alongside the questions.

import { QUIZ_QUESTIONS } from './quiz-questions';

/** 1 = Strongly disagree, 2 = Somewhat disagree, 4 = Somewhat agree, 5 = Strongly agree. */
export type AgreementLevel = 1 | 2 | 4 | 5;

export type Score = {
  /** -10 (left) to +10 (right). */
  economic: number;
  /** -10 (libertarian) to +10 (authoritarian). */
  social: number;
};

/** Raw axis totals run from -20 to +20; multiplying by 1/2 gives the -10 to +10 map range. */
export const SCALING_FACTOR = 1 / 2;

const AGREEMENT_VALUE: Record<AgreementLevel, number> = { 1: -2, 2: -1, 4: 1, 5: 2 };

const isAgreementLevel = (value: unknown): value is AgreementLevel =>
  value === 1 || value === 2 || value === 4 || value === 5;

/**
 * Step 1: turn one answer into an input score from -2 to +2. Agreeing with a "+" question
 * moves the score right or authoritarian; agreeing with a "-" question moves it left or
 * libertarian.
 */
export const inputScore = (rating: AgreementLevel, polarity: '-' | '+'): number =>
  polarity === '+' ? AGREEMENT_VALUE[rating] : -AGREEMENT_VALUE[rating];

/**
 * Steps 2 and 3: sum the input scores on each axis, then multiply by 1/2. Answers are keyed
 * by question id (E1 to E10, S1 to S10); missing or invalid answers count as zero.
 */
export const scoreAnswers = (answers: Record<string, number | undefined>): Score => {
  const raw = { economic: 0, social: 0 };

  for (const question of QUIZ_QUESTIONS) {
    const rating = answers[question.id];
    if (isAgreementLevel(rating)) raw[question.axis] += inputScore(rating, question.polarity);
  }

  return {
    economic: raw.economic * SCALING_FACTOR,
    social: raw.social * SCALING_FACTOR,
  };
};
