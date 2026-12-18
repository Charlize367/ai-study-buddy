import { Ionicons } from '@expo/vector-icons';
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { useFonts } from 'expo-font';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();
  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
  });

  if (!fontsLoaded) return null;

  return (
    <LinearGradient
      colors={['#E4D8FF', '#F3EEFF', '#FFFFFF']}
      locations={[0, 0.45, 1]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          {/* Top bar */}
          <View style={styles.topBar}>
            <View style={styles.pill}>
              <Ionicons name="sparkles" size={14} color={VIOLET} />
              <Text style={styles.pillText}>AI Study Buddy</Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Open study tools"
              onPress={() => router.push('/study')}
              style={({ pressed }) => [styles.roundButton, pressed && styles.pressed]}
            >
              <Ionicons name="book-outline" size={20} color={DEEP} />
            </Pressable>
          </View>

          {/* Hero */}
          <View style={styles.hero}>
            <View style={styles.halo}>
              <LinearGradient
                colors={['#8B5CF6', '#5B33B8', '#3B1C8C']}
                start={{ x: 0.2, y: 0 }}
                end={{ x: 0.8, y: 1 }}
                style={styles.orb}
              >
                <Ionicons name="sparkles" size={64} color="#FFFFFF" />
              </LinearGradient>
            </View>

            <Text style={styles.title}>How can I help{'\n'}you today?</Text>
            <Text style={styles.subtitle}>
              Ask anything, or test yourself with a quiz.
            </Text>
          </View>

          {/* Actions */}
          <View style={styles.actions}>
            <Pressable onPress={() => router.push('/ask-ai')} style={({ pressed }) => pressed && styles.pressed}>
              <LinearGradient
                colors={['#4C2A9E', '#2E1470']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.primaryAction}
              >
                <View style={styles.primaryIcon}>
                  <Ionicons name="chatbubble-ellipses" size={22} color="#FFFFFF" />
                </View>
                <View style={styles.actionBody}>
                  <Text style={styles.primaryTitle} >Ask AI</Text>
                  <Text style={styles.primaryHint}>Get instant help on any topic</Text>
                </View>
                <View style={styles.primaryArrow}>
                  <Ionicons name="arrow-forward" size={18} color={DEEP} />
                </View>
              </LinearGradient>
            </Pressable>

            <Pressable onPress={() => router.push('/quiz')}
              style={({ pressed }) => [styles.secondaryAction, pressed && styles.pressed]}
            >
              <View style={styles.secondaryIcon}>
                <Ionicons name="help-circle-outline" size={24} color={VIOLET} />
              </View>
              <View style={styles.actionBody}>
                <Text style={styles.secondaryTitle}>Take a Quiz</Text>
                <Text style={styles.secondaryHint}>Test what you've learned</Text>
              </View>
              <View style={styles.secondaryArrow}>
                <Ionicons name="arrow-forward" size={18} color={VIOLET} />
              </View>
            </Pressable>

            <Pressable
              onPress={() => router.push('/study')}
              style={({ pressed }) => [styles.exploreAction, pressed && styles.pressed]}
              accessibilityRole="button"
            >
              <Ionicons name="library-outline" size={19} color={VIOLET} />
              <Text style={styles.exploreActionText}>Explore study tools</Text>
              <Ionicons name="arrow-forward" size={17} color={VIOLET} />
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

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safe: { flex: 1 },

  container: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 16,
    paddingBottom: 28,
  },

  /* Top bar */
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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


  /* Hero */
  hero: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  halo: {
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: 'rgba(255,255,255,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.25,
    shadowRadius: 30,
    elevation: 6,
  },

  orb: {
    width: 158,
    height: 158,
    borderRadius: 79,
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontFamily: 'PlusJakartaSans_800ExtraBold',
    fontSize: 36,
    lineHeight: 42,
    letterSpacing: -1.4,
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
    maxWidth: 260,
  },

  /* Actions */
  actions: {
    gap: 12,
  },

  primaryAction: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 999,
    shadowColor: '#2E1470',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 18,
    elevation: 6,
  },

  primaryIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  primaryTitle: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 18,
    letterSpacing: -0.4,
    color: '#FFFFFF',
  },

  primaryHint: {
    fontFamily: 'PlusJakartaSans_400Regular',
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 1,
  },

  primaryArrow: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  secondaryAction: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderWidth: 1,
    borderColor: 'rgba(139,92,246,0.18)',
  },

  secondaryIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#EDE9FE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  secondaryTitle: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 18,
    letterSpacing: -0.4,
    color: DEEP,
  },

  secondaryHint: {
    fontFamily: 'PlusJakartaSans_400Regular',
    fontSize: 13,
    color: SOFT,
    marginTop: 1,
  },

  secondaryArrow: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EDE9FE',
    alignItems: 'center',
    justifyContent: 'center',
  },

  actionBody: { flex: 1 },

  exploreAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 13,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.64)',
    borderWidth: 1,
    borderColor: 'rgba(139,92,246,0.16)',
  },

  exploreActionText: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 14,
    color: DEEP,
  },

  pressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.9,
  },
});