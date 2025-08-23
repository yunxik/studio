import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { TWallpaper } from "@/lib/twallpaper/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "../ui/scroll-area";

const ANIMATION_NAMES = ['pulse', 'rotate', 'move', 'fade', 'none'];
const PATTERN_TYPES = ['dot', 'plus', 'line', 'image', 'none'];
const ANIMATION_DIRECTIONS = ['normal', 'reverse', 'alternate', 'alternate-reverse'];

interface SettingsPanelProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  useWallpaper: boolean;
  onUseWallpaperChange: (useWallpaper: boolean) => void;
  wallpaperOptions: TWallpaper;
  onWallpaperOptionsChange: (options: TWallpaper) => void;
}

export function SettingsPanel({
  isOpen,
  onOpenChange,
  useWallpaper,
  onUseWallpaperChange,
  wallpaperOptions,
  onWallpaperOptionsChange,
}: SettingsPanelProps) {

  const handleOptionChange = (key: keyof TWallpaper, value: any) => {
    onWallpaperOptionsChange({ ...wallpaperOptions, [key]: value });
  };

  const handlePatternOptionChange = (key: string, value: any) => {
    handleOptionChange('pattern', { ...wallpaperOptions.pattern, options: { ...wallpaperOptions.pattern?.options, [key]: value } });
  };

  const handlePatternTypeChange = (value: string) => {
    handleOptionChange('pattern', { ...wallpaperOptions.pattern, type: value });
  }

  const handleAnimateOptionChange = (key: string, value: any) => {
    handleOptionChange('animate', { ...wallpaperOptions.animate, [key]: value });
  }

  const handleImageOptionChange = (key: string, value: any) => {
    handleOptionChange('image', { ...wallpaperOptions.image, [key]: value });
  }
  
  const handleColorChange = (index: number, value: string) => {
    const newColors = [...(wallpaperOptions.colors ?? [])];
    newColors[index] = value;
    handleOptionChange('colors', newColors);
  }

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="pr-0">
        <SheetHeader>
          <SheetTitle>Settings</SheetTitle>
          <SheetDescription>
            Customize the appearance of the application.
          </SheetDescription>
        </SheetHeader>
        <ScrollArea className="h-[calc(100vh-8rem)] pr-6">
          <div className="py-4 space-y-6">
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
            
            {useWallpaper && (
              <div className="space-y-4 p-4 border rounded-lg">
                <h3 className="text-lg font-medium">Wallpaper Options</h3>

                {/* Colors */}
                <div className="space-y-2">
                  <Label>Colors</Label>
                  <div className="grid grid-cols-2 gap-2">
                  {(wallpaperOptions.colors ?? []).map((color, index) => (
                    <Input 
                      key={index}
                      type="color" 
                      value={color}
                      onChange={(e) => handleColorChange(index, e.target.value)}
                      className="p-1 h-10"
                    />
                  ))}
                  </div>
                </div>

                {/* FPS */}
                <div className="space-y-2">
                  <Label>Animation Speed (FPS): {wallpaperOptions.fps ?? 30}</Label>
                  <Slider
                    value={[wallpaperOptions.fps ?? 30]}
                    onValueChange={([val]) => handleOptionChange('fps', val)}
                    min={1}
                    max={60}
                    step={1}
                  />
                </div>
                
                {/* Pattern */}
                <div className="space-y-2 border-t pt-4">
                   <Label className="text-base font-semibold">Pattern</Label>
                  <Label>Pattern Type</Label>
                  <Select value={wallpaperOptions.pattern?.type ?? 'none'} onValueChange={handlePatternTypeChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select pattern type" />
                    </SelectTrigger>
                    <SelectContent>
                      {PATTERN_TYPES.map(name => <SelectItem key={name} value={name}>{name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  
                  <Label>Size</Label>
                   <Slider
                    value={[wallpaperOptions.pattern?.options?.size ?? 30]}
                    onValueChange={([val]) => handlePatternOptionChange('size', val)}
                    min={10}
                    max={200}
                    step={1}
                  />
                  
                  <Label>Scale</Label>
                   <Slider
                    value={[wallpaperOptions.pattern?.options?.scale ?? 1]}
                    onValueChange={([val]) => handlePatternOptionChange('scale', val)}
                    min={0.1}
                    max={5}
                    step={0.1}
                  />
                </div>

                {/* Animation */}
                <div className="space-y-2 border-t pt-4">
                  <Label className="text-base font-semibold">Animation</Label>
                   <Label>Animation Name</Label>
                  <Select value={wallpaperOptions.animate?.name ?? 'none'} onValueChange={(val) => handleAnimateOptionChange('name', val)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select animation" />
                    </SelectTrigger>
                    <SelectContent>
                      {ANIMATION_NAMES.map(name => <SelectItem key={name} value={name}>{name}</SelectItem>)}
                    </SelectContent>
                  </Select>

                  <Label>Direction</Label>
                  <Select value={wallpaperOptions.animate?.direction ?? 'normal'} onValueChange={(val) => handleAnimateOptionChange('direction', val)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select direction" />
                    </SelectTrigger>
                    <SelectContent>
                      {ANIMATION_DIRECTIONS.map(name => <SelectItem key={name} value={name}>{name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                
                {/* Image */}
                {wallpaperOptions.pattern?.type === 'image' && (
                  <div className="space-y-2 border-t pt-4">
                    <Label className="text-base font-semibold">Image</Label>
                    <Label>Image URL</Label>
                    <Input 
                      value={wallpaperOptions.image?.source ?? ''}
                      onChange={(e) => handleImageOptionChange('source', e.target.value)}
                      placeholder="https://..."
                    />
                    <div className="flex gap-4">
                       <div className="flex-1 space-y-2">
                         <Label>Width</Label>
                         <Input 
                           type="number"
                           value={wallpaperOptions.image?.width ?? 25}
                           onChange={(e) => handleImageOptionChange('width', parseInt(e.target.value))}
                         />
                       </div>
                       <div className="flex-1 space-y-2">
                         <Label>Height</Label>
                         <Input 
                           type="number"
                           value={wallpaperOptions.image?.height ?? 25}
                           onChange={(e) => handleImageOptionChange('height', parseInt(e.target.value))}
                         />
                       </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
