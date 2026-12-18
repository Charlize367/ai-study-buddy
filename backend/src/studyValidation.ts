export interface QuizQuestion {
  question: string;
  options: [string, string, string, string];
  correctAnswerIndex: number;
  explanation: string;
}

export interface QuizRequest {
  topic: string;
  questionCount: number;
}

const DEFAULT_QUESTION_COUNT = 5;
const MIN_QUESTION_COUNT = 3;
const MAX_QUESTION_COUNT = 10;
const MAX_TOPIC_LENGTH = 160;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function parseQuizRequest(body: unknown): QuizRequest | null {
  if (!isRecord(body) || typeof body.topic !== 'string') {
    return null;
  }

  const topic = body.topic.trim();
  const questionCount = body.questionCount ?? DEFAULT_QUESTION_COUNT;

  if (
    topic.length === 0 ||
    topic.length > MAX_TOPIC_LENGTH ||
    typeof questionCount !== 'number' ||
    !Number.isInteger(questionCount) ||
    questionCount < MIN_QUESTION_COUNT ||
    questionCount > MAX_QUESTION_COUNT
  ) {
    return null;
  }

  return { topic, questionCount };
}

export function parseGeneratedQuiz(value: unknown, expectedQuestionCount: number): QuizQuestion[] | null {
  if (!isRecord(value) || !Array.isArray(value.questions) || value.questions.length !== expectedQuestionCount) {
    return null;
  }

  const questions: QuizQuestion[] = [];
  const seenQuestions = new Set<string>();

  for (const candidate of value.questions) {
    if (!isRecord(candidate)) {
      return null;
    }

    const { question, options, correctAnswerIndex, explanation } = candidate;
    if (
      typeof question !== 'string' ||
      question.trim().length < 8 ||
      question.trim().length > 500 ||
      !Array.isArray(options) ||
      options.length !== 4 ||
      !options.every((option) => typeof option === 'string' && option.trim().length > 0 && option.trim().length <= 240) ||
      typeof correctAnswerIndex !== 'number' ||
      !Number.isInteger(correctAnswerIndex) ||
      correctAnswerIndex < 0 ||
      correctAnswerIndex >= options.length ||
      typeof explanation !== 'string' ||
      explanation.trim().length < 8 ||
      explanation.trim().length > 1000
    ) {
      return null;
    }

    const normalizedOptions = options.map((option) => option.trim());
    if (new Set(normalizedOptions.map((option) => option.toLocaleLowerCase())).size !== 4) {
      return null;
    }

    const normalizedQuestion = question.trim().toLocaleLowerCase();
    if (seenQuestions.has(normalizedQuestion)) {
      return null;
    }
    seenQuestions.add(normalizedQuestion);

    questions.push({
      question: question.trim(),
      options: normalizedOptions as QuizQuestion['options'],
      correctAnswerIndex,
      explanation: explanation.trim(),
    });
  }

  return questions;
}
