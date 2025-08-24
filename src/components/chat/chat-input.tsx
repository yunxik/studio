
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import Image from "next/image";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, SendHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";
import stickerIcon from "@/logo/sticker.png";
import cameraIcon from "@/logo/camera.png";
import { useRef, useState } from "react";


const formSchema = z.object({
  message: z.string(),
});

type FormSchema = z.infer<typeof formSchema>;

interface ChatInputProps {
  onSendMessage: (message: string, images: string[]) => void;
  isLoading: boolean;
}

export function ChatInput({ onSendMessage, isLoading }: ChatInputProps) {
  const [stagedImages, setStagedImages] = useState<string[]>([]);
  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: "",
    },
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  function onSubmit(data: FormSchema) {
    if (!data.message.trim() && stagedImages.length === 0) {
      return;
    }
    onSendMessage(data.message, stagedImages);
    form.reset();
    setStagedImages([]);
  }

  const handleCameraClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const imageFiles = Array.from(files).filter(file => file.type.startsWith('image/'));
      // Instead of reading the file, we'll just use a placeholder URL.
      // This simulates the file being uploaded and a URL being returned.
      const newImageUrls = imageFiles.map(() => `https://placehold.co/150x150.png`);
      setStagedImages(prev => [...prev, ...newImageUrls]);
    }
    // Reset file input to allow selecting the same file again
    if(fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeStagedImage = (index: number) => {
    setStagedImages(prev => prev.filter((_, i) => i !== index));
  }


  return (
    <Form {...form}>
       <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*"
        capture="environment"
        multiple
      />
      <div className="flex flex-col">
        {stagedImages.length > 0 && (
            <div className="p-2 flex flex-wrap gap-2 border-b">
                {stagedImages.map((imgSrc, index) => (
                    <div key={index} className="relative">
                        <Image src={imgSrc} alt={`Staged image ${index + 1}`} width={80} height={80} className="rounded-md object-cover w-20 h-20" />
                        <Button
                            type="button"
                            variant="destructive"
                            size="icon"
                            className="absolute -top-2 -right-2 h-5 w-5 rounded-full"
                            onClick={() => removeStagedImage(index)}
                        >
                            <X className="h-3 w-3" />
                        </Button>
                    </div>
                ))}
            </div>
        )}
        <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex items-center gap-2 md:gap-4 p-2"
            autoComplete="off"
        >
            <Button
            type="button"
            size="icon"
            variant="ghost"
            className="group rounded-full w-10 h-10 md:w-12 md:h-12 shrink-0 p-0"
            aria-label="Open camera"
            onClick={handleCameraClick}
            >
            <Image src={cameraIcon} alt="Camera" width={24} height={24} className="w-6 h-6" />
            </Button>

            <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
                <FormItem className="flex-1 relative">
                <FormControl>
                    <Input
                    placeholder="有什么想聊的吗"
                    className="rounded-full h-11 md:h-12 px-5 pr-12 w-full bg-input-custom border-none focus-visible:ring-1 focus-visible:ring-primary/50 text-base"
                    {...field}
                    disabled={isLoading}
                    />
                </FormControl>
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full"
                    aria-label="Open stickers"
                >
                    <Image src={stickerIcon} alt="Stickers" width={28} height={28} className="w-7 h-7" />
                </Button>
                </FormItem>
            )}
            />
            
            {form.watch("message") || stagedImages.length > 0 ? (
            <Button
                type="submit"
                size="icon"
                className="group rounded-full w-10 h-10 md:w-12 md:h-12 shrink-0 bg-primary text-white shadow-lg hover:shadow-primary/50 transition-shadow disabled:shadow-none disabled:opacity-50"
                disabled={isLoading}
                aria-label="Send message"
            >
                <SendHorizontal className={cn("h-5 w-5 md:h-6 md:w-6 transition-transform", isLoading ? "animate-pulse" : "group-hover:translate-x-0.5")} />
            </Button>
            ) : (
            <Button
                type="button"
                size="icon"
                variant="ghost"
                className="w-10 h-10 md:w-12 md:h-12 shrink-0"
                aria-label="More options"
            >
                <Plus className="h-6 w-6 md:h-7 md:w-7" />
            </Button>
            )}
        </form>
      </div>
    </Form>
  );
}
