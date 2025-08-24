
import { ChatLayout } from "@/components/chat/chat-layout";

interface ChatPageProps {
  params: {
    id: string;
  };
}

export default function ChatPage({ params }: ChatPageProps) {
  return (
    <main className="flex h-screen flex-col items-center justify-center">
      <ChatLayout chatId={params.id} />
    </main>
  );
}
