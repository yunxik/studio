
"use client";

import { useState, useRef, useEffect } from "react";
import { TWallpaper } from "@/lib/twallpaper";
import type { TWallpaperOptions } from "@/lib/twallpaper/types";
import { Message } from "@/types";
import { MessageBubble } from "./message-bubble";
import { ChatInput } from "./chat-input";
import { getAiChatResponse } from "@/app/actions";
import { Bot, Moon, Sun, Settings } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { SettingsPanel } from "./settings-panel";

// Function to format the date into a timestamp string
const formatTimestamp = (date: Date) => {
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export function ChatLayout() {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [theme, setTheme] = useState("light");
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  const [assistantName, setAssistantName] = useState("GradientChat");
  const [userAvatar, setUserAvatar] = useState("");
  const [assistantAvatar, setAssistantAvatar] = useState("");
  const [userId, setUserId] = useState("0001");

  const [wallpaperOptions, setWallpaperOptions] = useState<TWallpaperOptions>({
    colors: [
      '#fbd9e6',
      '#fb9ae5',
      '#d5f7ff',
      '#73caff'
    ],
    pattern: {
      image: 'https://raw.githubusercontent.com/crashmax-dev/twallpaper/master/website/public/patterns/paris.svg',
      size: '420px',
      opacity: 1,
      blur: 0,
      mask: false
    },
    animate: true,
    scrollAnimate: false,
    fps: 30,
    tails: 90
  });
  
  const [useWallpaper, setUseWallpaper] = useState(true);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const wallpaperRef = useRef<TWallpaper | null>(null);
  const wallpaperContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([
      {
        id: "0",
        role: "assistant",
        content: "Hello! I'm GradientChat. How can I help you today?",
        date: new Date(),
      },
    ]);

    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");

    const savedWallpaper = localStorage.getItem("useWallpaper");
    setUseWallpaper(savedWallpaper ? savedWallpaper === "true" : true);

    const savedAssistantName = localStorage.getItem("assistantName");
    if (savedAssistantName) setAssistantName(savedAssistantName);
    
    const savedUserAvatar = localStorage.getItem("userAvatar");
    if (savedUserAvatar) setUserAvatar(savedUserAvatar);

    const savedAssistantAvatar = localStorage.getItem("assistantAvatar");
    if (savedAssistantAvatar) setAssistantAvatar(savedAssistantAvatar);

    const savedUserId = localStorage.getItem("userId");
    if (savedUserId) setUserId(savedUserId);

    const savedOptions = localStorage.getItem("wallpaperOptions");
    const initialOptions = savedOptions ? JSON.parse(savedOptions) : wallpaperOptions;
    if (savedTheme === 'dark') {
      initialOptions.pattern.mask = true;
      initialOptions.pattern.opacity = 0.4;
    }
    setWallpaperOptions(initialOptions);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (useWallpaper && wallpaperContainerRef.current) {
      if (!wallpaperRef.current) {
        wallpaperRef.current = new TWallpaper(wallpaperContainerRef.current);
      }
      wallpaperRef.current.init(wallpaperOptions);
    } else if (wallpaperRef.current) {
      wallpaperRef.current.dispose();
      wallpaperRef.current = null;
    }
    
    localStorage.setItem("useWallpaper", String(useWallpaper));
    if (theme === 'light') {
       localStorage.setItem("wallpaperOptions", JSON.stringify(wallpaperOptions));
    }

    return () => {
      if (wallpaperRef.current) {
        wallpaperRef.current.dispose();
        wallpaperRef.current = null;
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [useWallpaper]);
  
  useEffect(() => {
    if (useWallpaper && wallpaperRef.current) {
        wallpaperRef.current.updateTails(wallpaperOptions.tails);
        wallpaperRef.current.updateFrametime(wallpaperOptions.fps);
        wallpaperRef.current.updateColors(wallpaperOptions.colors);
        if (wallpaperOptions.pattern) {
          wallpaperRef.current.updatePattern(wallpaperOptions.pattern);
        }
        wallpaperRef.current.animate(wallpaperOptions.animate ?? true);
        wallpaperRef.current.scrollAnimate(wallpaperOptions.scrollAnimate ?? false);
    }
  }, [wallpaperOptions, useWallpaper]);


  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");

    setWallpaperOptions(currentOptions => {
      const newPattern = { ...currentOptions.pattern! };
      if (newTheme === 'dark') {
        newPattern.mask = true;
        newPattern.opacity = 0.4;
      } else {
        const savedOptions = localStorage.getItem("wallpaperOptions");
        if (savedOptions) {
          const parsed = JSON.parse(savedOptions);
          parsed.pattern.mask = false;
          return parsed;
        }
        return {
          ...currentOptions,
          pattern: {
            ...currentOptions.pattern!,
            mask: false,
            opacity: 1
          }
        };
      }
      return { ...currentOptions, pattern: newPattern };
    });
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (message: string | File) => {
    if (typeof message === 'string') {
      await handleSendTextMessage(message);
    } else {
      await handleSendImageMessage(message);
    }
  };

  const handleSendImageMessage = async (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const userMessage: Message = {
        id: Date.now().toString(),
        role: "user",
        content: `Image: ${file.name}`,
        date: new Date(),
        image: e.target?.result as string,
      };
      setMessages((prev) => [...prev, userMessage]);
      // Placeholder for AI response to image
      setTimeout(() => {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: "I've received the image. I'm not yet equipped to analyze images, but thanks for sharing!",
          date: new Date(),
        };
        setMessages((prev) => [...prev, assistantMessage]);
      }, 1000);
    };
    reader.readAsDataURL(file);
  }

  const handleSendTextMessage = async (content: string) => {
    setIsLoading(true);

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      date: new Date(),
    };
    
    // Add user message and a temporary empty assistant message
    const assistantMessageId = (Date.now() + 1).toString();
    setMessages((prev) => [
      ...prev,
      userMessage,
      {
        id: assistantMessageId,
        role: "assistant",
        content: "",
        date: new Date(),
      },
    ]);

    try {
      const aiResponse = await getAiChatResponse(content, userId);
      
      // Simulate streaming effect
      let currentText = "";
      const interval = setInterval(() => {
        if (currentText.length < aiResponse.length) {
          currentText += aiResponse[currentText.length];
          setMessages((prevMessages) =>
            prevMessages.map((msg) =>
              msg.id === assistantMessageId
                ? { ...msg, content: currentText }
                : msg
            )
          );
        } else {
          clearInterval(interval);
          setIsLoading(false);
        }
      }, 30); // Adjust typing speed here (in ms)

    } catch (error: any) {
      console.error("Error getting response:", error);
      const errorMessage = error.message || "Failed to get a response from the AI.";

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMessageId
            ? { ...msg, content: `Error: ${errorMessage}` }
            : msg
        )
      );

      toast({
        variant: "destructive",
        title: "Error",
        description: errorMessage,
      });
      setIsLoading(false);
    }
  };

  const handleAvatarChange = (file: File, type: 'user' | 'assistant') => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (type === 'user') {
        setUserAvatar(dataUrl);
        localStorage.setItem('userAvatar', dataUrl);
      } else {
        setAssistantAvatar(dataUrl);
        localStorage.setItem('assistantAvatar', dataUrl);
      }
    }
    reader.readAsDataURL(file);
  }

  return (
    <>
      <div ref={wallpaperContainerRef} className="fixed inset-0 -z-10" />
      <div className="relative flex flex-col h-full bg-transparent transition-colors duration-300 w-full max-w-4xl border rounded-lg shadow-lg">
        <SettingsPanel
          isOpen={isSettingsOpen}
          onOpenChange={setIsSettingsOpen}
          useWallpaper={useWallpaper}
          onUseWallpaperChange={setUseWallpaper}
          wallpaperOptions={wallpaperOptions}
          onWallpaperOptionsChange={setWallpaperOptions}
          assistantName={assistantName}
          onAssistantNameChange={(name) => {
            setAssistantName(name);
            localStorage.setItem("assistantName", name);
          }}
          userAvatar={userAvatar}
          onUserAvatarChange={(file) => handleAvatarChange(file, 'user')}
          assistantAvatar={assistantAvatar}
          onAssistantAvatarChange={(file) => handleAvatarChange(file, 'assistant')}
          userId={userId}
          onUserIdChange={(id) => {
            setUserId(id);
            localStorage.setItem("userId", id);
          }}
        />
        <header className="flex items-center justify-between p-4 border-b shrink-0 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-gradient-to-br from-blue-500 to-purple-600">
              <Bot className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-xl font-bold font-headline">{assistantName}</h1>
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

        <main className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, index) => {
             const prevMessage = messages[index - 1];
             const showTimestamp = !prevMessage || (msg.date.getTime() - prevMessage.date.getTime()) > 5 * 60 * 1000;
             return (
               <div key={msg.id}>
                 {showTimestamp && (
                    <div className="flex justify-center my-4">
                      <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                        {formatTimestamp(msg.date)}
                      </span>
                    </div>
                  )}
                 <MessageBubble message={msg} userAvatar={userAvatar} assistantAvatar={assistantAvatar}/>
               </div>
             )
          })}
          <div ref={messagesEndRef} />
        </main>

        <footer className="border-t backdrop-blur-sm sticky bottom-0">
          <div className="max-w-3xl mx-auto">
            <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
          </div>
        </footer>
      </div>
    </>
  );
}
