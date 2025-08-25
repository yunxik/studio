
import { useState, useEffect } from 'react';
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
import type { ApiConfig } from '@/types';

interface ApiSettingsDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (config: ApiConfig) => void;
  currentConfig: ApiConfig;
}

export function ApiSettingsDialog({ isOpen, onOpenChange, onSave, currentConfig }: ApiSettingsDialogProps) {
  const [apiUrl, setApiUrl] = useState('');
  const [bearerToken, setBearerToken] = useState('');

  useEffect(() => {
    if (isOpen) {
      setApiUrl(currentConfig.apiUrl || '');
      setBearerToken(currentConfig.bearerToken || '');
    }
  }, [isOpen, currentConfig]);

  const handleSave = () => {
    onSave({ apiUrl, bearerToken });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>API Settings</DialogTitle>
          <DialogDescription>
            Configure the API endpoint for new chats. This will not affect existing chats.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="api-url" className="text-right">
              API URL
            </Label>
            <Input
              id="api-url"
              value={apiUrl}
              onChange={(e) => setApiUrl(e.target.value)}
              className="col-span-3"
              placeholder="https://..."
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="bearer-token" className="text-right">
              Bearer Token
            </Label>
            <Input
              id="bearer-token"
              value={bearerToken}
              onChange={(e) => setBearerToken(e.target.value)}
              className="col-span-3"
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleSave}>Save Settings</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
