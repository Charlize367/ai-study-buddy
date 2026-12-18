import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type QuizQuestionProps = {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  selectedAnswer: number | null;
  showFeedback: boolean;
  onSelectAnswer: (answerIndex: number) => void;
};

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

export default function QuizQuestion({
  question,
  options,
  correctAnswerIndex,
  explanation,
  selectedAnswer,
  showFeedback,
  onSelectAnswer,
}: QuizQuestionProps) {
  return (
    <View>
      <Text style={styles.question}>{question}</Text>

      <View style={styles.options}>
        {options.map((option, index) => {
          const selected = selectedAnswer === index;
          const correct = index === correctAnswerIndex;

          return (
            <Pressable
              key={option}
              onPress={() => onSelectAnswer(index)}
              accessibilityRole="button"
              accessibilityState={{ selected, disabled: showFeedback }}
              disabled={showFeedback}
              style={({ pressed }) => [
                styles.option,
                selected && styles.optionSelected,
                showFeedback && correct && styles.optionCorrect,
                showFeedback && selected && !correct && styles.optionIncorrect,
                pressed && styles.pressed,
              ]}
            >
              <View
                style={[
                  styles.letter,
                  selected && styles.letterSelected,
                  showFeedback && correct && styles.letterCorrect,
                  showFeedback && selected && !correct && styles.letterIncorrect,
                ]}
              >
                <Text
                  style={[
                    styles.letterText,
                    selected && styles.letterTextSelected,
                    showFeedback && correct && styles.answerTextCorrect,
                    showFeedback && selected && !correct && styles.answerTextIncorrect,
                  ]}
                >
                  {LETTERS[index]}
                </Text>
              </View>

              <Text
                style={[
                  styles.optionText,
                  showFeedback && correct && styles.answerTextCorrect,
                  showFeedback && selected && !correct && styles.answerTextIncorrect,
                ]}
              >
                {option}
              </Text>

              {showFeedback && correct && (
                <Ionicons name="checkmark-circle" size={22} color={GREEN} />
              )}
              {showFeedback && selected && !correct && (
                <Ionicons name="close-circle" size={22} color={RED} />
              )}
            </Pressable>
          );
        })}
      </View>

      {showFeedback && (
        <View style={styles.feedback} accessibilityLiveRegion="polite">
          <Text style={styles.feedbackTitle}>
            {selectedAnswer === correctAnswerIndex ? 'Correct!' : 'Not quite — review this answer'}
          </Text>
          <Text style={styles.feedbackAnswer}>
            Correct answer: {options[correctAnswerIndex]}
          </Text>
          <Text style={styles.feedbackExplanation}>{explanation}</Text>
        </View>
      )}
    </View>
  );
}

const DEEP = '#2E1470';
const VIOLET = '#6D3FD9';
const GREEN = '#15803D';
const RED = '#B91C1C';

const styles = StyleSheet.create({
  question: {
    fontFamily: 'PlusJakartaSans_800ExtraBold',
    fontSize: 26,
    lineHeight: 33,
    letterSpacing: -0.9,
    color: DEEP,
  },

  options: {
    marginTop: 28,
    gap: 12,
  },

  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderWidth: 1.5,
    borderColor: 'rgba(139,92,246,0.15)',
  },

  optionSelected: {
    backgroundColor: '#F1EBFF',
    borderColor: VIOLET,
  },

  optionCorrect: {
    backgroundColor: '#ECFDF3',
    borderColor: GREEN,
  },

  optionIncorrect: {
    backgroundColor: '#FEF2F2',
    borderColor: RED,
  },

  letter: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#EDE9FE',
    alignItems: 'center',
    justifyContent: 'center',
  },

  letterSelected: {
    backgroundColor: VIOLET,
  },

  letterCorrect: {
    backgroundColor: GREEN,
  },

  letterIncorrect: {
    backgroundColor: RED,
  },

  letterText: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 14,
    color: VIOLET,
  },

  letterTextSelected: {
    color: '#FFFFFF',
  },

  answerTextCorrect: {
    color: GREEN,
  },

  answerTextIncorrect: {
    color: RED,
  },

  optionText: {
    flex: 1,
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 15,
    lineHeight: 21,
    color: DEEP,
  },

  pressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.9,
  },

  feedback: {
    marginTop: 20,
    padding: 18,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderWidth: 1,
    borderColor: 'rgba(139,92,246,0.18)',
    gap: 6,
  },

  feedbackTitle: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 16,
    color: DEEP,
  },

  feedbackAnswer: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
    color: GREEN,
  },

  feedbackExplanation: {
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 14,
    lineHeight: 21,
    color: DEEP,
  },
});