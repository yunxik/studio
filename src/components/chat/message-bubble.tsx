"use client";

import { Message } from "@/types";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bot, User } from "lucide-react";
import { BeatLoader } from "react-spinners"; // This is not in package.json. I'll make a simpler loader.

const TypingIndicator = () => (
    <div className="flex items-center space-x-1">
        <span className="h-1.5 w-1.5 bg-current rounded-full animate-bounce [animation-delay:-0.3s]"></span>
        <span className="h-1.5 w-1.5 bg-current rounded-full animate-bounce [animation-delay:-0.15s]"></span>
        <span className="h-1.5 w-1.5 bg-current rounded-full animate-bounce"></span>
    </div>
)

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const isTyping = message.content === '...';

  return (
    <div
      className={cn(
        "flex items-end gap-3 w-full max-w-[80%] md:max-w-[70%] animate-in fade-in-20 slide-in-from-bottom-4 duration-300 ease-out",
        isUser ? "ml-auto flex-row-reverse" : "mr-auto flex-row"
      )}
    >
      <Avatar className="h-8 w-8 border bg-background shrink-0">
         <AvatarFallback className={cn(isUser ? 'bg-primary text-primary-foreground' : 'bg-gradient-to-br from-blue-400 to-purple-500 text-white')}>
          {isUser ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
        </AvatarFallback>
      </Avatar>
      <div className={cn("flex flex-col gap-1", isUser ? 'items-end' : 'items-start')}>
        <div
          className={cn(
            "rounded-2xl px-4 py-2.5 text-sm leading-6 shadow-sm",
            isUser
              ? "bg-accent text-accent-foreground rounded-br-none"
              : "bg-card text-card-foreground rounded-bl-none"
          )}
        >
          {isTyping ? <TypingIndicator /> : <p className="whitespace-pre-wrap">{message.content}</p>}
        </div>
        {message.timestamp && <p className="text-xs text-muted-foreground">{message.timestamp}</p>}
      </div>
    </div>
  );
}
