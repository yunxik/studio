
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface NewChatDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onCreateChat: (chat: { assistantName: string; userId: string }) => void;
}

export function NewChatDialog({ isOpen, onOpenChange, onCreateChat }: NewChatDialogProps) {
  const [assistantName, setAssistantName] = useState('');
  const [userId, setUserId] = useState('');

  const handleCreate = () => {
    if (assistantName.trim() && userId.trim()) {
      onCreateChat({ assistantName, userId });
      setAssistantName('');
      setUserId('');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create New Chat</DialogTitle>
          <DialogDescription>
            Enter the details for your new chat conversation.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="assistant-name" className="text-right">
              Assistant Name
            </Label>
            <Input
              id="assistant-name"
              value={assistantName}
              onChange={(e) => setAssistantName(e.target.value)}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="user-id" className="text-right">
              User ID
            </Label>
            <Input
              id="user-id"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="col-span-3"
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleCreate}>Create Chat</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
