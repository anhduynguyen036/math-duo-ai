"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { BookOpen, ChartColumn, House } from "lucide-react";
import AiTutorChat from "@/components/AiTutorChat";
import QuizCard from "@/components/QuizCard";
import { ALL_QUESTIONS } from "@/data/questions";
import { saveAttempt } from "@/lib/progress";
import {
  MATH_TOPICS,
  type DifficultyLevel,
  type MathQuestion,
  type MathTopic,
} from "@/types/math";

const DIFFICULTY_FILTERS: { value?: DifficultyLevel; label: string }[] = [
  { value: undefined, label: "Tất cả" },
  { value: "easy", label: "Dễ" },
  { value: "medium", label: "Vừa" },
  { value: "hard", label: "Khó" },
];

interface PracticeSessionProps {
  topic: MathTopic;
  topicName: string;
  difficulty?: DifficultyLevel;
  questions: MathQuestion[];
}
function formatPlainMath(text: string): string {
  return text
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, "$1/$2")
    .replace(/\\text\{([^{}]*)\}/g, "$1")
    .replace(/\\times/g, "×")
    .replace(/\\div/g, "÷")
    .replace(/\$/g, "");
}
function PracticeSession({
  topic,
  topicName,
  difficulty,
  questions,
}: PracticeSessionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questions[currentIndex];

  function handleSelectAnswer(option: string, isCorrect: boolean) {
    if (!currentQuestion || selectedAnswer !== null) return;

    setSelectedAnswer(option);
    if (isCorrect) {
      setCorrectCount((prev) => prev + 1);
    }

    saveAttempt({
      questionId: currentQuestion.id,
      topic,
      isCorrect,
    });
  }

  function handleNext() {
    if (currentIndex + 1 >= questions.length) {
      setIsFinished(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
    }
  }

  function handleRetry() {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setCorrectCount(0);
    setIsFinished(false);
  }

  const progressPercent =
    questions.length === 0
      ? 0
      : Math.round(
          ((isFinished ? questions.length : currentIndex + (selectedAnswer ? 1 : 0)) /
            questions.length) *
            100
        );

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-8 lg:px-12">
      {/* Thanh tiêu đề chủ đề + bộ lọc mức độ */}
      <div className="mb-6 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-indigo-600 uppercase">
            <BookOpen size={16} />
            <span>Luyện tập kỹ năng</span>
          </div>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {topicName}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Đã đúng:{" "}
            <strong className="text-emerald-600">{correctCount}</strong> /{" "}
            {questions.length} câu
          </p>
        </div>

        {/* Chuyển nhanh mức độ */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200 bg-slate-50 p-1">
          {DIFFICULTY_FILTERS.map((item) => {
            const isActive = difficulty === item.value;
            const href = item.value
              ? `/practice/${topic}?difficulty=${item.value}`
              : `/practice/${topic}`;

            return (
              <Link
                key={item.label}
                href={href}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-white hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Thanh tiến độ bài làm */}
      <div className="mb-6 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-indigo-600 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {questions.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-base font-semibold text-slate-700">
            Hiện chưa có câu hỏi nào cho bộ lọc này.
          </p>
          <Link
            href={`/practice/${topic}`}
            className="mt-4 inline-flex rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
          >
            Xem tất cả câu hỏi của chủ đề
          </Link>
        </div>
      ) : isFinished ? (
        /* Màn hình tổng kết điểm (có thể thay bằng <ResultSummary /> khi ghép nhánh feat/ui-qa) */
        <section className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <p className="text-sm font-bold tracking-wider text-indigo-600 uppercase">
            Hoàn thành bài luyện tập
          </p>
          <h2 className="mt-2 text-3xl font-black text-slate-900">
            {correctCount} / {questions.length} câu đúng
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Tỷ lệ chính xác:{" "}
            <strong className="text-indigo-600">
              {Math.round((correctCount / questions.length) * 100)}%
            </strong>{" "}
            — Kết quả đã được lưu vào Dashboard tiến độ!
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleRetry}
              className="rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
            >
              Làm lại
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
            >
              <House size={18} />
              Về trang chủ
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-2xl border border-indigo-200 bg-indigo-50 px-5 py-3 text-sm font-bold text-indigo-700 transition hover:bg-indigo-100"
            >
              <ChartColumn size={18} />
              Xem Dashboard
            </Link>
          </div>
        </section>
      ) : (
        /* Bố cục 2 cột: Bên trái giải câu hỏi - Bên phải khung chat Gia sư AI */
        <div className="grid items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <QuizCard
              question={currentQuestion}
              questionNumber={currentIndex + 1}
              totalQuestions={questions.length}
              selectedAnswer={selectedAnswer}
              onSelectAnswer={handleSelectAnswer}
              onNext={handleNext}
              isLastQuestion={currentIndex + 1 === questions.length}
            />
          </div>

          <div className="lg:col-span-5">
            <AiTutorChat
              question={formatPlainMath(currentQuestion.question)}
              hints={currentQuestion.hints.map(formatPlainMath)}
              studentAnswer={
                selectedAnswer ? formatPlainMath(selectedAnswer) : ""
              }
              topicLabel={topicName}
            />
          </div>
        </div>
      )}
    </main>
  );
}

function PracticeContent() {
  const params = useParams();
  const searchParams = useSearchParams();

  const rawTopic = typeof params?.topic === "string" ? params.topic : "";
  const topicMeta = MATH_TOPICS.find((item) => item.id === rawTopic);

  const rawDifficulty = searchParams.get("difficulty");
  const validDifficulty: DifficultyLevel | undefined =
    rawDifficulty === "easy" ||
    rawDifficulty === "medium" ||
    rawDifficulty === "hard"
      ? rawDifficulty
      : undefined;

  if (!topicMeta) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-12 text-center">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">
            Không tìm thấy chủ đề Toán này
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Vui lòng quay lại trang chủ để chọn một trong 5 kỹ năng Toán tiểu học.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700"
          >
            <House size={18} />
            Về trang chủ
          </Link>
        </div>
      </main>
    );
  }

  const filteredQuestions = ALL_QUESTIONS.filter(
    (q) =>
      q.topic === topicMeta.id &&
      (validDifficulty ? q.difficulty === validDifficulty : true)
  );

  return (
    <PracticeSession
      key={`${topicMeta.id}-${validDifficulty ?? "all"}`}
      topic={topicMeta.id}
      topicName={topicMeta.name}
      difficulty={validDifficulty}
      questions={filteredQuestions}
    />
  );
}

export default function PracticePage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-7xl px-4 py-12 text-center text-slate-500">
          Đang tải bài luyện tập...
        </main>
      }
    >
      <PracticeContent />
    </Suspense>
  );
}