import { AttemptRecord, MATH_TOPICS, MathTopic } from "@/types/math";

const STORAGE_KEY = "math_duo_progress_v1";

/** Đọc toàn bộ lịch sử làm bài từ localStorage (an toàn khi chạy trên SSR). */
export function getProgress(): AttemptRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as AttemptRecord[]) : [];
  } catch {
    return [];
  }
}

/** Lưu thêm 1 lượt làm bài mới của học sinh vào localStorage. */
export function saveAttempt(
  input: Omit<AttemptRecord, "id" | "timestamp">
): AttemptRecord[] {
  const current = getProgress();
  const nextRecord: AttemptRecord = {
    ...input,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: Date.now(),
  };
  const updated = [nextRecord, ...current];
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }
  return updated;
}

/** Xóa toàn bộ lịch sử làm bài (dùng khi muốn reset Dashboard). */
export function clearProgress(): void {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(STORAGE_KEY);
  }
}

/** Nạp nhanh dữ liệu mẫu để demo Dashboard trước giảng viên. */
export function seedDemoProgress(): AttemptRecord[] {
  const now = Date.now();
  const demo: AttemptRecord[] = [
    { id: "demo-1", questionId: "add-01", topic: "addition", isCorrect: true, timestamp: now - 3600_000 * 5 },
    { id: "demo-2", questionId: "add-02", topic: "addition", isCorrect: true, timestamp: now - 3600_000 * 4 },
    { id: "demo-3", questionId: "sub-01", topic: "subtraction", isCorrect: false, timestamp: now - 3600_000 * 3 },
    { id: "demo-4", questionId: "mul-01", topic: "multiplication", isCorrect: true, timestamp: now - 3600_000 * 2 },
    { id: "demo-5", questionId: "div-01", topic: "division", isCorrect: false, timestamp: now - 3600_000 },
    { id: "demo-6", questionId: "wp-01", topic: "word_problem", isCorrect: true, timestamp: now - 1800_000 },
  ];
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(demo));
  }
  return demo;
}

export interface TopicStat {
  topic: MathTopic;
  name: string;
  total: number;
  correct: number;
  accuracy: number;
}

/** Tổng hợp tỷ lệ đúng/sai theo từng trong 5 chủ đề cho Dashboard. */
export function getTopicStats(records: AttemptRecord[]): TopicStat[] {
  return MATH_TOPICS.map((meta) => {
    const items = records.filter((r) => r.topic === meta.id);
    const total = items.length;
    const correct = items.filter((r) => r.isCorrect).length;
    const accuracy = total === 0 ? 0 : Math.round((correct / total) * 100);
    return {
      topic: meta.id,
      name: meta.name,
      total,
      correct,
      accuracy,
    };
  });
}
