export type ChatReply = { reply: string };
import { Share } from "react-native";

export type ChatContext = {
  features: any[];
  userLocation: {
    latitude: number;
    longitude: number;
  } | null;
  time: string;
};

// Replace the body of this function when the Python service is running.
export async function sendChatMessage(
  message: string,
  context: ChatContext,
): Promise<ChatReply> {
  const body = {
    question: message,
    ...context,
  };

  await Share.share({
    message: JSON.stringify(body, null, 2),
  });

  console.log("Chat question:", body.question);
  console.log("Features sent:", body.features.length);
  console.log("Location sent:", body.userLocation);
  console.log("Time sent:", body.time);

  await new Promise((resolve) => setTimeout(resolve, 2000)); // fake thinking time
  return {
    reply: `You asked: "${message}". I received ${body.features.length} nearby amenities.`,
  };

  // Real version:
  // const res = await fetch(`${CHAT_API_URL}/chat`, {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify({ message }),
  // });
  // if (!res.ok) throw new Error("Chat service unavailable");
  // return (await res.json()) as ChatReply;
}
