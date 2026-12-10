export type ChatReply = { reply: string };

export type ChatContext = {
  features: any[];
  userLocation: {
    latitude: number;
    longitude: number;
  } | null;
  time: string;
};

const CHAT_API_URL = process.env.EXPO_PUBLIC_CHAT_API_URL;

export async function sendChatMessage(
  message: string,
  context: ChatContext,
): Promise<ChatReply> {

  const body = {
    question: message,
    ...context,
  };

  const res = await fetch(`${CHAT_API_URL}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    console.log("Backend status:", res.status);
    throw new Error("Chat service unavailable");
  }

  const data = await res.json();

  return { reply: data.answer };
}