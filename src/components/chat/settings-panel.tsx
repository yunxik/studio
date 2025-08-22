import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

interface SettingsPanelProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  useWallpaper: boolean;
  onUseWallpaperChange: (useWallpaper: boolean) => void;
}

export function SettingsPanel({
  isOpen,
  onOpenChange,
  useWallpaper,
  onUseWallpaperChange,
}: SettingsPanelProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Settings</SheetTitle>
          <SheetDescription>
            Customize the appearance of the application.
          </SheetDescription>
        </SheetHeader>
        <div className="py-4">
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label htmlFor="wallpaper-switch">Animated Wallpaper</Label>
              <p className="text-[0.8rem] text-muted-foreground">
                Enable or disable the animated background effect.
              </p>
            </div>
            <Switch
              id="wallpaper-switch"
              checked={useWallpaper}
              onCheckedChange={onUseWallpaperChange}
            />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
