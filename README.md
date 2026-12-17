# PoliMap scoring

The scoring formula and the 20 questions behind [PoliMap](https://www.thepolimap.com), a free political compass test. This is the same code the site runs, published so anyone can check how a result is calculated.

- Take the test: https://www.thepolimap.com/political-spectrum-test
- Full methodology: https://www.thepolimap.com/methodology

## The formula

The test has 20 statements: 10 on the economic axis (E1 to E10) and 10 on the social axis (S1 to S10). Each is answered on a 4-point scale with no neutral option.

1. **Input score.** Each answer becomes a number from -2 to +2. Every statement has a polarity that says which way agreement moves the score.

   | Answer            | "+" statement | "-" statement |
   | ----------------- | ------------- | ------------- |
   | Strongly disagree | -2            | +2            |
   | Somewhat disagree | -1            | +1            |
   | Somewhat agree    | +1            | -1            |
   | Strongly agree    | +2            | -2            |

2. **Axis total.** Add up the 10 input scores on each axis. The total runs from -20 to +20.

3. **Final score.** Multiply each total by 1/2 to get a coordinate from -10 to +10.

On the economic axis negative is left and positive is right. On the social axis negative is libertarian and positive is authoritarian. Every statement carries the same weight, and each axis has five "+" and five "-" statements.

## Worked example

Suppose someone answers six statements and skips the rest:

| Statement | Polarity | Answer            | Input score |
| --------- | -------- | ----------------- | ----------- |
| E1        | -        | Strongly agree    | -2          |
| E2        | +        | Somewhat agree    | +1          |
| E7        | -        | Strongly agree    | -2          |
| S1        | +        | Strongly disagree | -2          |
| S2        | -        | Strongly agree    | -2          |
| S7        | +        | Somewhat agree    | +1          |

Economic total is -3 and social total is -3, so the result is -1.5 economic, -1.5 social.

## Using the code

```ts
import { scoreAnswers } from './src/scoring';

// 1 = strongly disagree, 2 = somewhat disagree, 4 = somewhat agree, 5 = strongly agree
scoreAnswers({ E1: 5, E2: 4, E7: 5, S1: 1, S2: 5, S7: 4 });
// { economic: -1.5, social: -1.5 }
```

- [`src/quiz-questions.ts`](src/quiz-questions.ts): the 20 statements with their axis and polarity.
- [`src/scoring.ts`](src/scoring.ts): the formula.
- [`src/scoring.test.ts`](src/scoring.test.ts): tests. Run them with `npm install && npm test`.

## Licence

- The code is under the [MIT licence](LICENSE).
- The 20 statements in `src/quiz-questions.ts` are under [Creative Commons Attribution 4.0](LICENSE-QUESTIONS). If you reuse them, credit PoliMap and link to https://www.thepolimap.com.

The PoliMap name and logo are not covered by either licence.
