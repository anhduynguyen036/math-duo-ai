"use client";

import katex from "katex";
import { ArrowRight } from "lucide-react";
import type { DifficultyLevel, MathQuestion } from "@/types/math";

export interface QuizCardProps {
  question: MathQuestion;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: string | null;
  onSelectAnswer: (option: string, isCorrect: boolean) => void;
  onNext: () => void;
  isLastQuestion: boolean;
}

const OPTION_LABELS = ["A", "B", "C", "D"] as const;

const DIFFICULTY_BADGE: Record<
  DifficultyLevel,
  { label: string; className: string }
> = {
  easy: {
    label: "Dễ",
    className: "border-emerald-200 bg-emerald-50 text-emerald-700",
  },
  medium: {
    label: "Vừa",
    className: "border-amber-200 bg-amber-50 text-amber-700",
  },
  hard: {
    label: "Khó",
    className: "border-rose-200 bg-rose-50 text-rose-700",
  },
};

/** Hiển thị văn bản có công thức Toán bọc trong $...$ bằng KaTeX */
function MathText({ text }: { text: string }) {
  const parts = text.split(/(\$[^$]+\$)/g);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
          const html = katex.renderToString(part.slice(1, -1), {
            throwOnError: false,
          });
          return <span key={index} dangerouslySetInnerHTML={{ __html: html }} />;
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

export default function QuizCard({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onSelectAnswer,
  onNext,
  isLastQuestion,
}: QuizCardProps) {
  const hasAnswered = selectedAnswer !== null;
  const isCorrect = hasAnswered && selectedAnswer === question.correctAnswer;
  const badge = DIFFICULTY_BADGE[question.difficulty];

  return (
    <section
      aria-label="Thẻ câu hỏi luyện tập"
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
    >
      {/* Thông tin câu hỏi */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-bold text-indigo-600">
          Câu {questionNumber} / {totalQuestions}
        </span>
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-700">
            Lớp {question.grade}
          </span>
          <span className={`rounded-full border px-2.5 py-1 ${badge.className}`}>
            Mức độ: {badge.label}
          </span>
        </div>
      </div>

      {/* Đề bài */}
      <h2 className="mb-6 text-lg font-bold leading-relaxed text-slate-900 sm:text-xl">
        <MathText text={question.question} />
      </h2>

      {/* 4 đáp án A / B / C / D */}
      <div className="grid gap-3 sm:grid-cols-2">
        {question.options.map((option, idx) => {
          const label = OPTION_LABELS[idx] ?? String(idx + 1);
          const isThisCorrect = option === question.correctAnswer;
          const isThisSelected = option === selectedAnswer;

          let cardStyle =
            "border-slate-200 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/50";
          let badgeStyle = "bg-slate-100 text-slate-700";

          if (hasAnswered) {
            if (isThisCorrect) {
              cardStyle = "border-emerald-500 bg-emerald-50 text-emerald-900";
              badgeStyle = "bg-emerald-600 text-white";
            } else if (isThisSelected) {
              cardStyle = "border-rose-400 bg-rose-50 text-rose-900";
              badgeStyle = "bg-rose-600 text-white";
            } else {
              cardStyle = "border-slate-200 bg-slate-50 text-slate-400 opacity-75";
              badgeStyle = "bg-slate-200 text-slate-500";
            }
          }

          return (
            <button
              key={`${question.id}-opt-${idx}`}
              type="button"
              disabled={hasAnswered}
              onClick={() => onSelectAnswer(option, isThisCorrect)}
              className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left text-base font-semibold transition ${cardStyle} ${
                hasAnswered ? "cursor-default" : "cursor-pointer"
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${badgeStyle}`}
              >
                {label}
              </span>
              <span className="flex-1">
                <MathText text={option} />
              </span>
            </button>
          );
        })}
      </div>

      {/* Kết quả chấm + Lời giải chi tiết */}
      {hasAnswered && (
        <div className="mt-6 space-y-4">
          <div
            className={`rounded-2xl border p-4 ${
              isCorrect
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-rose-200 bg-rose-50 text-rose-900"
            }`}
          >
            <p className="font-bold">
              {isCorrect ? (
                "Chính xác! Em làm giỏi lắm!"
              ) : (
                <>
                  Chưa đúng rồi! Đáp án đúng là:{" "}
                  <span className="underline">
                    <MathText text={question.correctAnswer} />
                  </span>
                </>
              )}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              <strong className="text-slate-900">Lời giải: </strong>
              <MathText text={question.explanation} />
            </p>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700"
            >
              {isLastQuestion ? "Xem kết quả tổng kết" : "Câu tiếp theo"}
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}