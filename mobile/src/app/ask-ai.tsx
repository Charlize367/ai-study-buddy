import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import MarkdownText from '@/components/MarkdownText';
import { askStudyBuddy, getStudyApiErrorMessage } from '@/services/study-api';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

interface Message {
  id: string;
  message: string;
  sender: 'user' | 'ai';
  timestamp: string;
}

const makeChatSessionId = () => `student-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

export default function AskAIScreen() {
  const router = useRouter();
  const { prompt } = useLocalSearchParams<{ prompt?: string }>();
  const [chatSessionId, setChatSessionId] = useState(makeChatSessionId);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      message: 'Hello! I am your AI Study Buddy. How can I help you today?',
      sender: 'ai',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [inputText, setInputText] = useState<string>('');
  const [isAiTyping, setIsAiTyping] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    if (typeof prompt === 'string' && prompt.trim()) {
      setInputText(prompt.trim());
    }
  }, [prompt]);

  const getTimestamp = () =>
    new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

  // Adds a message to the chat
  const addMessage = (message: string, sender: 'user' | 'ai') => {
    const newMessage: Message = {
      id: Date.now().toString(),
      message,
      sender,
      timestamp: getTimestamp(),
    };

    setMessages((previousMessages) => [
      ...previousMessages,
      newMessage,
    ]);
  };

  const handleSendMessage = async (messageToSend = inputText, appendUserMessage = true) => {
    const message = messageToSend.trim();

    if (!message || isAiTyping) return;

    setIsAiTyping(true);
    setErrorMessage(null);
    if (appendUserMessage) {
      addMessage(message, 'user');
      setInputText('');
    }

    try {
      const reply = await askStudyBuddy(message, chatSessionId);
      addMessage(reply, 'ai');
    } catch (error: unknown) {
      setErrorMessage(getStudyApiErrorMessage(error, 'Could not reach the AI tutor. Please try again.'));
    } finally {
      setIsAiTyping(false);
    }
  };

  const retryLastMessage = () => {
    const lastUserMessage = [...messages].reverse().find((message) => message.sender === 'user');
    if (!lastUserMessage) return;
    void handleSendMessage(lastUserMessage.message, false);
  };

  return (
    <LinearGradient
      colors={['#E4D8FF', '#F3EEFF', '#FFFFFF']}
      locations={[0, 0.35, 1]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >

          {/* Header */}
          <View style={styles.header}>
            <Pressable
              onPress={() => router.back()}
              style={({ pressed }) => [
                styles.roundButton,
                pressed && styles.pressed,
              ]}
            >
              <Ionicons name="chevron-back" size={22} color={DEEP} />
            </Pressable>

            <View style={styles.pill}>
              <Ionicons name="sparkles" size={14} color={VIOLET} />
              <Text style={styles.pillText}>AI Study Buddy</Text>
            </View>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear conversation"
              onPress={() => {
                setMessages([
                  {
                    id: Date.now().toString(),
                    message: 'Hello! I am your AI Study Buddy. How can I help you today?',
                    sender: 'ai',
                    timestamp: getTimestamp(),
                  },
                ]);
                setChatSessionId(makeChatSessionId());
                setErrorMessage(null);
              }}
              disabled={isAiTyping}
              style={({ pressed }) => [styles.roundButton, pressed && styles.pressed]}
            >
              <Ionicons
                name="trash-outline"
                size={18}
                color={DEEP}
              />
            </Pressable>
          </View>

          {/* Messages */}
          <FlatList
            ref={flatListRef}
            style={styles.flex}
            contentContainerStyle={styles.messages}
            data={messages}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              item.sender === 'ai' ? (
                <View style={styles.aiRow}>
                  <LinearGradient
                    colors={['#E4D8FF', '#F3EEFF']}
                    style={styles.avatar}
                  >
                    <Ionicons name="sparkles" size={16} color={VIOLET} />
                  </LinearGradient>

                  <View style={styles.aiBubble}>
                    <MarkdownText content={item.message} />
                    <Text style={styles.timestamp}>
                      {item.timestamp}
                    </Text>
                  </View>
                </View>
              ) : (
                <View style={styles.userRow}>
                  <View style={styles.userBubble}>
                    <Text style={styles.userText}>
                      {item.message}
                    </Text>
                    <Text style={styles.userTimestamp}>
                      {item.timestamp}
                    </Text>
                  </View>
                </View>
              )
            )}
            ListFooterComponent={
              isAiTyping ? (
                <View style={styles.aiRow}>
                  <LinearGradient
                    colors={['#E4D8FF', '#F3EEFF']}
                    style={styles.avatar}
                  >
                    <Ionicons name="sparkles" size={16} color={VIOLET} />
                  </LinearGradient>

                  <View style={styles.aiBubble}>
                    <Text style={styles.aiText}>
                      AI is typing...
                    </Text>
                  </View>
                </View>
              ) : undefined
            }
            onContentSizeChange={() => {
              flatListRef.current?.scrollToEnd({ animated: true });
            }}
          />

          {errorMessage ? (
            <View style={styles.errorRow} accessibilityLiveRegion="polite">
              <Text style={styles.errorText}>{errorMessage}</Text>
              <Pressable onPress={retryLastMessage} accessibilityRole="button">
                <Text style={styles.retryText}>Retry</Text>
              </Pressable>
            </View>
          ) : null}

          {/* Input bar */}
          <View style={styles.inputWrap}>
            <View style={styles.inputBar}>
              <TextInput
                style={styles.input}
                placeholder="Ask a question..."
                placeholderTextColor={SOFT}
                value={inputText}
                onChangeText={setInputText}
                onSubmitEditing={() => void handleSendMessage()}
                editable={!isAiTyping}
                maxLength={4000}
                accessibilityLabel="Ask the AI tutor"
              />

              <Pressable
                onPress={() => void handleSendMessage()}
                disabled={!inputText.trim() || isAiTyping}
                style={({ pressed }) => [
                  styles.sendButton,
                  pressed && styles.pressed,
                  (!inputText.trim() || isAiTyping) && styles.sendDisabled,
                ]}
              >
                {isAiTyping ? (
                  <Ionicons name="ellipsis-horizontal" size={22} color="#FFFFFF" />
                ) : (
                  <Ionicons name="arrow-up" size={20} color="#FFFFFF" />
                )}
              </Pressable>
            </View>
          </View>

        </KeyboardAvoidingView>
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

  /* Messages */
  messages: {
    paddingHorizontal: 22,
    paddingVertical: 20,
    gap: 16,
  },

  aiRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
    maxWidth: '88%',
  },

  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  aiBubble: {
    flexShrink: 1,
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderBottomLeftRadius: 6,
    shadowColor: '#5B33B8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 2,
  },

  aiText: {
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 15,
    lineHeight: 22,
    color: DEEP,
  },

  userRow: {
    alignItems: 'flex-end',
  },

  userBubble: {
    maxWidth: '80%',
    backgroundColor: '#3B1C8C',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderBottomRightRadius: 6,
  },

  userText: {
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 15,
    lineHeight: 22,
    color: '#FFFFFF',
  },

  /* Input */
  inputWrap: {
    paddingHorizontal: 22,
    paddingTop: 8,
    paddingBottom: 16,
  },

  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    paddingLeft: 20,
    paddingRight: 6,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(139,92,246,0.18)',
    shadowColor: '#5B33B8',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
    elevation: 3,
  },

  input: {
    flex: 1,
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 15,
    color: DEEP,
    paddingVertical: 10,
  },

  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#3B1C8C',
    alignItems: 'center',
    justifyContent: 'center',
  },

  sendDisabled: {
    opacity: 0.55,
  },

  sendLoading: {
    color: '#FFFFFF',
    fontSize: 24,
    lineHeight: 28,
    fontWeight: '700',
  },

  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginHorizontal: 22,
    marginBottom: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: '#FEF2F2',
  },

  errorText: {
    flex: 1,
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 12,
    lineHeight: 18,
    color: '#991B1B',
  },

  retryText: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 13,
    color: '#6D3FD9',
  },

  pressed: {
    transform: [{ scale: 0.96 }],
    opacity: 0.9,
  },

  timestamp: {
  fontSize: 10,
  marginTop: 4,
  color: SOFT,
},

userTimestamp: {
  fontSize: 10,
  marginTop: 4,
  color: '#D8CCFF',
  textAlign: 'right',
},
});