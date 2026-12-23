"use client";

import Link from "next/link";
import type { MathTopic } from "@/types/math";

export interface ResultSummaryProps {
  topic: MathTopic;
  total: number;
  correct: number;
  onRetry: () => void;
}

const TOPIC_LABELS: Record<MathTopic, string> = {
  addition: "Phép cộng",
  subtraction: "Phép trừ",
  multiplication: "Phép nhân",
  division: "Phép chia",
  word_problem: "Toán lời văn",
};

interface FeedbackTier {
  title: string;
  message: string;
  stars: number;
  accentColor: string;
  badgeClass: string;
}

function getFeedback(percentage: number, total: number): FeedbackTier {
  if (total === 0) {
    return {
      title: "Chưa có bài làm",
      message: "Hãy quay lại chọn chủ đề hoặc mức độ khác để bắt đầu nhé!",
      stars: 0,
      accentColor: "#64748b",
      badgeClass: "bg-slate-100 text-slate-700",
    };
  }
  if (percentage >= 90) {
    return {
      title: "Xuất sắc!",
      message: "Em làm bài rất chính xác. Tiếp tục phát huy nhé!",
      stars: 3,
      accentColor: "#10b981",
      badgeClass: "bg-emerald-100 text-emerald-700",
    };
  }
  if (percentage >= 70) {
    return {
      title: "Làm tốt lắm!",
      message: "Chỉ cần luyện thêm chút nữa là đạt điểm tuyệt đối rồi!",
      stars: 2,
      accentColor: "#3b82f6",
      badgeClass: "bg-blue-100 text-blue-700",
    };
  }
  if (percentage >= 50) {
    return {
      title: "Cố gắng thêm nhé!",
      message: "Em đã nắm được phần cơ bản. Thử làm lại để nhớ kỹ hơn nào!",
      stars: 1,
      accentColor: "#f59e0b",
      badgeClass: "bg-amber-100 text-amber-700",
    };
  }
  return {
    title: "Đừng nản nhé!",
    message:
      "Mỗi lần sai là một lần học được điều mới. Hãy thử lại hoặc hỏi gia sư AI nhé!",
    stars: 0,
    accentColor: "#f43f5e",
    badgeClass: "bg-rose-100 text-rose-700",
  };
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-8 w-8 transition-transform sm:h-9 sm:w-9 ${
        filled ? "scale-105 text-amber-400" : "text-slate-200"
      }`}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2.25l2.92 5.91 6.53.95-4.72 4.6 1.11 6.5L12 17.14l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z" />
    </svg>
  );
}

export function ResultSummary({
  topic,
  total,
  correct,
  onRetry,
}: ResultSummaryProps) {
  const safeTotal = Math.max(0, total);
  const safeCorrect = Math.min(Math.max(0, correct), safeTotal);
  const wrong = safeTotal - safeCorrect;
  const percentage =
    safeTotal > 0 ? Math.round((safeCorrect / safeTotal) * 100) : 0;

  const feedback = getFeedback(percentage, safeTotal);
  const topicLabel = TOPIC_LABELS[topic];

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (percentage / 100) * circumference;

  return (
    <section
      aria-label="Kết quả bài luyện tập"
      className="mx-auto w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8"
    >
      <span
        className={`inline-block rounded-full px-3.5 py-1 text-xs font-semibold sm:text-sm ${feedback.badgeClass}`}
      >
        {topicLabel}
      </span>

      <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
        {feedback.title}
      </h2>
      <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
        {feedback.message}
      </p>

      <div
        className="mt-4 flex items-center justify-center gap-1.5"
        aria-label={`Đạt ${feedback.stars} trên 3 sao`}
      >
        {[1, 2, 3].map((starIndex) => (
          <StarIcon key={starIndex} filled={starIndex <= feedback.stars} />
        ))}
      </div>

      <div className="relative mx-auto mt-6 flex h-36 w-36 items-center justify-center sm:h-40 sm:w-40">
        <svg
          viewBox="0 0 128 128"
          className="h-full w-full -rotate-90"
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Đạt ${percentage}% số câu đúng`}
        >
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="12"
          />
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke={feedback.accentColor}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className="transition-all duration-500 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            {percentage}%
          </span>
          <span className="text-xs font-medium text-slate-500">
            {safeCorrect}/{safeTotal} câu đúng
          </span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3">
        <div className="rounded-2xl bg-emerald-50 px-2 py-3 sm:px-3">
          <p className="text-xl font-bold text-emerald-700 sm:text-2xl">
            {safeCorrect}
          </p>
          <p className="mt-0.5 text-xs font-medium text-emerald-800/80">Đúng</p>
        </div>
        <div className="rounded-2xl bg-rose-50 px-2 py-3 sm:px-3">
          <p className="text-xl font-bold text-rose-700 sm:text-2xl">{wrong}</p>
          <p className="mt-0.5 text-xs font-medium text-rose-800/80">Sai</p>
        </div>
        <div className="rounded-2xl bg-slate-100 px-2 py-3 sm:px-3">
          <p className="text-xl font-bold text-slate-800 sm:text-2xl">
            {safeTotal}
          </p>
          <p className="mt-0.5 text-xs font-medium text-slate-600">Tổng câu</p>
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:justify-center sm:gap-3">
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:w-auto"
        >
          Làm lại
        </button>

        <Link
          href="/dashboard"
          className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 sm:w-auto"
        >
          Xem Dashboard
        </Link>

        <Link
          href="/"
          className="inline-flex w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 sm:w-auto"
        >
          Về trang chủ
        </Link>
      </div>
    </section>
  );
}

export default ResultSummary;
