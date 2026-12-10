import { useRef, useState, useEffect } from "react";
import { FlatList, KeyboardAvoidingView, Platform, Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/hooks/use-theme";
import ScreenHeader from "@/components/screen-header";
import ChatBubble from "@/components/Chat/chat-bubble";
import ChatInput from "@/components/Chat/chat-input";
import { sendChatMessage } from "@/lib/chat-api";
import { useSearch } from "@/context/search-context";
import { prepareChatData } from '@/services/chatDataPrep';

type Message = { id: string; from: "bot" | "user"; text: string };

const greeting: Message[] = [
  { id: "g1", from: "bot", text: "Hello! I'm Benchy 🌳 I'm here to help you find the perfect bench." },
  {
    id: "g2",
    from: "bot",
    text: "Looking for somewhere sunny or shady to sit? Just ask me! I'll recommend nearby benches and tell you how far away they are.",
  },
];



export default function ChatScreen() {
  const t = useTheme();

  const {
    nearbyFeatures,
    userLocation,
    time
} = useSearch();


  /* The three pieces of state are set for the intial bot message at the start of every new chat,
  the current messeage in the reply, and the whether the message is currently being sent */
  const [messages, setMessages] = useState<Message[]>(greeting);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const listRef = useRef<FlatList<Message>>(null);

  const scrollToEnd = () => listRef.current?.scrollToEnd({ animated: true }); // scrolls the chat to the current/latest message

  // handleSend runs when a response is sent by the user.
  async function handleSend() {
    const text = draft.trim(); 
    if (!text || sending) return; // if a message is sent with no text, nothing happens.

    /* setMessages runs which updates the message state(array) with the latest response.
    a unique id is created based on the time the repsonse was sent */
    setMessages((prev) => [...prev, { id: `u${Date.now()}`, from: "user", text }]);
    setDraft(""); // clears the input text
    setSending(true); // disables the ability to send another message, updating the sending state to be true.

    try {
      /* sendChatMessage returns the bots reponse with a 800ms delay hence the await.
      The users message is added as part of the bots repsonse (for now) */
      const chatData = prepareChatData(
        nearbyFeatures,
        time,
        userLocation
    );
    
    const { reply } = await sendChatMessage(text, {
        features: chatData,
        userLocation,
        time: time.toISOString()
    });
    
      setMessages((prev) => [...prev, { id: `b${Date.now()}`, from: "bot", text: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: `e${Date.now()}`, from: "bot", text: "Sorry, I couldn't reach Benchy. Please try again." },
      ]);
    } finally {
      setSending(false);
    }
  }

  return (
    <SafeAreaView edges={["top", "bottom"]} style={[styles.safe, { backgroundColor: t.background }]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <FlatList
          ref={listRef}
          style={styles.flex}
          data={messages}
          keyExtractor={(m) => m.id}
          contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          onContentSizeChange={scrollToEnd}
          ListHeaderComponent={
            <>
              <ScreenHeader title="Benchmark" />
              <Text style={[styles.label, { color: t.mutedText }]}>AI-powered chatbot</Text>
            </>
          }
          renderItem={({ item }) => (
            <View style={styles.row}>
              <ChatBubble from={item.from} text={item.text} />
            </View>
          )}
          ListFooterComponent={
            sending ? (
              <View style={styles.row}>
                <ChatBubble from="bot" text="Benchy is thinking…" />
              </View>
            ) : undefined
          }
        />

        <View style={styles.inputWrap}>
          <ChatInput value={draft} onChangeText={setDraft} onSend={handleSend} disabled={sending} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  flex: { flex: 1 },
  label: { paddingHorizontal: 16, paddingTop: 8 },
  list: { paddingBottom: 16, gap: 12 },
  row: { paddingHorizontal: 16 },
  inputWrap: { padding: 16 },
});