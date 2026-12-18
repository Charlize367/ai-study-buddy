import assert from 'node:assert/strict';
import test from 'node:test';
import { parseGeneratedQuiz, parseQuizRequest } from './studyValidation';

const validQuestion = (question: string) => ({
  question,
  options: ['First choice', 'Second choice', 'Third choice', 'Fourth choice'],
  correctAnswerIndex: 1,
  explanation: 'The second choice is correct because it matches the definition.',
});

test('parseQuizRequest trims topic and supplies the default question count', () => {
  assert.deepEqual(parseQuizRequest({ topic: '  Photosynthesis  ' }), {
    topic: 'Photosynthesis',
    questionCount: 5,
  });
});

test('parseQuizRequest rejects empty topics and out-of-range counts', () => {
  assert.equal(parseQuizRequest({ topic: '   ' }), null);
  assert.equal(parseQuizRequest({ topic: 'Biology', questionCount: 2 }), null);
  assert.equal(parseQuizRequest({ topic: 'Biology', questionCount: 11 }), null);
  assert.equal(parseQuizRequest({ topic: 'Biology', questionCount: '5' }), null);
});

test('parseGeneratedQuiz accepts a complete quiz and trims generated text', () => {
  const parsed = parseGeneratedQuiz(
    { questions: [validQuestion(' What is photosynthesis? ')] },
    1,
  );

  assert.deepEqual(parsed, [
    {
      ...validQuestion('What is photosynthesis?'),
      options: ['First choice', 'Second choice', 'Third choice', 'Fourth choice'],
    },
  ]);
});

test('parseGeneratedQuiz rejects missing fields, invalid answer indexes, and duplicate options', () => {
  assert.equal(parseGeneratedQuiz({ questions: [{ ...validQuestion('Question?'), explanation: '' }] }, 1), null);
  assert.equal(parseGeneratedQuiz({ questions: [{ ...validQuestion('Question?'), correctAnswerIndex: 4 }] }, 1), null);
  assert.equal(
    parseGeneratedQuiz({ questions: [{ ...validQuestion('Question?'), options: ['Same', 'Same', 'Other', 'Last'] }] }, 1),
    null,
  );
});

test('parseGeneratedQuiz rejects duplicate questions and incorrect question counts', () => {
  assert.equal(parseGeneratedQuiz({ questions: [validQuestion('Same question?'), validQuestion('Same question?')] }, 2), null);
  assert.equal(parseGeneratedQuiz({ questions: [validQuestion('Only one?')] }, 2), null);
});
