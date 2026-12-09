"use client";

import type { AttemptRecord, MathTopic } from "@/types/math";
import type { TopicStat } from "@/lib/progress";

interface DashboardStatsProps {
  records: AttemptRecord[];
  topicStats: TopicStat[];
}

const TOPIC_META: Record<
  MathTopic,
  { label: string; barColor: string; badgeBg: string; badgeText: string }
> = {
  addition: {
    label: "Phép Cộng",
    barColor: "bg-emerald-500",
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-700",
  },
  subtraction: {
    label: "Phép Trừ",
    barColor: "bg-sky-500",
    badgeBg: "bg-sky-50",
    badgeText: "text-sky-700",
  },
  multiplication: {
    label: "Phép Nhân",
    barColor: "bg-violet-500",
    badgeBg: "bg-violet-50",
    badgeText: "text-violet-700",
  },
  division: {
    label: "Phép Chia",
    barColor: "bg-amber-500",
    badgeBg: "bg-amber-50",
    badgeText: "text-amber-700",
  },
  word_problem: {
    label: "Toán Lời Văn",
    barColor: "bg-rose-500",
    badgeBg: "bg-rose-50",
    badgeText: "text-rose-700",
  },
};

export default function DashboardStats({
  records,
  topicStats,
}: DashboardStatsProps) {
  const totalAttempts = records.length;
  const totalCorrect = records.filter((r) => r.isCorrect).length;
  const totalWrong = totalAttempts - totalCorrect;
  const overallAccuracy =
    totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Thẻ tổng quan */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Tổng số câu đã làm</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{totalAttempts}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Số câu đúng</p>
          <p className="mt-2 text-3xl font-bold text-emerald-600">{totalCorrect}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Số câu sai</p>
          <p className="mt-2 text-3xl font-bold text-rose-600">{totalWrong}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Tỷ lệ chính xác</p>
          <p className="mt-2 text-3xl font-bold text-indigo-600">
            {overallAccuracy}%
          </p>
        </div>
      </div>

      {/* Thanh tiến độ 5 kỹ năng */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Tiến độ theo 5 kỹ năng Toán
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Thống kê tỷ lệ làm đúng trên từng chủ đề luyện tập.
        </p>

        <div className="mt-5 space-y-4">
          {topicStats.map((stat) => {
            const meta = TOPIC_META[stat.topic] ?? {
              label: stat.name || stat.topic,
              barColor: "bg-indigo-500",
              badgeBg: "bg-slate-100",
              badgeText: "text-slate-700",
            };
            const wrong = stat.total - stat.correct;
            const percent = Math.max(0, Math.min(100, Math.round(stat.accuracy)));

            return (
              <div key={stat.topic} className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-medium ${meta.badgeBg} ${meta.badgeText}`}
                  >
                    {meta.label}
                  </span>
                  <div className="flex items-center gap-3 text-slate-600">
                    <span>
                      Đúng <strong className="text-emerald-600">{stat.correct}</strong>
                      {" / "}
                      Sai <strong className="text-rose-600">{wrong}</strong>
                    </span>
                    <span className="w-12 text-right font-semibold text-slate-900">
                      {percent}%
                    </span>
                  </div>
                </div>

                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${meta.barColor}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
