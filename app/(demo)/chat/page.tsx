import ChatRoom from "@/components/demo/ChatRoom";

export default async function ChatPage({ searchParams }: { searchParams: Promise<{ neighbor?: string }> }) {
  const { neighbor } = await searchParams;
  return <ChatRoom initialNeighborId={neighbor} />;
}
