
"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { TWallpaper } from "@/lib/twallpaper";
import type { TWallpaperOptions } from "@/lib/twallpaper/types";
import { Message, ApiConfig } from "@/types";
import { MessageBubble } from "./message-bubble";
import { ChatInput } from "./chat-input";
import { getAiChatResponse } from "@/app/actions";
import { Bot, Moon, Sun, Settings, X, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { SettingsPanel } from "./settings-panel";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { cn } from "@/lib/utils";
import { ScrollArea } from "../ui/scroll-area";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

// Function to format the date into a timestamp string
const formatTimestamp = (date: Date) => {
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const MESSAGES_PER_PAGE = 20;

interface ChatLayoutProps {
  chatId: string;
}

export function ChatLayout({ chatId }: ChatLayoutProps) {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [theme, setTheme] = useState("light");
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isClearDialogOpen, setIsClearDialogOpen] = useState(false);

  const [allMessages, setAllMessages] = useState<Message[]>([]);
  const [hasMoreMessages, setHasMoreMessages] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  
  const [assistantName, setAssistantName] = useState("GradientChat");
  const [userAvatar, setUserAvatar] = useState("");
  const [assistantAvatar, setAssistantAvatar] = useState("");
  const [userId, setUserId] = useState("0001");
  const [apiConfig, setApiConfig] = useState<ApiConfig>({});

  const [stagedImages, setStagedImages] = useState<Message[]>([]);

  const [wallpaperOptions, setWallpaperOptions] = useState<TWallpaperOptions>({
    colors: [
      '#a2b4ff',
      '#d5f7ff',
      '#fb9ae5',
      '#fbd9e6',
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
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const loadMessages = useCallback(() => {
    const savedMessages = localStorage.getItem(`messages_${chatId}`);
    if (savedMessages) {
       const parsedMessages = JSON.parse(savedMessages).map((msg: any) => ({
        ...msg,
        date: new Date(msg.date),
      }));
      setAllMessages(parsedMessages);
      const totalPages = Math.ceil(parsedMessages.length / MESSAGES_PER_PAGE);
      setHasMoreMessages(totalPages > 1);
      const initialMessages = parsedMessages.slice(-MESSAGES_PER_PAGE);
      setMessages(initialMessages);
      setCurrentPage(1);
    } else {
       setMessages([]);
       setAllMessages([]);
       setHasMoreMessages(false);
    }
  }, [chatId]);

  useEffect(() => {
    const savedChats = localStorage.getItem('chats');
    if (savedChats) {
      const chats = JSON.parse(savedChats);
      const currentChat = chats.find((c: any) => c.id === chatId);
      if (currentChat) {
        setAssistantName(currentChat.assistantName || 'GradientChat');
        setUserAvatar(currentChat.userAvatar || '');
        setAssistantAvatar(currentChat.assistantAvatar || '');
        setUserId(currentChat.userId || chatId);
        setApiConfig({
          apiUrl: currentChat.apiUrl,
          bearerToken: currentChat.bearerToken,
        });
      }
    }
    
    loadMessages();

    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");

    const savedWallpaper = localStorage.getItem("useWallpaper");
    setUseWallpaper(savedWallpaper ? savedWallpaper === "true" : true);
    
    const savedOptions = localStorage.getItem("wallpaperOptions");
    if (savedOptions) {
      const initialOptions = JSON.parse(savedOptions);
      if (savedTheme === 'dark') {
        initialOptions.pattern.mask = true;
        initialOptions.pattern.opacity = 0.4;
      }
      setWallpaperOptions(initialOptions);
    }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatId, loadMessages]);
  
  useEffect(() => {
    // When assistant name changes, do nothing to initial message if it's the only one
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assistantName]);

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
        // When switching to dark, just override the mask/opacity for visibility
        newPattern.mask = true;
        newPattern.opacity = 0.4;
      } else {
        // When switching to light, restore the saved light-theme compatible options
        const savedOptions = localStorage.getItem("wallpaperOptions");
        if (savedOptions) {
          return JSON.parse(savedOptions);
        }
        // Fallback if nothing is saved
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

  const scrollToBottom = (behavior: ScrollBehavior = "smooth") => {
    setTimeout(() => {
       messagesEndRef.current?.scrollIntoView({ behavior });
    }, 100);
  };
  
  const saveMessages = (updatedMessages: Message[]) => {
    setAllMessages(updatedMessages);
    localStorage.setItem(`messages_${chatId}`, JSON.stringify(updatedMessages));
  };


  useEffect(() => {
    scrollToBottom("auto");
  }, [messages, stagedImages]);
  
  const updateChatInStorage = (key: string, value: any) => {
    const savedChats = localStorage.getItem('chats') || '[]';
    const chats = JSON.parse(savedChats);
    const chatIndex = chats.findIndex((c: any) => c.id === chatId);
    
    if (chatIndex !== -1) {
      chats[chatIndex][key] = value;
    } else {
      chats.push({
        id: chatId,
        [key]: value,
        assistantName: 'GradientChat',
        userId: chatId,
        assistantAvatar: '',
        userAvatar: ''
      });
    }
    localStorage.setItem('chats', JSON.stringify(chats));
  }

  const handleSendMessage = async (text: string) => {
    if (isLoading || (!text.trim() && stagedImages.length === 0)) return;
    setIsLoading(true);

    const allImageUrls = stagedImages.flatMap(msg => msg.images || []);
    const imageAttachments = allImageUrls.map(img => `[IN_IMG_ATTACHMENT]${img}[/IN_IMG_ATTACHMENT]`).join('');
    const content = `${imageAttachments}${text}`;
    
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      images: allImageUrls,
      date: new Date(),
    };
    
    setStagedImages([]);

    const newMessagesWithUser = [...allMessages, userMessage];
    setMessages(newMessagesWithUser.slice(- (currentPage * MESSAGES_PER_PAGE)));

    const assistantMessageId = (Date.now() + 1).toString();
    const newAssistantMessage: Message = {
        id: assistantMessageId,
        role: "assistant",
        content: "",
        date: new Date(),
    };

    const updatedMessagesWithPlaceholder = [...newMessagesWithUser, newAssistantMessage];
    setAllMessages(updatedMessagesWithPlaceholder); // Save with placeholder
    setMessages(updatedMessagesWithPlaceholder.slice(- (currentPage * MESSAGES_PER_PAGE)));
    
    // Don't save placeholder to storage yet

    try {
      const aiResponse = await getAiChatResponse({
        userMessage: content, 
        userId, 
        apiUrl: apiConfig.apiUrl, 
        bearerToken: apiConfig.bearerToken
      });
      
      let currentText = "";
      const interval = setInterval(() => {
        if (currentText.length < aiResponse.length) {
          currentText += aiResponse[currentText.length];
           setAllMessages(prevMessages => {
             const streamingMessages = prevMessages.map(msg => 
              msg.id === assistantMessageId ? {...msg, content: currentText} : msg
            );
            setMessages(streamingMessages.slice(- (currentPage * MESSAGES_PER_PAGE)));
            return streamingMessages;
          });
        } else {
          clearInterval(interval);
          setIsLoading(false);
          setAllMessages(prevMessages => {
            const finalMessages = prevMessages.map(msg => 
              msg.id === assistantMessageId ? {...msg, content: aiResponse} : msg
            );
            saveMessages(finalMessages);
            setMessages(finalMessages.slice(- (currentPage * MESSAGES_PER_PAGE)));
            return finalMessages;
          });
        }
      }, 30);

    } catch (error: any) {
      console.error("Error getting response:", error);
      const errorMessage = error.message || "Failed to get a response from the AI.";

      setAllMessages(prevMessages => {
        const finalMessages = prevMessages.map(msg =>
          msg.id === assistantMessageId
            ? { ...msg, content: `Error: ${errorMessage}` }
            : msg
        );
        saveMessages(finalMessages);
        setMessages(finalMessages.slice(- (currentPage * MESSAGES_PER_PAGE)));
        return finalMessages;
      });

      toast({
        variant: "destructive",
        title: "Error",
        description: errorMessage,
      });
      setIsLoading(false);
    }
  };

  const handleStageImages = (images: string[]) => {
    const newStagedMessages: Message[] = images.map(imgSrc => ({
      id: `staged-${Date.now()}-${Math.random()}`,
      role: 'user',
      content: '',
      images: [imgSrc],
      date: new Date(),
      isStaged: true,
    }));
    setStagedImages(prev => [...prev, ...newStagedMessages]);
  };

  const removeStagedImage = (id: string) => {
    setStagedImages(prev => prev.filter(msg => msg.id !== id));
  };


  const handleAvatarChange = (file: File, type: 'user' | 'assistant') => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (type === 'user') {
        setUserAvatar(dataUrl);
        updateChatInStorage('userAvatar', dataUrl);
      } else {
        setAssistantAvatar(dataUrl);
        updateChatInStorage('assistantAvatar', dataUrl);
      }
    }
    reader.readAsDataURL(file);
  }

  const handleClearHistory = () => {
    setMessages([]);
    setAllMessages([]);
    setStagedImages([]);
    localStorage.removeItem(`messages_${chatId}`);
    setIsClearDialogOpen(false);
    toast({
        title: "Chat history cleared.",
        description: "Your conversation has been removed."
    })
  }

  const handleLoadMore = () => {
    if (!hasMoreMessages || isLoadingMore) return;
    setIsLoadingMore(true);

    setTimeout(() => {
        const nextPage = currentPage + 1;
        const newMessages = allMessages.slice(-(nextPage * MESSAGES_PER_PAGE));
        const totalPages = Math.ceil(allMessages.length / MESSAGES_PER_PAGE);

        setMessages(newMessages);
        setCurrentPage(nextPage);
        setHasMoreMessages(nextPage < totalPages);
        setIsLoadingMore(false);

        const scrollContainer = scrollAreaRef.current?.querySelector('div[data-radix-scroll-area-viewport]');
        if (scrollContainer) {
            // After loading more, keep the scroll position relative to the old top message
            const previousTopMessageId = messages[0]?.id;
            const previousTopElement = document.getElementById(`message-${previousTopMessageId}`);
            if (previousTopElement) {
                const previousScrollTop = previousTopElement.offsetTop;
                // A slight delay to allow rendering
                setTimeout(() => {
                    scrollContainer.scrollTop = previousTopElement.offsetTop - previousScrollTop;
                }, 0);
            }
        }
    }, 500); // Simulate network latency
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (e.currentTarget.scrollTop === 0 && hasMoreMessages && !isLoadingMore) {
        handleLoadMore();
    }
  }

  const currentlyDisplayedMessages = [...messages, ...stagedImages];

  return (
    <>
      <div ref={wallpaperContainerRef} className="fixed inset-0 -z-10" />
      <div className={cn(
        "relative flex flex-col h-full bg-transparent transition-colors duration-300",
        "md:w-full md:max-w-4xl md:border md:rounded-lg md:shadow-lg"
      )}>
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
            updateChatInStorage("assistantName", name);
          }}
          userAvatar={userAvatar}
          onUserAvatarChange={(file) => handleAvatarChange(file, 'user')}
          assistantAvatar={assistantAvatar}
          onAssistantAvatarChange={(file) => handleAvatarChange(file, 'assistant')}
          userId={userId}
          onUserIdChange={(id) => {
            setUserId(id);
            updateChatInStorage("userId", id);
          }}
          onClearHistory={() => setIsClearDialogOpen(true)}
        />
        <AlertDialog open={isClearDialogOpen} onOpenChange={setIsClearDialogOpen}>
            <AlertDialogContent>
                <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your
                    chat history for this conversation.
                </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleClearHistory}>Continue</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>

        <header className="flex items-center justify-between p-4 border-b shrink-0 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8 border bg-background">
              <AvatarImage src={assistantAvatar} alt={assistantName} />
              <AvatarFallback className="bg-gradient-to-br from-blue-400 to-purple-500 text-white">
                <Bot className="h-5 w-5" />
              </AvatarFallback>
            </Avatar>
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

        <ScrollArea className="flex-1 no-scrollbar" ref={scrollAreaRef} onScroll={handleScroll}>
          <div className="p-4 space-y-4">
             {isLoadingMore && (
                <div className="flex justify-center items-center py-4">
                    <Loader2 className="h-6 w-6 text-muted-foreground animate-spin" />
                </div>
            )}
            {currentlyDisplayedMessages.map((msg, index) => {
              const prevMessage = currentlyDisplayedMessages[index - 1];
              const showTimestamp = !prevMessage || (new Date(msg.date).getTime() - new Date(prevMessage.date).getTime()) > 5 * 60 * 1000;
              return (
                <div id={`message-${msg.id}`} key={msg.id} className="relative group/message">
                  {showTimestamp && (
                      <div className="flex justify-center my-4">
                        <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                          {formatTimestamp(new Date(msg.date))}
                        </span>
                      </div>
                    )}
                  <MessageBubble message={msg} userAvatar={userAvatar} assistantAvatar={assistantAvatar}/>
                  {msg.isStaged && (
                    <Button
                        variant="destructive"
                        size="icon"
                        className="absolute top-1/2 -translate-y-1/2 right-12 h-6 w-6 rounded-full opacity-0 group-hover/message:opacity-100 transition-opacity"
                        onClick={() => removeStagedImage(msg.id)}
                    >
                        <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              )
            })}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        <footer className="border-t backdrop-blur-sm sticky bottom-0">
          <div className="max-w-3xl mx-auto">
            <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} onStageImages={handleStageImages} hasStagedImages={stagedImages.length > 0} />
          </div>
        </footer>
      </div>
    </>
  );
}

    
