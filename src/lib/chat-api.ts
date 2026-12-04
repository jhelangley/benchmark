export type ChatReply = { reply: string };

// Replace the body of this function when the Python service is running.
export async function sendChatMessage(message: string): Promise<ChatReply> {
  await new Promise((resolve) => setTimeout(resolve, 2000)); // fake thinking time
  return { reply: `You asked: "${message}". Real recommendations will appear here.` };

  // Real version:
  // const res = await fetch(`${CHAT_API_URL}/chat`, {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify({ message }),
  // });
  // if (!res.ok) throw new Error("Chat service unavailable");
  // return (await res.json()) as ChatReply;
}