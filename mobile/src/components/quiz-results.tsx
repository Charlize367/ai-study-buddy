import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ActivityIndicator, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

type QuizResultsProps = {
  topic: string;
  score: number;
  totalQuestions: number;
  isRetrying: boolean;
  errorMessage: string | null;
  onRetry: () => void;
  onNewQuiz: () => void;
};

export default function QuizResults({
  topic,
  score,
  totalQuestions,
  isRetrying,
  errorMessage,
  onRetry,
  onNewQuiz,
}: QuizResultsProps) {
  const percentage = totalQuestions === 0 ? 0 : Math.round((score / totalQuestions) * 100);
  const summary =
    percentage >= 80
      ? 'Excellent work — you know this topic well.'
      : percentage >= 50
        ? 'Good progress. A little more practice will help.'
        : 'Keep going. Review the explanations and try again.';

  return (
    <LinearGradient
      colors={['#E4D8FF', '#F3EEFF', '#FFFFFF']}
      locations={[0, 0.45, 1]}
      style={styles.flex}
    >
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          <View style={styles.pill}>
            <Ionicons name="sparkles" size={14} color={VIOLET} />
            <Text style={styles.pillText}>Quiz complete</Text>
          </View>

          <View style={styles.hero}>
            <View style={styles.scoreHalo}>
              <LinearGradient
                colors={['#8B5CF6', '#5B33B8', '#3B1C8C']}
                style={styles.scoreCircle}
              >
                <Text style={styles.score}>{score}/{totalQuestions}</Text>
                <Text style={styles.scoreLabel}>correct</Text>
              </LinearGradient>
            </View>
            <Text style={styles.title}>Nice work!</Text>
            <Text style={styles.topic}>{topic}</Text>
            <Text style={styles.summary}>{summary}</Text>
            <View style={styles.percentPill}>
              <Ionicons name="trending-up" size={17} color={VIOLET} />
              <Text style={styles.percentText}>{percentage}% score</Text>
            </View>
          </View>

          <View style={styles.actions}>
            {errorMessage ? (
              <View style={styles.errorCard} accessibilityLiveRegion="polite">
                <Ionicons name="alert-circle-outline" size={18} color={ERROR} />
                <Text style={styles.errorText}>{errorMessage}</Text>
              </View>
            ) : null}
            <Pressable
              accessibilityRole="button"
              onPress={onRetry}
              disabled={isRetrying}
              style={({ pressed }) => [pressed && styles.pressed]}
            >
              <LinearGradient
                colors={['#4C2A9E', '#2E1470']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.primaryButton}
              >
                <Text style={styles.primaryButtonText}>
                  {isRetrying ? 'Generating quiz...' : 'Try this topic again'}
                </Text>
                <View style={styles.primaryArrow}>
                  {isRetrying ? <ActivityIndicator size="small" color={DEEP} /> : <Ionicons name="refresh" size={18} color={DEEP} />}
                </View>
              </LinearGradient>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={onNewQuiz}
              disabled={isRetrying}
              style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}
            >
              <Ionicons name="create-outline" size={20} color={VIOLET} />
              <Text style={styles.secondaryButtonText}>Choose another topic</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const DEEP = '#2E1470';
const VIOLET = '#6D3FD9';
const SOFT = '#8B7CB8';
const ERROR = '#B91C1C';

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safe: { flex: 1 },
  container: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 16,
    paddingBottom: 24,
  },
  pill: {
    alignSelf: 'center',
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
  hero: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreHalo: {
    width: 184,
    height: 184,
    borderRadius: 92,
    backgroundColor: 'rgba(255,255,255,0.65)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 26,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 5,
  },
  scoreCircle: {
    width: 144,
    height: 144,
    borderRadius: 72,
    alignItems: 'center',
    justifyContent: 'center',
  },
  score: {
    fontFamily: 'PlusJakartaSans_800ExtraBold',
    fontSize: 38,
    color: '#FFFFFF',
  },
  scoreLabel: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
  },
  title: {
    fontFamily: 'PlusJakartaSans_800ExtraBold',
    fontSize: 34,
    color: DEEP,
    letterSpacing: -1,
  },
  topic: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 16,
    color: VIOLET,
    marginTop: 6,
    textAlign: 'center',
  },
  summary: {
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 15,
    lineHeight: 22,
    color: SOFT,
    textAlign: 'center',
    maxWidth: 280,
    marginTop: 10,
  },
  percentPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 16,
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: '#EDE9FE',
  },
  percentText: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 14,
    color: DEEP,
  },
  actions: { gap: 12 },
  errorCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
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
    fontSize: 16,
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
  secondaryButton: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.84)',
    borderWidth: 1,
    borderColor: 'rgba(139,92,246,0.2)',
  },
  secondaryButtonText: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 15,
    color: DEEP,
  },
  pressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.9,
  },
});
