export type MathTopic =
  | "addition"
  | "subtraction"
  | "multiplication"
  | "division"
  | "word_problem";

export type DifficultyLevel = "easy" | "medium" | "hard";

export interface TopicMeta {
  id: MathTopic;
  name: string;
  shortDesc: string;
}

export const MATH_TOPICS: TopicMeta[] = [
  {
    id: "addition",
    name: "Phép Cộng",
    shortDesc: "Rèn luyện cộng nhẩm và cộng có nhớ từ cơ bản đến nâng cao.",
  },
  {
    id: "subtraction",
    name: "Phép Trừ",
    shortDesc: "Thực hành trừ hai số và trừ có nhớ chính xác.",
  },
  {
    id: "multiplication",
    name: "Phép Nhân",
    shortDesc: "Ôn bảng cửu chương và phép nhân nhiều chữ số.",
  },
  {
    id: "division",
    name: "Phép Chia",
    shortDesc: "Luyện tập phép chia hết và chia có dư cho tiểu học.",
  },
  {
    id: "word_problem",
    name: "Toán Lời Văn",
    shortDesc: "Đọc hiểu đề bài thực tế và suy luận từng bước.",
  },
];

export interface MathQuestion {
  id: string;
  topic: MathTopic;
  grade: 1 | 2 | 3 | 4 | 5;
  difficulty: DifficultyLevel;
  question: string;
  options: string[];
  correctAnswer: string;
  /** Các gợi ý ngắn để AI Chatbot dẫn dắt từng bước (không lộ đáp án ngay) */
  hints: string[];
  /** Lời giải chi tiết hiển thị sau khi học sinh hoàn thành */
  explanation: string;
}

export interface AttemptRecord {
  id: string;
  questionId: string;
  topic: MathTopic;
  isCorrect: boolean;
  timestamp: number;
}
