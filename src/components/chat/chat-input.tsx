"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SendHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  message: z.string().min(1, { message: "Message cannot be empty." }),
});

type FormSchema = z.infer<typeof formSchema>;

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

export function ChatInput({ onSendMessage, isLoading }: ChatInputProps) {
  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: "",
    },
  });

  function onSubmit(data: FormSchema) {
    onSendMessage(data.message);
    form.reset();
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex items-center gap-3 p-3"
        autoComplete="off"
      >
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem className="flex-1">
              <FormControl>
                <Input
                  placeholder="Type a message..."
                  className="rounded-full h-12 px-5 bg-background border-border/80 focus-visible:ring-primary/50"
                  {...field}
                  disabled={isLoading}
                />
              </FormControl>
            </FormItem>
          )}
        />
        <Button 
          type="submit" 
          size="icon" 
          className="group rounded-full w-12 h-12 shrink-0 bg-gradient-to-br from-primary to-accent text-white shadow-lg hover:shadow-primary/50 transition-shadow disabled:shadow-none disabled:opacity-50"
          disabled={isLoading || !form.watch("message")}
          aria-label="Send message"
        >
          <SendHorizontal className={cn("h-6 w-6 transition-transform", isLoading ? "animate-pulse" : "group-hover:translate-x-0.5")} />
        </Button>
      </form>
    </Form>
  );
}
