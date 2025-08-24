
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bot, PlusCircle } from 'lucide-react';
import { NewChatDialog } from '@/components/chat/new-chat-dialog';
import type { Chat } from '@/types';

export default function Home() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const savedChats = localStorage.getItem('chats');
    if (savedChats) {
      setChats(JSON.parse(savedChats));
    } else {
      // Initialize with a default chat if none exist
      const defaultChat: Chat = {
        id: '0001',
        assistantName: 'GradientChat',
        assistantAvatar: '',
        userId: '0001',
        userAvatar: '',
      };
      setChats([defaultChat]);
      localStorage.setItem('chats', JSON.stringify([defaultChat]));
    }
  }, []);

  const handleCreateChat = (newChat: { assistantName: string; userId: string }) => {
    const newChatObject: Chat = {
      id: newChat.userId, // Use userId as the unique ID for the chat
      ...newChat,
      assistantAvatar: '',
      userAvatar: '',
    };
    const updatedChats = [...chats, newChatObject];
    setChats(updatedChats);
    localStorage.setItem('chats', JSON.stringify(updatedChats));
    setIsDialogOpen(false);
    router.push(`/chat/${newChatObject.id}`);
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="flex items-center justify-between p-4 border-b shrink-0 sticky top-0 bg-background/80 backdrop-blur-sm z-10">
        <h1 className="text-xl font-bold font-headline">My Chats</h1>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsDialogOpen(true)}
          aria-label="New Chat"
        >
          <PlusCircle className="h-6 w-6" />
        </Button>
      </header>
      <main className="flex-1 overflow-y-auto p-4 space-y-2">
        {chats.map((chat) => (
          <Link href={`/chat/${chat.id}`} key={chat.id} passHref>
            <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
              <CardHeader className="flex flex-row items-center gap-4">
                <Avatar className="h-12 w-12 border">
                  <AvatarImage src={chat.assistantAvatar} alt={chat.assistantName} />
                  <AvatarFallback className="bg-gradient-to-br from-blue-400 to-purple-500 text-white">
                    <Bot />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle>{chat.assistantName}</CardTitle>
                  <CardDescription>User ID: {chat.userId}</CardDescription>
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </main>
      <NewChatDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onCreateChat={handleCreateChat}
      />
    </div>
  );
}
