import { useState } from "react";
import { 
  Send, 
  BotMessageSquare, 
  X, 
  Crown, 
  Sparkles,
  MessageSquare,
  User
} from "lucide-react";

interface Message {
  type: "user" | "bot";
  text: string;
}

function ChatBot() {
  const [open, setOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState<string>("");

  const sendMessage = async (): Promise<void> => {
    if (!input.trim()) return;

    const userMessage: Message = {
      type: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const res = await fetch("http://localhost:4000/api/v1/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data: { reply: string } = await res.json();

      const botMessage: Message = {
        type: "bot",
        text: data.reply,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          text: "AI Manager is currently unavailable.",
        },
      ]);
    }

    setInput("");
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="fixed z-60 bottom-6 right-6 bg-gradient-to-r from-red-700 to-red-900 hover:from-red-600 hover:to-red-800 text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-6 border-2 border-yellow-400/50 group"
      >
        {open ? (
          <X className="w-7 h-7 group-hover:rotate-90 transition-transform duration-300" />
        ) : (
          <BotMessageSquare className="w-7 h-7 animate-pulse" />
        )}
      </button>

      {/* Chat Panel */}
      {open && (
        <div className="fixed z-50 bottom-24 right-3 md:right-6 w-76 md:w-96 h-[32rem] bg-gradient-to-b from-red-950 via-red-900 to-red-950 rounded-2xl flex flex-col shadow-2xl border border-yellow-400/30 backdrop-blur-sm animate-in slide-in-from-bottom-5 duration-300">
          
          {/* Header */}
          <div className="p-4 border-b border-yellow-400/30 bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 rounded-t-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div>
                  <h3 className="font-bold text-yellow-400 flex items-center gap-2">
                    Ob AI Manager
                    <Sparkles className="w-4 h-4 text-yellow-300" />
                  </h3>
                  <p className="text-xs text-yellow-300/70">Royal Concierge</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-yellow-400/70 hover:text-yellow-300 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-red-700 scrollbar-track-transparent">
            {messages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-70">
                <MessageSquare className="w-12 h-12 text-red-400/50 mb-3" />
                <p className="text-yellow-300/70 font-light">
                  How may I assist Your Majesty?
                </p>
              </div>
            )}
            
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex items-start gap-2 ${
                  msg.type === "user" ? "flex-row-reverse" : ""
                }`}
              >
                {/* Avatar */}
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  msg.type === "user" 
                    ? "bg-gradient-to-br from-red-600 to-red-800" 
                    : "bg-gradient-to-br from-red-700 to-yellow-700"
                }`}>
                  {msg.type === "user" ? (
                    <User className="w-4 h-4 text-white" />
                  ) : (
                    <Crown className="w-4 h-4 text-white" />
                  )}
                </div>

                {/* Message Bubble */}
                <div
                  className={`max-w-[70%] p-3 rounded-2xl ${
                    msg.type === "user"
                      ? "bg-gradient-to-r from-red-600 to-red-700 text-white rounded-tr-none"
                      : "bg-gradient-to-r from-red-900/90 to-red-800/90 text-yellow-100 rounded-tl-none border border-yellow-400/30"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-yellow-400/30 bg-gradient-to-r from-yellow-500/5 to-yellow-600/5 rounded-b-2xl">
            <div className="flex gap-2">
              <input
                className="flex-1 bg-red-950/50 text-yellow-100 px-4 py-3 rounded-xl border border-yellow-400/30 focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-500/20 placeholder-yellow-300/50 transition-all"
                value={input}
                placeholder="Type your message..."
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setInput(e.target.value)
                }
                onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                  if (e.key === "Enter") sendMessage();
                }}
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim()}
                className="bg-gradient-to-r from-red-700 to-red-800 hover:from-red-600 hover:to-red-700 disabled:from-red-900/50 disabled:to-red-900/50 disabled:cursor-not-allowed text-white px-5 py-3 rounded-xl flex items-center gap-2 transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:hover:scale-100 border border-yellow-400/30"
              >
                <Send className="w-4 h-4" />
                <span className="hidden  md:inline">Send</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ChatBot;