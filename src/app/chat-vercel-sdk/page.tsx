"use client";

import { useChat } from "@ai-sdk/react";
import { useEffect, useRef } from "react";

export default function Chat() {
  const { messages, input, handleInputChange, handleSubmit } = useChat();
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="w-full h-screen flex flex-row justify-center overflow-hidden p-6">
      <div className="bg-background rounded-lg border border-muted max-w-2xl w-full h-full flex flex-col relative">
        {/* Header */}
        <h2 className="text-lg font-semibold p-4 border-b border-muted">
          Chat with Bot (Vercel AI SDK, SSE, Realtime)
        </h2>

        {/* Messages Container */}
        <div className="flex flex-col overflow-y-auto p-4 space-y-3 h-[calc(100vh-184px)]">
          {messages.map((m, index) => (
            <div
              key={index}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`whitespace-pre-wrap px-4 py-2 rounded-lg max-w-[80%] ${
                  m.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {m.content}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Field */}
        <form
          onSubmit={handleSubmit}
          className="w-full p-4 border-t border-muted absolute bottom-0"
        >
          <input
            className="w-full p-2 border rounded-lg focus:outline-none"
            value={input}
            placeholder="Say something..."
            onChange={handleInputChange}
          />
        </form>
      </div>
    </div>
  );
}
