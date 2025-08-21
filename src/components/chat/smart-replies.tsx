"use client";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

interface SmartRepliesProps {
  replies: string[];
  onSelectReply: (reply: string) => void;
  isLoading: boolean;
}

export function SmartReplies({ replies, onSelectReply, isLoading }: SmartRepliesProps) {
  
  const renderContent = () => {
    if (isLoading) {
      return (
        <>
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-9 w-28 rounded-full" />
          ))}
        </>
      );
    }
  
    if (replies.length > 0) {
      return (
        <>
          {replies.map((reply) => (
            <Button
              key={reply}
              variant="outline"
              size="sm"
              className="rounded-full border-primary/50 bg-primary/5 hover:bg-primary/10 text-primary whitespace-nowrap animate-in fade-in-50 duration-300"
              onClick={() => onSelectReply(reply)}
            >
              {reply}
            </Button>
          ))}
        </>
      );
    }

    return null;
  }
  
  if (!isLoading && replies.length === 0) {
    return <div className="h-11" />; // Placeholder to prevent layout shift
  }

  return (
    <div className="flex items-center h-11 gap-2 overflow-x-auto px-3 no-scrollbar">
      {renderContent()}
    </div>
  );
}
