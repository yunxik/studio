"use client";

import { useState, useRef, useEffect } from "react";
import { Message } from "@/types";
import { MessageBubble } from "./message-bubble";
import { ChatInput } from "./chat-input";
import { SmartReplies } from "./smart-replies";
import { getAiChatResponse, getSmartReplies } from "@/app/actions";
import { Bot, Moon, Sun } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Skeleton } from "../ui/skeleton";

export function ChatLayout() {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [smartReplies, setSmartReplies] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRepliesLoading, setIsRepliesLoading] = useState(false);
  const [theme, setTheme] = useState("light");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Set initial message
    setMessages([
        {
          id: "0",
          role: "assistant",
          content: "Hello! I'm GradientChat. How can I help you today?",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    
    // Set theme from localStorage
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark");
  };
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchSmartReplies = async (history: Omit<Message, 'id' | 'timestamp'>[]) => {
      setIsRepliesLoading(true);
      try {
          const result = await getSmartReplies(history);
          setSmartReplies(result.replies);
      } catch (error) {
          console.error("Failed to get smart replies:", error);
      } finally {
          setIsRepliesLoading(false);
      }
  };

  const lastMessage = messages[messages.length - 1];
  useEffect(() => {
    if (lastMessage && lastMessage.role === 'assistant' && !isLoading && lastMessage.content !== '...') {
        const historyForAI = messages.map(({ id, timestamp, ...rest }) => rest);
        fetchSmartReplies(historyForAI);
    }
  }, [lastMessage, isLoading]);


  const handleSendMessage = async (content: string) => {
    setIsLoading(true);
    setSmartReplies([]);

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const assistantTypingMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: '...',
        timestamp: ''
    }
    
    const messagesWithUser = [...messages, userMessage];
    const messagesWithTyping = [...messagesWithUser, assistantTypingMessage];
    setMessages(messagesWithTyping);

    let fullResponse = "";
    
    try {
      const historyForAI = messagesWithUser.map(({ id, timestamp, ...rest }) => rest);
      const stream = await getAiChatResponse(historyForAI);
      
      for await (const delta of stream) {
        fullResponse += delta;
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantTypingMessage.id
              ? { ...msg, content: fullResponse }
              : msg
          )
        );
      }
      
       setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantTypingMessage.id
              ? { ...msg, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
              : msg
          )
        );

    } catch (error) {
      console.error("Error streaming response:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to get a response from the AI.",
      });
      setMessages(messagesWithUser); // Revert to messages before typing bubble
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="flex flex-col h-full bg-background transition-colors duration-300">
      <header className="flex items-center justify-between p-4 border-b shrink-0 bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-full bg-gradient-to-br from-blue-500 to-purple-600">
            <Bot className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-xl font-bold font-headline">GradientChat</h1>
        </div>
        <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </Button>
      </header>

      <main className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        <div ref={messagesEndRef} />
      </main>

      <footer className="border-t bg-card/80 backdrop-blur-sm sticky bottom-0">
        <div className="max-w-3xl mx-auto">
          <SmartReplies 
            replies={smartReplies}
            onSelectReply={handleSendMessage}
            isLoading={isRepliesLoading}
          />
          <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>
      </footer>
    </div>
  );
}
