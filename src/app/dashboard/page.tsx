"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DashboardStats from "@/components/DashboardStats";
import type { AttemptRecord, MathTopic } from "@/types/math";
import {
  clearProgress,
  getProgress,
  getTopicStats,
  seedDemoProgress,
  type TopicStat,
} from "@/lib/progress";

const TOPIC_LABELS: Record<MathTopic, string> = {
  addition: "Phép Cộng",
  subtraction: "Phép Trừ",
  multiplication: "Phép Nhân",
  division: "Phép Chia",
  word_problem: "Toán Lời Văn",
};

export default function DashboardPage() {
  const [records, setRecords] = useState<AttemptRecord[]>([]);
  const [topicStats, setTopicStats] = useState<TopicStat[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const loadData = () => {
    const progress = getProgress();
    const stats = getTopicStats(progress);
    setRecords(progress);
    setTopicStats(stats);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadData();
      setIsLoaded(true);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const handleSeedDemo = () => {
    seedDemoProgress();
    loadData();
  };

  const handleClearProgress = () => {
    clearProgress();
    loadData();
  };

  const recentRecords = [...records].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header & Nút thao tác */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Dashboard Quản Lý Tiến Độ
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Theo dõi kết quả luyện tập 5 kỹ năng Toán dành cho phụ huynh và giáo viên.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleSeedDemo}
            className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            Nạp dữ liệu mẫu
          </button>
          <button
            type="button"
            onClick={handleClearProgress}
            className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-100"
          >
            Xóa dữ liệu
          </button>
        </div>
      </div>

      {!isLoaded ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">
          Đang tải dữ liệu tiến độ...
        </div>
      ) : (
        <div className="space-y-8">
          <DashboardStats records={records} topicStats={topicStats} />

          {/* Lịch sử làm bài */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                Lịch sử làm bài gần đây
              </h2>
              <Link
                href="/"
                className="text-sm font-medium text-indigo-600 hover:underline"
              >
                Luyện tập thêm
              </Link>
            </div>

            {recentRecords.length === 0 ? (
              <div className="rounded-xl bg-slate-50 p-6 text-center text-sm text-slate-500">
                Chưa có dữ liệu làm bài. Hãy bấm{" "}
                <strong className="text-slate-700">Nạp dữ liệu mẫu</strong> để xem thử
                hoặc quay lại trang chủ để bắt đầu luyện tập.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-3 pr-4 font-medium">Mã câu hỏi</th>
                      <th className="py-3 pr-4 font-medium">Chủ đề</th>
                      <th className="py-3 pr-4 font-medium">Kết quả</th>
                      <th className="py-3 font-medium">Thời gian</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {recentRecords.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50">
                        <td className="py-3 pr-4 font-mono text-xs text-slate-700">
                          {item.questionId}
                        </td>
                        <td className="py-3 pr-4 font-medium text-slate-800">
                          {TOPIC_LABELS[item.topic] ?? item.topic}
                        </td>
                        <td className="py-3 pr-4">
                          {item.isCorrect ? (
                            <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                              Đúng
                            </span>
                          ) : (
                            <span className="inline-flex rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700">
                              Sai
                            </span>
                          )}
                        </td>
                        <td className="py-3 text-slate-500">
                          {new Date(item.timestamp).toLocaleString("vi-VN")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
