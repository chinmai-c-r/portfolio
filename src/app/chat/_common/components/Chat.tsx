"use client";

import { useChat } from "@/app/chat/_common/hooks/useChat";
import {
  setInputText,
  useChatStore,
} from "@/app/chat/_common/stores/useChatStore";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { RefreshCcwIcon, SendIcon } from "lucide-react";

export default function Chat() {
  const messages = useChatStore((state) => state.messages);
  const streamingMessage = useChatStore((state) => state.streamingMessage);
  const inputText = useChatStore((state) => state.inputText);
  // const openAIKey = useChatStore((state) => state.openAIKey);
  const { chatContainerRef, sendMessage } = useChat();

  return (
    <div className="p-6 h-full max-w-4xl w-full">
      <Card className="h-full rounded-lg shadow-lg border border-muted flex flex-col justify-items-start relative">
        <CardHeader className="text-center">
          <h2 className="text-lg font-semibold">
            Chat with Bot ( Socket.io, Python Fast API, Deep Seek AI Example )
          </h2>
          {/* <Input
            type="password"
            placeholder="Enter openai key"
            value={openAIKey || ""}
            onChange={(e) => setOpenAIKey(e.target.value)}
            className="flex-1"
          /> */}
        </CardHeader>
        <CardContent className="h-full overflow-hidden">
          <ScrollArea ref={chatContainerRef} className="h-full pr-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`mb-4 flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`rounded-md px-4 py-2 ${
                    msg.sender === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  <strong>{msg.sender === "user" ? "You" : "Bot"}</strong>:{" "}
                  {msg.text}
                </div>
              </div>
            ))}

            {streamingMessage && (
              <div className="mb-4 flex justify-start">
                <div className="rounded-md bg-muted px-4 py-2 text-muted-foreground">
                  <strong>Bot:</strong> {streamingMessage}
                </div>
              </div>
            )}
          </ScrollArea>
        </CardContent>
        <CardFooter>
          <form onSubmit={sendMessage} className="w-full flex gap-2">
            <Input
              type="text"
              placeholder="Type a message..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1"
            />
            <Button
              type="button"
              variant="secondary"
              size="icon"
              onClick={() => setInputText("")}
            >
              <RefreshCcwIcon />
            </Button>
            <Button type="submit" variant="default" size="icon">
              <SendIcon />
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
