
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bot, PlusCircle, Settings } from 'lucide-react';
import { NewChatDialog } from '@/components/chat/new-chat-dialog';
import { ApiSettingsDialog } from '@/components/chat/api-settings-dialog';
import type { Chat, ApiConfig } from '@/types';

export default function Home() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [isNewChatDialogOpen, setIsNewChatDialogOpen] = useState(false);
  const [isApiSettingsOpen, setIsApiSettingsOpen] = useState(false);
  const [apiConfig, setApiConfig] = useState<ApiConfig>({ apiUrl: '', bearerToken: ''});
  const router = useRouter();

  useEffect(() => {
    const savedChats = localStorage.getItem('chats');
    if (savedChats) {
      setChats(JSON.parse(savedChats));
    }

    const savedApiConfig = localStorage.getItem('apiConfig');
    if (savedApiConfig) {
      setApiConfig(JSON.parse(savedApiConfig));
    }
  }, []);

  const handleCreateChat = (newChat: { assistantName: string; userId: string }) => {
    const newChatObject: Chat = {
      id: newChat.userId,
      ...newChat,
      assistantAvatar: '',
      userAvatar: '',
      apiUrl: apiConfig.apiUrl,
      bearerToken: apiConfig.bearerToken,
    };
    const updatedChats = [...chats, newChatObject];
    setChats(updatedChats);
    localStorage.setItem('chats', JSON.stringify(updatedChats));
    setIsNewChatDialogOpen(false);
    router.push(`/chat/${newChatObject.id}`);
  };

  const handleSaveApiConfig = (newConfig: ApiConfig) => {
    setApiConfig(newConfig);
    localStorage.setItem('apiConfig', JSON.stringify(newConfig));
    setIsApiSettingsOpen(false);
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="flex items-center justify-between p-4 border-b shrink-0 sticky top-0 bg-background/80 backdrop-blur-sm z-10">
        <h1 className="text-xl font-bold font-headline">My Chats</h1>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsApiSettingsOpen(true)}
            aria-label="API Settings"
          >
            <Settings className="h-6 w-6" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsNewChatDialogOpen(true)}
            aria-label="New Chat"
          >
            <PlusCircle className="h-6 w-6" />
          </Button>
        </div>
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
        isOpen={isNewChatDialogOpen}
        onOpenChange={setIsNewChatDialogOpen}
        onCreateChat={handleCreateChat}
      />
      <ApiSettingsDialog
        isOpen={isApiSettingsOpen}
        onOpenChange={setIsApiSettingsOpen}
        onSave={handleSaveApiConfig}
        currentConfig={apiConfig}
      />
    </div>
  );
}
