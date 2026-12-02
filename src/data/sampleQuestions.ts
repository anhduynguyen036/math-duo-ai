import { MathQuestion } from "@/types/math";

/**
 * Bộ câu hỏi mẫu (5 chủ đề) để nhóm dựa theo đúng cấu trúc này bổ sung thêm.
 * Thành viên phụ trách Data có thể thêm câu hỏi vào đây hoặc tách thành từng file theo chủ đề.
 */
export const SAMPLE_QUESTIONS: MathQuestion[] = [
  {
    id: "add-01",
    topic: "addition",
    grade: 2,
    difficulty: "easy",
    question: "Tính kết quả của phép cộng: $27 + 15 = ?$",
    options: ["32", "42", "43", "52"],
    correctAnswer: "42",
    hints: [
      "Em hãy cộng hàng đơn vị trước: $7 + 5$ bằng mấy nhỉ?",
      "Vì $7 + 5 = 12$, ta viết $2$ nhớ $1$ sang hàng chục rồi cộng $2 + 1 + 1$ nhé!",
    ],
    explanation: "Cộng hàng đơn vị: $7 + 5 = 12$ (viết 2 nhớ 1). Cộng hàng chục: $2 + 1 + 1 = 4$. Kết quả là $42$.",
  },
  {
    id: "sub-01",
    topic: "subtraction",
    grade: 2,
    difficulty: "easy",
    question: "Tính kết quả của phép trừ: $53 - 18 = ?$",
    options: ["35", "45", "34", "25"],
    correctAnswer: "35",
    hints: [
      "Ở hàng đơn vị, $3$ không trừ được $8$, em cần làm gì?",
      "Mượn $1$ chục thành $13 - 8 = 5$, sau đó nhớ trả $1$ vào hàng chục nhé!",
    ],
    explanation: "$13 - 8 = 5$ (viết 5, nhớ 1). Hàng chục: $5 - 1 - 1 = 3$. Kết quả là $35$.",
  },
  {
    id: "mul-01",
    topic: "multiplication",
    grade: 3,
    difficulty: "easy",
    question: "Tính kết quả của phép nhân: $7 \\times 6 = ?$",
    options: ["36", "42", "48", "49"],
    correctAnswer: "42",
    hints: [
      "Em nhớ lại bảng cửu chương 7 hoặc xem như cộng $7$ lần số $6$ nhé.",
      "$7 \\times 5 = 35$, vậy cộng thêm một lần $7$ nữa là bao nhiêu?",
    ],
    explanation: "Theo bảng cửu chương 7: $7 \\times 6 = 42$.",
  },
  {
    id: "div-01",
    topic: "division",
    grade: 3,
    difficulty: "medium",
    question: "Có $36$ cái kẹo chia đều cho $4$ bạn. Mỗi bạn được mấy cái kẹo?",
    options: ["7", "8", "9", "10"],
    correctAnswer: "9",
    hints: [
      "Để biết mỗi bạn được bao nhiêu, ta cần dùng phép tính gì với $36$ và $4$?",
      "Em thử nhẩm xem $4$ nhân với số nào thì bằng $36$ nhé!",
    ],
    explanation: "Ta thực hiện phép chia $36 : 4 = 9$. Vậy mỗi bạn được $9$ cái kẹo.",
  },
  {
    id: "wp-01",
    topic: "word_problem",
    grade: 3,
    difficulty: "medium",
    question:
      "Lan có $18$ quyển vở. Minh có nhiều hơn Lan $6$ quyển vở. Hỏi cả hai bạn có tất cả bao nhiêu quyển vở?",
    options: ["24", "30", "42", "48"],
    correctAnswer: "42",
    hints: [
      "Bài toán hỏi tổng số vở của cả hai bạn, nhưng ta đã biết Minh có bao nhiêu quyển chưa?",
      "Bước 1: Tìm số vở của Minh ($18 + 6$). Bước 2: Cộng số vở của Lan và Minh lại nhé!",
    ],
    explanation: "Số vở của Minh là $18 + 6 = 24$ (quyển). Tổng số vở của hai bạn là $18 + 24 = 42$ (quyển).",
  },
];
