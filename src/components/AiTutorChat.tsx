"use client";

import React, { useEffect, useRef, useState } from "react";
import LatexText from "@/components/LatexText";

export interface ChatMessage {
  role: "user" | "assistant";
  text: string;
  isFallback?: boolean;
}

export interface AiTutorChatProps {
  /** Nội dung đề bài hiện tại */
  question: string;
  /** Mảng các câu gợi ý từ MathQuestion.hints */
  hints?: string[];
  /** Đáp án học sinh vừa chọn (rỗng nếu chưa chọn) */
  studentAnswer?: string;
  /** Nhãn phụ cho tên chủ đề (không bắt buộc) */
  topicLabel?: string;
  /** Class Tailwind bổ sung từ component cha */
  className?: string;
}

interface ChatApiResponse {
  reply?: string;
  isFallback?: boolean;
}

const QUICK_PROMPTS = [
  "Em chưa hiểu bước đầu ạ",
  "Cho em ví dụ chia kẹo đi ạ",
  "Cho em thêm một gợi ý nhé",
];

function createWelcomeMessage(question: string): ChatMessage {
  const shortQuestion = question.trim() ? `\n"${question.trim()}"` : "";
  return {
    role: "assistant",
    text: `Chào em! Mình là gia sư AI. Mình sẽ không bật mí đáp án đâu mà sẽ cùng em giải từng bước nhé!${shortQuestion}\nEm đang vướng ở chỗ nào nào?`,
  };
}

export default function AiTutorChat({
  question,
  hints = [],
  studentAnswer = "",
  topicLabel,
  className = "",
}: AiTutorChatProps) {
  const [prevQuestion, setPrevQuestion] = useState(question);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    createWelcomeMessage(question),
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Tự động làm mới hội thoại khi học sinh chuyển sang câu hỏi khác (chuẩn React 19)
  if (prevQuestion !== question) {
    setPrevQuestion(question);
    setMessages([createWelcomeMessage(question)]);
    setInput("");
    setIsLoading(false);
  }

  // Cuộn mượt xuống tin nhắn mới nhất
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  async function sendMessage(rawText: string) {
    const text = rawText.trim();
    if (!text || isLoading) return;

    const userMessage: ChatMessage = { role: "user", text };
    const nextMessages = [...messages, userMessage];

    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question,
          hints,
          studentAnswer,
          messages: nextMessages.map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });

      const data = (await response.json()) as ChatApiResponse;
      const replyText =
        data.reply?.trim() ||
        hints[0]?.trim() ||
        "Em thử đọc kỹ đề bài và tìm xem có những con số nào quan trọng nhé!";

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: replyText,
          isFallback: Boolean(data.isFallback),
        },
      ]);
    } catch {
      const fallbackText =
        hints[0]?.trim() ||
        "Hiện mạng đang hơi chậm một chút. Em thử đọc lại đề bài và chia nhỏ bài toán thành từng bước nhé!";

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: fallbackText,
          isFallback: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void sendMessage(input);
  }

  return (
    <section
      aria-label="Khung chat gia sư AI gợi mở"
      className={`flex h-[520px] w-full flex-col overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-sm ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-3 text-white">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M12 8V4H8" />
              <rect width="16" height="12" x="4" y="8" rx="2" />
              <path d="M2 14h2" />
              <path d="M20 14h2" />
              <path d="M15 13v2" />
              <path d="M9 13v2" />
            </svg>
          </div>
          <div>
            <h2 className="text-sm font-bold leading-tight">
              Gia Sư AI Gợi Mở (Socratic)
            </h2>
            <p className="text-xs text-sky-100">
              {topicLabel ? `Chủ đề: ${topicLabel}` : "Gợi ý từng bước, không lộ đáp án"}
            </p>
          </div>
        </div>
        <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-medium">
          Trực tuyến
        </span>
      </div>

      {/* Khu vực tin nhắn */}
      <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4">
        {messages.map((msg, idx) => {
          const isUser = msg.role === "user";
          return (
            <div
              key={`${msg.role}-${idx}`}
              className={`flex ${isUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line shadow-sm ${
                  isUser
                    ? "rounded-br-md bg-blue-600 text-white"
                    : "rounded-bl-md border border-slate-200 bg-white text-slate-800"
                }`}
              >
                <p>
                  <LatexText text={msg.text} />
                </p>
                {!isUser && msg.isFallback && (
                  <p className="mt-1.5 text-[11px] font-medium text-amber-600">
                    Chế độ gợi ý dự phòng (offline)
                  </p>
                )}
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-500 shadow-sm">
              <span className="inline-flex gap-1" aria-hidden="true">
                <span className="h-2 w-2 animate-bounce rounded-full bg-sky-400 [animation-delay:-0.2s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-sky-500 [animation-delay:-0.1s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-sky-600" />
              </span>
              <span>Gia sư đang suy nghĩ...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Nút hỏi nhanh */}
      <div className="flex flex-wrap gap-1.5 border-t border-slate-100 bg-white px-3 pt-2.5">
        {QUICK_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={isLoading}
            onClick={() => void sendMessage(prompt)}
            className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-700 transition hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Ô nhập câu hỏi */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 bg-white p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isLoading}
          placeholder="Nhập câu hỏi của em..."
          aria-label="Nhập câu hỏi gửi gia sư AI"
          className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-100 disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="inline-flex items-center justify-center rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Gửi
        </button>
      </form>
    </section>
  );
}
