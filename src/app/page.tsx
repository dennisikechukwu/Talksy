"use client";

import { useEffect, useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Initial greeting message
  useEffect(() => {
    setMessages([
      {
        role: "assistant",
        content: "Hi 👋 How can I help you today?",
      },
    ]);
  }, []);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages: Message[] = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: newMessages }),
      });

      const data = await res.json();

      const reply =
        data?.choices?.[0]?.message?.content ||
        "⚠️ No response received from model.";

      setMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch (error) {
      console.error(error);
      setMessages([
        ...newMessages,
        { role: "assistant", content: "⚠️ Error connecting to API." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-50 p-4 mt-10">
      <div className="w-full max-w-2xl flex flex-col bg-white shadow-xl rounded-lg overflow-hidden">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4 text-center font-semibold font-serif">
          TALKSY
        </div>

        {/* Chat Messages */}
        <div className="flex-1 h-96 overflow-y-auto p-4 space-y-3">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`p-3 rounded-lg max-w-xs ${
                msg.role === "user"
                  ? "bg-blue-500 text-white font-serif self-end ml-auto"
                  : "bg-gray-200 text-gray-900 font-serif self-start mr-auto"
              }`}
            >
              {msg.content}
            </div>
          ))}

          {/* Loading bubble */}
          {isLoading && (
            <div className="p-3 rounded-lg max-w-xs bg-gray-300 text-gray-700 self-start mr-auto animate-pulse">
              Bot is thinking…
            </div>
          )}
        </div>

        {/* Input Box */}
        <div className="flex border-t p-3 gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            className="flex-1 border rounded-lg p-3 outline-none"
            placeholder="Type your message..."
          />
          <button
            className="bg-blue-500 text-white px-4 rounded-lg font-bold"
            onClick={sendMessage}
            disabled={isLoading}
          >
            {isLoading ? "..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
}
