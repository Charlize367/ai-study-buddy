import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

const TOPICS = [
  { label: 'Biology', icon: 'leaf-outline' as const },
  { label: 'Mathematics', icon: 'calculator-outline' as const },
  { label: 'History', icon: 'time-outline' as const },
  { label: 'Physics', icon: 'planet-outline' as const },
  { label: 'Computer science', icon: 'code-slash-outline' as const },
  { label: 'Languages', icon: 'language-outline' as const },
];

const STUDY_PROMPTS = [
  {
    title: 'Explain a concept',
    subtitle: 'Get a clear, step-by-step explanation',
    icon: 'chatbubble-ellipses-outline' as const,
    prompt: 'Explain a topic I am studying in simple steps. Ask me which topic first.',
  },
  {
    title: 'Make a study plan',
    subtitle: 'Break a subject into manageable sessions',
    icon: 'calendar-outline' as const,
    prompt: 'Help me make a practical study plan. Ask me about my subject, deadline, and available study time.',
  },
  {
    title: 'Review with questions',
    subtitle: 'Practice recalling what you have learned',
    icon: 'help-circle-outline' as const,
    prompt: 'Help me actively recall what I have learned. Ask me which topic I want to review, then quiz me one question at a time.',
  },
];

export default function StudyExploreScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headingRow}>
          <View style={styles.headingIcon}>
            <Ionicons name="book-outline" size={22} color={VIOLET} />
          </View>
          <View style={styles.headingCopy}>
            <Text style={styles.eyebrow}>YOUR STUDY SPACE</Text>
            <Text style={styles.title}>Explore & learn</Text>
          </View>
        </View>
        <Text style={styles.subtitle}>Choose a subject to practice, or ask your AI tutor for help.</Text>

        <Text style={styles.sectionTitle}>Practice a topic</Text>
        <View style={styles.topicGrid}>
          {TOPICS.map((topic) => (
            <Pressable
              key={topic.label}
              accessibilityRole="button"
              onPress={() => router.push({ pathname: '/quiz', params: { topic: topic.label } })}
              style={({ pressed }) => [styles.topicCard, pressed && styles.pressed]}
            >
              <View style={styles.topicIcon}>
                <Ionicons name={topic.icon} size={20} color={VIOLET} />
              </View>
              <Text style={styles.topicLabel}>{topic.label}</Text>
              <Ionicons name="arrow-forward" size={16} color={SOFT} />
            </Pressable>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Study with your AI tutor</Text>
        <View style={styles.promptList}>
          {STUDY_PROMPTS.map((item) => (
            <Pressable
              key={item.title}
              accessibilityRole="button"
              onPress={() => router.push({ pathname: '/ask-ai', params: { prompt: item.prompt } })}
              style={({ pressed }) => [styles.promptCard, pressed && styles.pressed]}
            >
              <View style={styles.promptIcon}>
                <Ionicons name={item.icon} size={21} color={VIOLET} />
              </View>
              <View style={styles.promptCopy}>
                <Text style={styles.promptTitle}>{item.title}</Text>
                <Text style={styles.promptSubtitle}>{item.subtitle}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={SOFT} />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const DEEP = '#2E1470';
const VIOLET = '#6D3FD9';
const SOFT = '#8B7CB8';

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FBFAFF' },
  content: { paddingHorizontal: 22, paddingTop: 24, paddingBottom: 36 },
  headingRow: { flexDirection: 'row', alignItems: 'center', gap: 13 },
  headingIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#EDE9FE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headingCopy: { gap: 2 },
  eyebrow: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 10, letterSpacing: 1.2, color: VIOLET },
  title: { fontFamily: 'PlusJakartaSans_800ExtraBold', fontSize: 26, letterSpacing: -0.7, color: DEEP },
  subtitle: {
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 14,
    lineHeight: 21,
    color: SOFT,
    marginTop: 14,
    marginBottom: 28,
  },
  sectionTitle: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 17,
    color: DEEP,
    marginBottom: 13,
  },
  topicGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 30 },
  topicCard: {
    width: '48%',
    minHeight: 88,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 11,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(139,92,246,0.16)',
  },
  topicIcon: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: '#F3EEFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topicLabel: { flex: 1, fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 12, color: DEEP },
  promptList: { gap: 10 },
  promptCard: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(139,92,246,0.16)',
  },
  promptIcon: {
    width: 42,
    height: 42,
    borderRadius: 15,
    backgroundColor: '#F3EEFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  promptCopy: { flex: 1, gap: 3 },
  promptTitle: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 14, color: DEEP },
  promptSubtitle: { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 12, color: SOFT },
  pressed: { opacity: 0.8, transform: [{ scale: 0.99 }] },
});
