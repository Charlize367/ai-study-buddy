import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import QuizQuestion from '@/components/quiz-question';
import QuizResults from '@/components/quiz-results';
import { generateStudyQuiz, getStudyApiErrorMessage, type QuizQuestionData } from '@/services/study-api';

export default function QuizScreen() {
  const router = useRouter();
  const { topic: initialTopic } = useLocalSearchParams<{ topic?: string }>();
  const [topic, setTopic] = useState(typeof initialTopic === 'string' ? initialTopic : '');
  const [phase, setPhase] = useState<'setup' | 'questions' | 'results'>('setup');
  const [questions, setQuestions] = useState<QuizQuestionData[]>([]);
  const [answers, setAnswers] = useState<Array<number | null>>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  async function generateQuiz(forTopic = topic) {
    const normalizedTopic = forTopic.trim();
    if (!normalizedTopic) {
      setErrorMessage('Enter a topic to generate your quiz.');
      return;
    }

    setTopic(normalizedTopic);
    setIsGenerating(true);
    setErrorMessage('');
    try {
      const generatedQuiz = await generateStudyQuiz(normalizedTopic, QUESTION_COUNT);
      setTopic(generatedQuiz.topic);
      setQuestions(generatedQuiz.questions);
      setAnswers(Array(generatedQuiz.questions.length).fill(null));
      setCurrentQuestion(0);
      setSelectedAnswer(null);
      setPhase('questions');
    } catch (error: unknown) {
      setErrorMessage(getStudyApiErrorMessage(error, 'Could not generate a quiz. Please try again.'));
    } finally {
      setIsGenerating(false);
    }
  }

  function continueQuiz() {
    if (selectedAnswer === null) return;

    const updatedAnswers = [...answers];
    updatedAnswers[currentQuestion] = selectedAnswer;
    setAnswers(updatedAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((questionIndex) => questionIndex + 1);
      setSelectedAnswer(null);
    } else {
      setPhase('results');
    }
  }

  const clearQuiz = () => {
    setQuestions([]);
    setAnswers([]);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setErrorMessage('');
    setPhase('setup');
  };

  if (phase === 'results') {
    const score = questions.reduce(
      (total, question, index) => total + (answers[index] === question.correctAnswerIndex ? 1 : 0),
      0,
    );

    return (
      <QuizResults
        topic={topic}
        score={score}
        totalQuestions={questions.length}
        isRetrying={isGenerating}
        errorMessage={errorMessage || null}
        onRetry={() => void generateQuiz(topic)}
        onNewQuiz={() => {
          setTopic('');
          clearQuiz();
        }}
      />
    );
  }

  /* ---------- Setup screen ---------- */
  if (phase === 'setup') {
    return (
      <LinearGradient
        colors={['#E4D8FF', '#F3EEFF', '#FFFFFF']}
        locations={[0, 0.45, 1]}
        style={styles.flex}
      >
        <SafeAreaView style={styles.flex}>
          <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          >
            <View style={styles.header}>
              <Pressable
                onPress={() => router.back()}
                style={({ pressed }) => [styles.roundButton, pressed && styles.pressed]}
              >
                <Ionicons name="chevron-back" size={22} color={DEEP} />
              </Pressable>

              <View style={styles.pill}>
                <Ionicons name="sparkles" size={14} color={VIOLET} />
                <Text style={styles.pillText}>Quiz</Text>
              </View>

              <View style={styles.headerSpacer} />
            </View>

            <View style={styles.setupBody}>
              <View style={styles.halo}>
                <LinearGradient
                  colors={['#8B5CF6', '#5B33B8', '#3B1C8C']}
                  start={{ x: 0.2, y: 0 }}
                  end={{ x: 0.8, y: 1 }}
                  style={styles.orb}
                >
                  <Ionicons name="help" size={48} color="#FFFFFF" />
                </LinearGradient>
              </View>

              <Text style={styles.title}>Test what{'\n'}you know</Text>
              <Text style={styles.subtitle}>
                Pick a topic and we'll build a quick quiz for you.
              </Text>

              <View style={styles.inputCard}>
                <Text style={styles.label}>Choose a topic</Text>
                <View style={styles.inputBar}>
                  <Ionicons name="search-outline" size={18} color={SOFT} />
                  <TextInput
                    style={styles.input}
                    placeholder="e.g. Java"
                    placeholderTextColor={SOFT}
                    value={topic}
                    onChangeText={setTopic}
                    onSubmitEditing={() => void generateQuiz()}
                    returnKeyType="go"
                    maxLength={160}
                    accessibilityLabel="Quiz topic"
                  />
                </View>

                <View style={styles.countPill}>
                  <Ionicons name="list-outline" size={14} color={VIOLET} />
                  <Text style={styles.countText}>{QUESTION_COUNT} questions</Text>
                </View>
              </View>
              {errorMessage ? (
                <View style={styles.errorCard} accessibilityLiveRegion="polite">
                  <Ionicons name="alert-circle-outline" size={18} color={ERROR} />
                  <Text style={styles.errorText}>{errorMessage}</Text>
                </View>
              ) : null}
            </View>

            <View style={styles.footer}>
              <Pressable
                onPress={() => void generateQuiz()}
                disabled={isGenerating}
                style={({ pressed }) => [pressed && styles.pressed, isGenerating && styles.disabled]}
              >
                <LinearGradient
                  colors={['#4C2A9E', '#2E1470']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.primaryButton}
                >
                  <Text style={styles.primaryButtonText}>
                    {isGenerating ? 'Generating quiz...' : 'Generate Quiz'}
                  </Text>
                  <View style={styles.primaryArrow}>
                    {isGenerating ? (
                      <ActivityIndicator size="small" color={DEEP} />
                    ) : (
                      <Ionicons name="arrow-forward" size={18} color={DEEP} />
                    )}
                  </View>
                </LinearGradient>
              </Pressable>
            </View>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  /* ---------- Question screen ---------- */
  const question = questions[currentQuestion];
  if (!question) {
    return null;
  }
  const isLast = currentQuestion === questions.length - 1;
  const canContinue = selectedAnswer !== null;
  const progress = `${((currentQuestion + 1) / questions.length) * 100}%` as `${number}%`;

  return (
    <LinearGradient
      colors={['#E4D8FF', '#F3EEFF', '#FFFFFF']}
      locations={[0, 0.35, 1]}
      style={styles.flex}
    >
      <SafeAreaView style={styles.flex}>
        <View style={styles.header}>
          <Pressable
            onPress={clearQuiz}
            style={({ pressed }) => [styles.roundButton, pressed && styles.pressed]}
          >
            <Ionicons name="close" size={22} color={DEEP} />
          </Pressable>

          <View style={styles.pill}>
            <Ionicons name="sparkles" size={14} color={VIOLET} />
            <Text style={styles.pillText}>{topic || 'Quiz'}</Text>
          </View>

          <View style={styles.headerSpacer} />
        </View>

        <View style={styles.progressWrap}>
          <View style={styles.progressRow}>
            <Text style={styles.progressLabel}>
              Question {currentQuestion + 1} of {questions.length}
            </Text>
          </View>
          <View style={styles.track}>
            <LinearGradient
              colors={['#8B5CF6', '#4C2A9E']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.fill, { width: progress }]}
            />
          </View>
        </View>

        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.questionScroll}
          showsVerticalScrollIndicator={false}
        >
          <QuizQuestion
            question={question.question}
            options={question.options}
            correctAnswerIndex={question.correctAnswerIndex}
            explanation={question.explanation}
            selectedAnswer={selectedAnswer}
            showFeedback={selectedAnswer !== null}
            onSelectAnswer={setSelectedAnswer}
          />
        </ScrollView>

        <View style={styles.footer}>
          <Pressable
            onPress={continueQuiz}
            disabled={!canContinue}
            style={({ pressed }) => pressed && canContinue && styles.pressed}
          >
            <LinearGradient
              colors={canContinue ? ['#4C2A9E', '#2E1470'] : ['#CFC6E8', '#C3B8E3']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.primaryButton}
            >
              <Text style={styles.primaryButtonText}>
                {isLast ? 'View results' : selectedAnswer === question.correctAnswerIndex ? 'Next question' : 'Continue'}
              </Text>
              <View style={styles.primaryArrow}>
                <Ionicons
                  name={isLast ? 'checkmark' : 'arrow-forward'}
                  size={18}
                  color={canContinue ? DEEP : SOFT}
                />
              </View>
            </LinearGradient>
          </Pressable>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const DEEP = '#2E1470';
const VIOLET = '#6D3FD9';
const SOFT = '#8B7CB8';
const ERROR = '#B91C1C';
const QUESTION_COUNT = 5;

const styles = StyleSheet.create({
  flex: { flex: 1 },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 16,
    paddingBottom: 8,
  },

  headerSpacer: { width: 44 },

  roundButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#5B33B8',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 3,
  },

  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.75)',
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(139,92,246,0.15)',
  },

  pillText: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 13,
    color: DEEP,
  },

  /* Setup */
  setupBody: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
  },

  halo: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 6,
  },

  orb: {
    width: 112,
    height: 112,
    borderRadius: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontFamily: 'PlusJakartaSans_800ExtraBold',
    fontSize: 34,
    lineHeight: 40,
    letterSpacing: -1.3,
    color: DEEP,
    textAlign: 'center',
  },

  subtitle: {
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 15,
    lineHeight: 22,
    color: SOFT,
    textAlign: 'center',
    marginTop: 10,
    maxWidth: 270,
  },

  inputCard: {
    width: '100%',
    marginTop: 28,
    padding: 18,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderWidth: 1,
    borderColor: 'rgba(139,92,246,0.18)',
  },

  label: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 14,
    color: DEEP,
    marginBottom: 10,
  },

  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#F3EEFF',
    borderRadius: 999,
    paddingHorizontal: 18,
  },

  input: {
    flex: 1,
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 16,
    color: DEEP,
    paddingVertical: 14,
  },

  countPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    backgroundColor: '#EDE9FE',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    marginTop: 14,
  },

  countText: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 13,
    color: DEEP,
  },

  errorCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    width: '100%',
    marginTop: 14,
    padding: 14,
    borderRadius: 18,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
  },

  errorText: {
    flex: 1,
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 13,
    lineHeight: 19,
    color: ERROR,
  },

  /* Progress */
  progressWrap: {
    paddingHorizontal: 22,
    paddingTop: 12,
  },

  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  progressLabel: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 13,
    color: SOFT,
  },

  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(139,92,246,0.15)',
    overflow: 'hidden',
  },

  fill: {
    height: '100%',
    borderRadius: 4,
  },

  questionScroll: {
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 16,
  },

  /* Footer button */
  footer: {
    paddingHorizontal: 22,
    paddingTop: 8,
    paddingBottom: 20,
  },

  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingLeft: 26,
    paddingRight: 12,
    borderRadius: 999,
  },

  primaryButtonText: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 17,
    letterSpacing: -0.3,
    color: '#FFFFFF',
  },

  primaryArrow: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  pressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.9,
  },

  disabled: {
    opacity: 0.75,
  },
});