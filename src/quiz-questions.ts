// The 20 propositions of the PoliMap test, in the order they are asked. This is the single
// source for the quiz, the results page, the home-page first question and the questions page.

export type QuizAxis = "economic" | "social";

export type QuizQuestion = {
  id: string;
  topic: string;
  statement: string;
  axis: QuizAxis;
  /**
   * Which way agreement moves the score. Economic: "-" is left, "+" is right.
   * Social: "-" is libertarian, "+" is authoritarian.
   */
  polarity: "-" | "+";
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  { id: "E1", topic: "AI Infrastructure Regulation", statement: "Core AI technologies, like large foundation models, should be placed under public ownership or state control.", axis: "economic", polarity: "-" },
  { id: "E2", topic: "Business Regulation", statement: "Government regulation should be drastically reduced to allow businesses to maximize efficiency and global competitiveness.", axis: "economic", polarity: "+" },
  { id: "E3", topic: "Stakeholder Capitalism", statement: "Companies must be legally required to prioritize environmental and social welfare over maximizing shareholder profit.", axis: "economic", polarity: "-" },
  { id: "E4", topic: "Fiscal Policy", statement: "Governments should focus primarily on achieving fiscal surpluses and strictly limiting public debt.", axis: "economic", polarity: "+" },
  { id: "E5", topic: "Climate Finance", statement: "The state should use massive borrowing and guaranteed investment to fund the necessary climate transition, regardless of national debt.", axis: "economic", polarity: "-" },
  { id: "E6", topic: "Welfare Support", statement: "State welfare should be conditional and strictly temporary, requiring recipients to actively seek available work.", axis: "economic", polarity: "+" },
  { id: "E7", topic: "Wealth Taxation", statement: "Billionaires and the ultra-wealthy should face immediate, substantial taxes on their total accumulated wealth.", axis: "economic", polarity: "-" },
  { id: "E8", topic: "Trade Protectionism", statement: "Protecting domestic strategic industries through tariffs and subsidies is necessary for national security.", axis: "economic", polarity: "+" },
  { id: "E9", topic: "Universal Basic Income", statement: "Universal Basic Income (UBI) should replace most existing means-tested welfare programs.", axis: "economic", polarity: "-" },
  { id: "E10", topic: "Financial Regulation", statement: "The financial sector should be lightly regulated to promote necessary financial risk-taking and global competitiveness.", axis: "economic", polarity: "+" },
  { id: "S1", topic: "Digital Surveillance", statement: "National security justifies widespread, digital surveillance of all public communications by the state.", axis: "social", polarity: "+" },
  { id: "S2", topic: "Personal Liberty", statement: "The government has no authority to regulate personal lifestyle choices, such as drug use or private medical decisions.", axis: "social", polarity: "-" },
  { id: "S3", topic: "Traditional Values", statement: "Educational institutions must prioritize teaching traditional national values and celebrating historical achievements.", axis: "social", polarity: "+" },
  { id: "S4", topic: "Power Structures", statement: "Societal progress requires actively challenging and dismantling historical power structures based on race and gender.", axis: "social", polarity: "-" },
  { id: "S5", topic: "State Control of Information", statement: "Publishing politically critical or sensitive information that undermines trust in government should be a criminal offense.", axis: "social", polarity: "+" },
  { id: "S6", topic: "Cultural Relativism", statement: "There is no objectively superior culture; all cultures are equally valid and should not be morally judged.", axis: "social", polarity: "-" },
  { id: "S7", topic: "Justice System", statement: "The main purpose of the justice system is delivering strong punishment to ensure retribution and public deterrence.", axis: "social", polarity: "+" },
  { id: "S8", topic: "Identity-Based Organizations", statement: "Citizens should have the absolute right to form political organizations based on specific identity, ethnic, or religious affiliations.", axis: "social", polarity: "-" },
  { id: "S9", topic: "Trust in Authority", statement: "When faced with conflicting accounts of political events, citizens must generally defer to the official government position.", axis: "social", polarity: "+" },
  { id: "S10", topic: "Gun Rights", statement: "All citizens must have the unrestricted right to possess personal firearms for self-defense.", axis: "social", polarity: "-" },
];

export const QUESTION_COUNT = QUIZ_QUESTIONS.length;

export const QUESTION_POLARITY: Record<string, "-" | "+"> = Object.fromEntries(
  QUIZ_QUESTIONS.map((question) => [question.id, question.polarity])
);

/** The pole that agreeing with a question moves the result toward. */
export function agreementDirection(question: QuizQuestion): "left" | "right" | "libertarian" | "authoritarian" {
  if (question.axis === "economic") return question.polarity === "-" ? "left" : "right";
  return question.polarity === "-" ? "libertarian" : "authoritarian";
}
