
"use client";

import { Message } from "@/types";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bot, User } from "lucide-react";
import Image from 'next/image';

const TypingIndicator = () => (
    <div className="flex items-center space-x-2 p-1">
        <span className="text-sm">Typing</span>
        <span className="h-1.5 w-1.5 bg-current rounded-full animate-bounce [animation-delay:-0.3s]"></span>
        <span className="h-1.5 w-1.5 bg-current rounded-full animate-bounce [animation-delay:-0.15s]"></span>
        <span className="h-1.5 w-1.5 bg-current rounded-full animate-bounce"></span>
    </div>
)

interface MessageBubbleProps {
  message: Message;
  userAvatar?: string;
  assistantAvatar?: string;
}

export function MessageBubble({ message, userAvatar, assistantAvatar }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const isTyping = message.role === "assistant" && !message.content;
  const avatarUrl = isUser ? userAvatar : assistantAvatar;

  return (
    <div
      className={cn(
        "flex items-end gap-3 w-full max-w-[80%] md:max-w-[70%] animate-in fade-in-20 slide-in-from-bottom-4 duration-300 ease-out",
        isUser ? "ml-auto flex-row-reverse" : "mr-auto flex-row"
      )}
    >
      <Avatar className="h-8 w-8 border bg-background shrink-0">
        {avatarUrl ? (
            <AvatarImage src={avatarUrl} alt={isUser ? "User" : "Assistant"} />
        ) : null}
         <AvatarFallback className={cn(isUser ? 'bg-primary text-primary-foreground' : 'bg-gradient-to-br from-blue-400 to-purple-500 text-white')}>
          {isUser ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
        </AvatarFallback>
      </Avatar>
      <div
        className={cn(
          "rounded-3xl px-4 py-2.5 text-sm leading-6 shadow-sm",
           message.image ? "p-0 bg-transparent shadow-none" : "",
          isUser
            ? "bg-accent text-accent-foreground"
            : "bg-card text-card-foreground"
        )}
      >
        {isTyping ? <TypingIndicator /> : (
            message.image ? (
                <Image
                    src={message.image}
                    alt="Uploaded image"
                    width={300}
                    height={300}
                    className="rounded-2xl object-cover max-w-full h-auto"
                />
            ) : <p className="whitespace-pre-wrap">{message.content}</p>
        )}
      </div>
    </div>
  );
}
