/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, X, Sparkles, Copy, Check, MessageSquare } from "lucide-react";
import { EventBrief, GeneratedDocuments } from "../types";

interface Message {
  role: "user" | "assistant";
  text: string;
}

interface ChatCopilotProps {
  isOpen: boolean;
  onClose: () => void;
  brief: EventBrief;
  generatedDocs: GeneratedDocuments | null;
  triggerToast: (msg: string) => void;
}

export default function ChatCopilot({
  isOpen,
  onClose,
  brief,
  generatedDocs,
  triggerToast
}: ChatCopilotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Halo! Saya SekreAI Assistant. Saya siap membantu merevisi proposal, menata ulang timeline, mencari ide sponsorship, atau merapikan RAB kegiatanmu. Ada yang ingin kamu diskusikan?"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isSending]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isSending) return;

    const userMessage: Message = { role: "user", text: textToSend };
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsSending(true);

    try {
      // Map frontend role to backend role
      const historyPayload = messages.map(msg => ({
        role: msg.role === "user" ? "user" : "model",
        text: msg.text
      }));

      const response = await fetch("/api/chat-docs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: historyPayload,
          brief,
          currentDocs: generatedDocs
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Gagal mendapatkan respon dari SekreAI Server.");
      }

      const data = await response.json();
      const assistantMessage: Message = { role: "assistant", text: data.reply };
      setMessages(prev => [...prev, assistantMessage]);

    } catch (err: any) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          text: `⚠️ Maaf, terjadi kesalahan: ${err.message || "Gagal menghubungi server."}`
        }
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleCopyText = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    triggerToast("Teks disalin ke clipboard!");
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  const suggestedPrompts = [
    "💡 Ide sponsorship menarik",
    "💵 Cara menghemat RAB",
    "📅 Rundown acara alternatif",
    "📝 Perbaiki latar belakang"
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop on mobile */}
          <div 
            className="fixed inset-0 bg-slate-900/30 backdrop-blur-xs z-[60] lg:hidden"
            onClick={onClose}
          />

          {/* Chat Sidebar Container */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full sm:w-96 bg-white border-l border-slate-200 shadow-2xl z-[70] flex flex-col"
            id="chat-copilot-container"
          >
            {/* Sidebar Header */}
            <div className="p-4 border-b border-slate-150 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center space-x-2">
                <div className="bg-indigo-50 p-1.5 rounded-lg text-indigo-600">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 tracking-tight">AI Chat Assistant</h3>
                  <p className="text-[10px] text-slate-500 font-medium font-sans">Diskusikan rancangan acaramu</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-1.5 hover:bg-slate-200/60 text-slate-400 hover:text-slate-700 rounded-lg transition-colors cursor-pointer"
                title="Tutup Chat"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Quick Suggestions Ribbon */}
            <div className="px-4 py-2 bg-indigo-50/20 border-b border-slate-100 flex gap-1.5 overflow-x-auto scrollbar-none whitespace-nowrap">
              {suggestedPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(prompt.substring(2))} // strip emoji
                  disabled={isSending}
                  className="px-2.5 py-1.5 bg-white hover:bg-indigo-50 border border-slate-200/70 hover:border-indigo-200 text-slate-700 hover:text-indigo-700 rounded-lg text-[10px] font-bold transition-all shadow-3xs cursor-pointer disabled:opacity-55"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Message Stream */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/30">
              {messages.map((msg, index) => {
                const isUser = msg.role === "user";
                return (
                  <div key={index} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                    <div 
                      className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed shadow-3xs relative group transition-all ${
                        isUser 
                          ? "bg-indigo-600 text-white rounded-br-none" 
                          : "bg-white border border-slate-200 text-slate-800 rounded-bl-none"
                      }`}
                    >
                      <p className="whitespace-pre-wrap font-medium">{msg.text}</p>
                      
                      {/* Copy option for assistant bubbles */}
                      {!isUser && (
                        <button
                          onClick={() => handleCopyText(msg.text, index)}
                          className="absolute right-2 bottom-1.5 opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-100 text-slate-400 hover:text-slate-650 rounded border border-slate-200 bg-white transition-all cursor-pointer"
                          title="Salin Teks"
                        >
                          {copiedIndex === index ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Animated Loading Bubble */}
              {isSending && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-none p-3 shadow-3xs flex items-center space-x-1.5">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputValue);
              }}
              className="p-3 border-t border-slate-200 bg-white flex gap-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                disabled={isSending}
                placeholder="Tulis pesan..."
                className="flex-1 px-3.5 py-2.5 text-xs border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-xl bg-slate-50/50 focus:bg-white placeholder:text-slate-400 font-semibold"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isSending}
                className="p-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-100 text-white disabled:text-slate-400 rounded-xl shadow-md disabled:shadow-none transition-all cursor-pointer flex items-center justify-center shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
