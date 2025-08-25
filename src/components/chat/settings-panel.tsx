
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { TWallpaperOptions, PatternOptions } from "@/lib/twallpaper/types";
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
import { Button } from "../ui/button";
import { useRef } from "react";
import Image from "next/image";
import { Avatar, AvatarImage, AvatarFallback } from "../ui/avatar";
import { User, Bot, Trash2 } from "lucide-react";


const PATTERNS = [
    { text: 'Animals', value: 'https://raw.githubusercontent.com/crashmax-dev/twallpaper/master/website/public/patterns/animals.svg'},
    { text: 'Astronaut Cats', value: 'https://raw.githubusercontent.com/crashmax-dev/twallpaper/master/website/public/patterns/astronaut_cats.svg'},
    { text: 'Beach', value: 'https://raw.githubusercontent.com/crashmax-dev/twallpaper/master/website/public/patterns/beach.svg'},
    { text: 'Cats and Dogs', value: 'https://raw.githubusercontent.com/crashmax-dev/twallpaper/master/website/public/patterns/cats_and_dogs.svg'},
    { text: 'Christmas', value: 'https://raw.githubusercontent.com/crashmax-dev/twallpaper/master/website/public/patterns/christmas.svg' },
    { text: 'Fantasy', value: 'https://raw.githubusercontent.com/crashmax-dev/twallpaper/master/website/public/patterns/fantasy.svg'},
    { text: 'Late Night Delight', value: 'https://raw.githubusercontent.com/crashmax-dev/twallpaper/master/website/public/patterns/late_night_delight.svg' },
    { text: 'Games', value: 'https://raw.githubusercontent.com/crashmax-dev/twallpaper/master/website/public/patterns/games.svg'},
    { text: 'Magic', value: 'https://raw.githubusercontent.com/crashmax-dev/twallpaper/master/website/public/patterns/magic.svg'},
    { text: 'Math', value: 'https://raw.githubusercontent.com/crashmax-dev/twallpaper/master/website/public/patterns/math.svg' },
    { text: 'Paris', value: 'https://raw.githubusercontent.com/crashmax-dev/twallpaper/master/website/public/patterns/paris.svg'},
    { text: 'Snowflakes', value: 'https://raw.githubusercontent.com/crashmax-dev/twallpaper/master/website/public/patterns/snowflakes.svg' },
    { text: 'Space', value: 'https://raw.githubusercontent.com/crashmax-dev/twallpaper/master/website/public/patterns/space.svg' },
    { text: 'Star Wars', value: 'https://raw.githubusercontent.com/crashmax-dev/twallpaper/master/website/public/patterns/star_wars.svg' },
    { text: 'Sweets', value: 'https://raw.githubusercontent.com/crashmax-dev/twallpaper/master/website/public/patterns/sweets.svg' },
    { text: 'Tattoos', value: 'https://raw.githubusercontent.com/crashmax-dev/twallpaper/master/website/public/patterns/tattoos.svg' },
    { text: 'Underwater World', value: 'https://raw.githubusercontent.com/crashmax-dev/twallpaper/master/website/public/patterns/underwater_world.svg' },
    { text: 'Unicorns', value: 'https://raw.githubusercontent.com/crashmax-dev/twallpaper/master/website/public/patterns/unicorn.svg' },
    { text: 'Zoo', value: 'https://raw.githubusercontent.com/crashmax-dev/twallpaper/master/website/public/patterns/zoo.svg' }
];

const COLORS_PRESETS = [
    { text: 'Default', colors: [ '#dbddbb', '#6ba587', '#d5d88d', '#88b884' ] },
    { text: 'Amethyst', colors: [ '#4f5bd5', '#962fbf', '#dd6cb9', '#fec496' ] },
    { text: 'Calico', colors: [ '#baa161', '#ddb56d', '#cea668', '#faf4d2' ] },
    { text: 'Cavern Pink', colors: [ '#ecd893', '#e5a1d0', '#edd594', '#d1a3e2' ] },
    { text: 'Cheerfulness', colors: [ '#efd359', '#e984d8', '#ac86ed', '#40cdde' ] },
    { text: 'France', colors: [ '#fbd9e6', '#fb9ae5', '#d5f7ff', '#73caff' ] },
    { text: 'Light Wisteria', colors: [ '#b493e6', '#eab9d9', '#8376c2', '#e4b2ea' ] },
    { text: 'Malibu', colors: [ '#679ced', '#e39fea', '#888dec', '#8adbf2' ] },
    { text: 'Monte Carlo', colors: [ '#85d685', '#67a3f2', '#8fe1d6', '#dceb92' ] },
    { text: 'Perfume', colors: [ '#b9e2ff', '#eccbff', '#a2b4ff', '#daeacb' ] },
    { text: 'Periwinkle Gray', colors: [ '#efb7dc', '#c6b1ef', '#b1e9ea', '#97beeb' ] },
    { text: 'Pine Glade', colors: [ '#fbe37d', '#336f55', '#fff5c5', '#7fa381' ] },
    { text: 'Ice', colors: [ '#b2e3dd', '#bbead5', '#9fb0ea', '#b0cdeb' ] },
    { text: 'Viola', colors: [ '#f7dd6d', '#e96caf', '#edac4c', '#a464f4' ] },
    { text: 'Wewak', colors: [ '#e8c06e', '#f29ebf', '#f0e486', '#eaa36e' ] },
    { text: 'Wild Willow', colors: [ '#f0c07a', '#afd677', '#e4d573', '#7fc289' ] },
    { text: 'Cashmere', colors: [ '#ffe7b2', '#e2c0ff', '#ffc3b2' ] },
    { text: 'Cold Purple', colors: [ '#6c8cd4', '#d4a7c9', '#b2b1ee' ] },
    { text: 'Cold Blue', colors: [ '#527bdd', '#009fdd', '#a4dbff' ] }
];

