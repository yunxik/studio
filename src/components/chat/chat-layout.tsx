"use client";

import { useState, useRef, useEffect } from "react";
import { twallpaper } from "@/lib/twallpaper";
import type { TWallpaper } from "@/lib/twallpaper/types";
import { Message } from "@/types";
import { MessageBubble } from "./message-bubble";
import { ChatInput } from "./chat-input";
import { getAiChatResponse } from "@/app/actions";
import { Bot, Moon, Sun, Settings } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { SettingsPanel } from "./settings-panel";

export function ChatLayout() {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [theme, setTheme] = useState("light");
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [useWallpaper, setUseWallpaper] = useState(false);
  const [wallpaperOptions, setWallpaperOptions] = useState<TWallpaper>({
    colors: [
      "#4A90E2", 
      "#34B7BF", 
      "#1E3A8A",
      "#FFFFFF"
    ],
    pattern: {
      type: 'image',
      options: {
        scale: 1,
        size: 30,
      },
    },
    image: {
      source: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=2070&auto=format&fit=crop',
      width: 25,
      height: 25
    },
    animate: {
      name: 'fade',
      direction: 'alternate',
    }
  });
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const wallpaperRef = useRef<ReturnType<typeof twallpaper> | null>(null);

  useEffect(() => {
    setMessages([
      {
        id: "0",
        role: "assistant",
        content: "Hello! I'm GradientChat. How can I help you today?",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);

    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
    }

    const savedWallpaper = localStorage.getItem("useWallpaper") === "true";
    setUseWallpaper(savedWallpaper);
    const savedOptions = localStorage.getItem("wallpaperOptions");
    if (savedOptions) {
      setWallpaperOptions(JSON.parse(savedOptions));
    }

  }, []);

  useEffect(() => {
    if (useWallpaper) {
      if (wallpaperRef.current) {
        wallpaperRef.current.destroy();
      }
      wallpaperRef.current = twallpaper(document.body, wallpaperOptions);
      document.body.classList.add('wallpaper-active');
    } else if (wallpaperRef.current) {
      wallpaperRef.current.destroy();
      wallpaperRef.current = null;
      document.body.classList.remove('wallpaper-active');
    }
    
    localStorage.setItem("useWallpaper", String(useWallpaper));
    if (useWallpaper) {
      localStorage.setItem("wallpaperOptions", JSON.stringify(wallpaperOptions));
    }

    return () => {
      if (wallpaperRef.current) {
        wallpaperRef.current.destroy();
        wallpaperRef.current = null;
        document.body.classList.remove('wallpaper-active');
      }
    };
  }, [useWallpaper, wallpaperOptions]);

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

  const handleSendMessage = async (content: string) => {
    setIsLoading(true);

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const assistantTypingMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: "...",
      timestamp: "",
    };

    setMessages((prev) => [...prev, userMessage, assistantTypingMessage]);

    try {
      const fullResponse = await getAiChatResponse(content);

      if (typeof fullResponse !== "string") {
        console.error("Unexpected response type from AI:", fullResponse);
        throw new Error("Invalid response from AI");
      }

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantTypingMessage.id
            ? {
                ...msg,
                content: fullResponse,
                timestamp: new Date().toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
              }
            : msg
        )
      );
    } catch (error) {
      console.error("Error getting response:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to get a response from the AI.",
      });
      // Remove the "typing" message on error
      setMessages((prev) =>
        prev.filter((msg) => msg.id !== assistantTypingMessage.id)
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <SettingsPanel
        isOpen={isSettingsOpen}
        onOpenChange={setIsSettingsOpen}
        useWallpaper={useWallpaper}
        onUseWallpaperChange={setUseWallpaper}
        wallpaperOptions={wallpaperOptions}
        onWallpaperOptionsChange={setWallpaperOptions}
      />
      <div className="flex flex-col h-full bg-background transition-colors duration-300">
        <header className="flex items-center justify-between p-4 border-b shrink-0 bg-card/80 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-gradient-to-br from-blue-500 to-purple-600">
              <Bot className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-xl font-bold font-headline">GradientChat</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSettingsOpen(true)}
              aria-label="Open settings"
            >
              <Settings className="h-[1.2rem] w-[1.2rem]" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 space-y-6">
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
          <div ref={messagesEndRef} />
        </main>

        <footer className="border-t bg-card/80 backdrop-blur-sm sticky bottom-0">
          <div className="max-w-3xl mx-auto py-3">
            <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
          </div>
        </footer>
      </div>
    </>
  );
}
