
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import Image from "next/image";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, SendHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import stickerIcon from "@/logo/sticker.png";
import cameraIcon from "@/logo/camera.png";
import { useRef } from "react";


const formSchema = z.object({
  message: z.string(),
});

type FormSchema = z.infer<typeof formSchema>;

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  onStageImages: (images: string[]) => void;
  isLoading: boolean;
  hasStagedImages: boolean;
}

export function ChatInput({ onSendMessage, isLoading, onStageImages, hasStagedImages }: ChatInputProps) {
  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: "",
    },
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  function onSubmit(data: FormSchema) {
    if (!data.message.trim() && !hasStagedImages) {
      return;
    }
    onSendMessage(data.message);
    form.reset();
  }

  const handleCameraClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const imageFiles = Array.from(files).filter(file => file.type.startsWith('image/'));
      const dataUrls: string[] = [];
      let filesRead = 0;
      
      if (imageFiles.length === 0) return;

      imageFiles.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
          dataUrls.push(e.target?.result as string);
          filesRead++;
          if (filesRead === imageFiles.length) {
            onStageImages(dataUrls);
          }
        }
        reader.readAsDataURL(file);
      });
    }
    if(fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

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
        <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex items-center gap-2 md:gap-4 p-2"
            autoComplete="off"
        >
            <Button
            type="button"
            size="icon"
            variant="ghost"
            className="group rounded-full w-12 h-12 md:w-14 md:h-14 shrink-0 p-0"
            aria-label="Open camera"
            onClick={handleCameraClick}
            >
            <Image src={cameraIcon} alt="Camera" width={40} height={40} className="w-10 h-10" />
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
            
            {form.watch("message") || hasStagedImages ? (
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