interface SettingsPanelProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  useWallpaper: boolean;
  onUseWallpaperChange: (useWallpaper: boolean) => void;
  wallpaperOptions: TWallpaperOptions;
  onWallpaperOptionsChange: (options: TWallpaperOptions) => void;
  assistantName: string;
  onAssistantNameChange: (name: string) => void;
  userAvatar: string;
  onUserAvatarChange: (file: File) => void;
  assistantAvatar: string;
  onAssistantAvatarChange: (file: File) => void;
  userId: string;
  onUserIdChange: (id: string) => void;
  onClearHistory: () => void;
}

export function SettingsPanel({
  isOpen,
  onOpenChange,
  useWallpaper,
  onUseWallpaperChange,
  wallpaperOptions,
  onWallpaperOptionsChange,
  assistantName,
  onAssistantNameChange,
  userAvatar,
  onUserAvatarChange,
  assistantAvatar,
  onAssistantAvatarChange,
  userId,
  onUserIdChange,
  onClearHistory,
}: SettingsPanelProps) {
  const userAvatarInputRef = useRef<HTMLInputElement>(null);
  const assistantAvatarInputRef = useRef<HTMLInputElement>(null);

  const saveAndApplyOptions = (newOptions: TWallpaperOptions) => {
    onWallpaperOptionsChange(newOptions);
    // Only save light-theme compatible options to localStorage
    if (document.documentElement.classList.contains('light')) {
       localStorage.setItem("wallpaperOptions", JSON.stringify(newOptions));
    }
  };

  const handleOptionChange = <K extends keyof TWallpaperOptions>(key: K, value: TWallpaperOptions[K]) => {
    const newOptions = { ...wallpaperOptions, [key]: value };
    saveAndApplyOptions(newOptions);
  };
  
  const handlePatternOptionChange = <K extends keyof PatternOptions>(key: K, value: PatternOptions[K]) => {
    const pattern = { ...wallpaperOptions.pattern, [key]: value };
    handleOptionChange('pattern', pattern);
  };
  
  const handleColorChange = (index: number, value: string) => {
    const newColors = [...(wallpaperOptions.colors ?? [])];
    newColors[index] = value;
    handleOptionChange('colors', newColors);
  }

  const handleColorPresetChange = (colors: string[]) => {
    handleOptionChange('colors', colors);
  }
  
  const handleUseWallpaperChange = (checked: boolean) => {
    onUseWallpaperChange(checked);
    localStorage.setItem("useWallpaper", String(checked));
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>, callback: (file: File) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      callback(file);
    }
  }

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="pr-0">
        <SheetHeader>
          <SheetTitle>Settings</SheetTitle>
          <SheetDescription>
            Customize your chat experience.
          </SheetDescription>
        </SheetHeader>
        <ScrollArea className="h-[calc(100vh-8rem)] pr-6">
          <div className="py-4 space-y-6">
            
            <div className="space-y-4 p-4 border rounded-lg">
                <h3 className="text-lg font-medium">Chat</h3>
                <div className="space-y-2">
                    <Label htmlFor="user-id">User ID</Label>
                    <Input id="user-id" value={userId} onChange={(e) => onUserIdChange(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="assistant-name">Assistant Name</Label>
                    <Input id="assistant-name" value={assistantName} onChange={(e) => onAssistantNameChange(e.target.value)} />
                </div>

                <input type="file" ref={assistantAvatarInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileSelect(e, onAssistantAvatarChange)}/>
                <div className="space-y-2">
                    <Label>Assistant Avatar</Label>
                    <div className="flex items-center gap-4">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={assistantAvatar} alt="Assistant" />
                        <AvatarFallback><Bot /></AvatarFallback>
                      </Avatar>
                      <Button variant="outline" onClick={() => assistantAvatarInputRef.current?.click()}>Upload Image</Button>
                    </div>
                </div>

                <input type="file" ref={userAvatarInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileSelect(e, onUserAvatarChange)} />
                 <div className="space-y-2">
                    <Label>Your Avatar</Label>
                     <div className="flex items-center gap-4">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={userAvatar} alt="User" />
                        <AvatarFallback><User /></AvatarFallback>
                      </Avatar>
                      <Button variant="outline" onClick={() => userAvatarInputRef.current?.click()}>Upload Image</Button>
                    </div>
                </div>

                <div className="space-y-2 pt-4 border-t">
                    <Label>Danger Zone</Label>
                     <Button variant="destructive" className="w-full" onClick={onClearHistory}>
                        <Trash2 className="mr-2 h-4 w-4"/>
                        Clear Chat History
                     </Button>
                </div>
            </div>

            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <Label htmlFor="wallpaper-switch">Animated Wallpaper</Label>
                <p className="text-[0.8rem] text-muted-foreground">
                  Enable or disable the background effect.
                </p>
              </div>
              <Switch
                id="wallpaper-switch"
                checked={useWallpaper}
                onCheckedChange={handleUseWallpaperChange}
              />
            </div>
            
            {useWallpaper && (
              <div className="space-y-4 p-4 border rounded-lg">
                <h3 className="text-lg font-medium">Animation</h3>
                <div className="flex items-center justify-between">
                  <Label>Animate</Label>
                  <Switch
                    checked={wallpaperOptions.animate}
                    onCheckedChange={(val) => handleOptionChange('animate', val)}
                  />
                </div>
                 <div className="flex items-center justify-between">
                  <Label>Animate on Scroll</Label>
                  <Switch
                    checked={wallpaperOptions.scrollAnimate}
                    onCheckedChange={(val) => handleOptionChange('scrollAnimate', val)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Animation Speed (FPS): {wallpaperOptions.fps ?? 30}</Label>
                  <Slider
                    value={[wallpaperOptions.fps ?? 30]}
                    onValueChange={([val]) => handleOptionChange('fps', val)}
                    min={1}
                    max={120}
                    step={1}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Tail Length: {wallpaperOptions.tails ?? 90}</Label>
                   <Slider
                    value={[wallpaperOptions.tails ?? 90]}
                    onValueChange={([val]) => handleOptionChange('tails', val)}
                    min={10}
                    max={200}
                    step={1}
                  />
                </div>
                <Button onClick={() => (window as any).twallpaper?.toNextPosition()}>Next Position</Button>
                
                <h3 className="text-lg font-medium border-t pt-4">Colors</h3>
                 <div className="space-y-2">
                  <Label>Color Presets</Label>
                  <Select onValueChange={(val) => handleColorPresetChange(COLORS_PRESETS[Number(val)].colors)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a color preset" />
                    </SelectTrigger>
                    <SelectContent>
                      {COLORS_PRESETS.map((preset, index) => <SelectItem key={preset.text} value={String(index)}>{preset.text}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <div className="grid grid-cols-2 gap-2">
                  {(wallpaperOptions.colors ?? []).slice(0, 4).map((color, index) => (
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

                <h3 className="text-lg font-medium border-t pt-4">Pattern</h3>
                 <div className="flex items-center justify-between">
                  <Label>Mask</Label>
                  <Switch
                    checked={wallpaperOptions.pattern?.mask}
                    onCheckedChange={(val) => handlePatternOptionChange('mask', val)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Pattern Image</Label>
                  <Select value={wallpaperOptions.pattern?.image} onValueChange={(val) => handlePatternOptionChange('image', val)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select pattern" />
                    </SelectTrigger>
                    <SelectContent>
                      {PATTERNS.map(p => <SelectItem key={p.value} value={p.value}>{p.text}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Size: {wallpaperOptions.pattern?.size ?? '150px'}</Label>
                   <Slider
                    value={[parseInt(wallpaperOptions.pattern?.size ?? "150")]}
                    onValueChange={([val]) => handlePatternOptionChange('size', `${val}px`)}
                    min={50}
                    max={1000}
                    step={10}
                  />
                </div>
                 <div className="space-y-2">
                  <Label>Opacity: {wallpaperOptions.pattern?.opacity ?? 0.25}</Label>
                   <Slider
                    value={[wallpaperOptions.pattern?.opacity ?? 0.25]}
                    onValueChange={([val]) => handlePatternOptionChange('opacity', val)}
                    min={0}
                    max={1}
                    step={0.05}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Blur: {wallpaperOptions.pattern?.blur ?? 0}</Label>
                   <Slider
                    value={[wallpaperOptions.pattern?.blur ?? 0]}
                    onValueChange={([val]) => handlePatternOptionChange('blur', val)}
                    min={0}
                    max={10}
                    step={0.5}
                    disabled={wallpaperOptions.pattern?.mask}
                  />
                </div>
                 <div className="space-y-2">
                   <Label>Background Color</Label>
                    <Input 
                      type="color" 
                      value={wallpaperOptions.pattern?.background ?? '#000000'}
                      onChange={(e) => handlePatternOptionChange('background', e.target.value)}
                      className="p-1 h-10 w-full"
                      disabled={wallpaperOptions.pattern?.mask}
                    />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
