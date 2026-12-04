import { MathQuestion } from "@/types/math";

export const ALL_QUESTIONS: MathQuestion[] = [
  // =========================================================================
  // 1. PHÉP CỘNG (addition) - 12 câu (4 easy, 4 medium, 4 hard)
  // =========================================================================
  {
    id: "add-01",
    topic: "addition",
    grade: 1,
    difficulty: "easy",
    question: "Tính kết quả của phép cộng sau: $7 + 8 = ?$",
    options: ["14", "15", "16", "17"],
    correctAnswer: "15",
    hints: [
      "Em hãy tách $8$ thành $3 + 5$ để cộng $7 + 3$ cho tròn $10$ nhé.",
      "Sau khi được $10$, em cộng tiếp với $5$ sẽ ra kết quả."
    ],
    explanation: "Ta tách $8 = 3 + 5$. Lấy $7 + 3 = 10$, sau đó $10 + 5 = 15$."
  },
  {
    id: "add-02",
    topic: "addition",
    grade: 1,
    difficulty: "easy",
    question: "Tìm tổng của hai số: $12 + 6 = ?$",
    options: ["16", "17", "18", "19"],
    correctAnswer: "18",
    hints: [
      "Em giữ nguyên $1$ chục của số $12$, chỉ cần cộng hai chữ số hàng đơn vị là $2 + 6$.",
      "Lấy $2 + 6 = 8$, ghép thêm $1$ chục ở phía trước nhé."
    ],
    explanation: "$2$ đơn vị cộng $6$ đơn vị bằng $8$ đơn vị. Giữ nguyên $1$ chục, ta được $18$."
  },
  {
    id: "add-03",
    topic: "addition",
    grade: 2,
    difficulty: "easy",
    question: "Tính nhẩm: $30 + 40 = ?$",
    options: ["60", "70", "80", "34"],
    correctAnswer: "70",
    hints: [
      "$30$ là $3$ chục, $40$ là $4$ chục.",
      "Em hãy lấy $3$ chục cộng với $4$ chục xem bằng mấy chục nhé."
    ],
    explanation: "$3$ chục $+ 4$ chục $= 7$ chục. Vậy $30 + 40 = 70$."
  },
  {
    id: "add-04",
    topic: "addition",
    grade: 2,
    difficulty: "easy",
    question: "Thực hiện phép tính: $24 + 15 = ?$",
    options: ["38", "39", "49", "29"],
    correctAnswer: "39",
    hints: [
      "Cộng các chữ số hàng đơn vị trước: $4 + 5$ bằng mấy?",
      "Cộng tiếp chữ số hàng chục: $2 + 1$ bằng mấy rồi ghép lại nhé."
    ],
    explanation: "Hàng đơn vị: $4 + 5 = 9$. Hàng chục: $2 + 1 = 3$. Vậy $24 + 15 = 39$."
  },
  {
    id: "add-05",
    topic: "addition",
    grade: 2,
    difficulty: "medium",
    question: "Tính kết quả phép cộng có nhớ: $38 + 27 = ?$",
    options: ["55", "65", "66", "75"],
    correctAnswer: "65",
    hints: [
      "Cộng hàng đơn vị: $8 + 7 = 15$, viết $5$ nhớ $1$ sang hàng chục.",
      "Cộng hàng chục: $3 + 2 = 5$, thêm $1$ vừa nhớ bằng mấy?"
    ],
    explanation: "$8 + 7 = 15$, viết $5$ nhớ $1$. $3 + 2 = 5$, thêm $1$ bằng $6$. Vậy $38 + 27 = 65$."
  },
  {
    id: "add-06",
    topic: "addition",
    grade: 2,
    difficulty: "medium",
    question: "Tìm số thích hợp điền vào chỗ trống: $46 + 39 = ?$",
    options: ["75", "84", "85", "95"],
    correctAnswer: "85",
    hints: [
      "Lấy $6 + 9 = 15$, viết $5$ và nhớ $1$ sang hàng chục.",
      "Lấy $4 + 3 + 1$ để tìm chữ số hàng chục nhé."
    ],
    explanation: "$6 + 9 = 15$, viết $5$ nhớ $1$. $4 + 3 + 1 = 8$. Vậy $46 + 39 = 85$."
  },
  {
    id: "add-07",
    topic: "addition",
    grade: 3,
    difficulty: "medium",
    question: "Tính tổng: $215 + 143 = ?$",
    options: ["358", "368", "348", "458"],
    correctAnswer: "358",
    hints: [
      "Em cộng lần lượt từ phải sang trái: hàng đơn vị ($5 + 3$), hàng chục ($1 + 4$).",
      "Cuối cùng cộng hàng trăm ($2 + 1$) và ghép các chữ số lại."
    ],
    explanation: "Đơn vị: $5 + 3 = 8$; chục: $1 + 4 = 5$; trăm: $2 + 1 = 3$. Kết quả là $358$."
  },
  {
    id: "add-08",
    topic: "addition",
    grade: 3,
    difficulty: "medium",
    question: "Tính kết quả: $456 + 272 = ?$",
    options: ["628", "728", "738", "718"],
    correctAnswer: "728",
    hints: [
      "Hàng đơn vị: $6 + 2 = 8$. Hàng chục: $5 + 7 = 12$, viết $2$ nhớ $1$.",
      "Hàng trăm: $4 + 2 = 6$, nhớ thêm $1$ bằng mấy?"
    ],
    explanation: "$6 + 2 = 8$; $5 + 7 = 12$ viết $2$ nhớ $1$; $4 + 2 + 1 = 7$. Vậy $456 + 272 = 728$."
  },
  {
    id: "add-09",
    topic: "addition",
    grade: 3,
    difficulty: "hard",
    question: "Tìm tổng của hai số có ba chữ số: $587 + 365 = ?$",
    options: ["842", "942", "952", "852"],
    correctAnswer: "952",
    hints: [
      "Đơn vị: $7 + 5 = 12$ (viết $2$ nhớ $1$). Chục: $8 + 6 + 1 = 15$ (viết $5$ nhớ $1$).",
      "Trăm: $5 + 3$ rồi cộng thêm $1$ vừa nhớ sẽ ra chữ số hàng trăm."
    ],
    explanation: "$7 + 5 = 12$ viết $2$ nhớ $1$; $8 + 6 + 1 = 15$ viết $5$ nhớ $1$; $5 + 3 + 1 = 9$. Kết quả là $952$."
  },
  {
    id: "add-10",
    topic: "addition",
    grade: 4,
    difficulty: "hard",
    question: "Tính nhanh giá trị biểu thức: $125 + 340 + 75 = ?$",
    options: ["530", "540", "440", "550"],
    correctAnswer: "540",
    hints: [
      "Em hãy nhóm hai số $125$ và $75$ cộng với nhau trước để được số tròn trăm.",
      "Sau khi tìm được $125 + 75 = 200$, em lấy $200 + 340$ nhé."
    ],
    explanation: "Áp dụng tính chất giao hoán và kết hợp: $(125 + 75) + 340 = 200 + 340 = 540$."
  },
  {
    id: "add-11",
    topic: "addition",
    grade: 4,
    difficulty: "hard",
    question: "Thực hiện phép cộng: $2458 + 1765 = ?$",
    options: ["4123", "4213", "4223", "3223"],
    correctAnswer: "4223",
    hints: [
      "Cộng từ hàng đơn vị: $8 + 5 = 13$ (nhớ $1$), hàng chục: $5 + 6 + 1 = 12$ (nhớ $1$).",
      "Tiếp tục hàng trăm: $4 + 7 + 1 = 12$ (nhớ $1$), hàng nghìn: $2 + 1 + 1 = 4$."
    ],
    explanation: "Đặt tính thẳng hàng từ phải sang trái: $2458 + 1765 = 4223$."
  },
  {
    id: "add-12",
    topic: "addition",
    grade: 5,
    difficulty: "hard",
    question: "Tính tổng hai số thập phân: $14,5 + 23,75 = ?$",
    options: ["37,25", "38,25", "38,15", "37,80"],
    correctAnswer: "38,25",
    hints: [
      "Viết $14,5$ thành $14,50$ để có cùng hai chữ số ở phần thập phân với $23,75$.",
      "Cộng phần thập phân: $0,50 + 0,75 = 1,25$, sau đó cộng với phần nguyên $14 + 23$."
    ],
    explanation: "Đặt dấu phẩy thẳng cột: $14,50 + 23,75 = 38,25$."
  },
  // =========================================================================
  // 2. PHÉP TRỪ (subtraction) - 12 câu (4 easy, 4 medium, 4 hard)
  // =========================================================================
  {
    id: "sub-01",
    topic: "subtraction",
    grade: 1,
    difficulty: "easy",
    question: "Tính kết quả của phép trừ: $15 - 6 = ?$",
    options: ["8", "9", "10", "7"],
    correctAnswer: "9",
    hints: [
      "Em tách $6$ thành $5 + 1$. Lấy $15 - 5 = 10$ trước nhé.",
      "Lấy $10$ trừ tiếp cho $1$ còn lại sẽ ra đáp án."
    ],
    explanation: "Ta có $15 - 5 = 10$, sau đó $10 - 1 = 9$. Vậy $15 - 6 = 9$."
  },
  {
    id: "sub-02",
    topic: "subtraction",
    grade: 1,
    difficulty: "easy",
    question: "Tìm hiệu của hai số: $19 - 7 = ?$",
    options: ["11", "12", "13", "14"],
    correctAnswer: "12",
    hints: [
      "Giữ nguyên $1$ chục của số $19$, lấy chữ số hàng đơn vị là $9 - 7$.",
      "$9 - 7 = 2$, ghép thêm $1$ chục ở trước nhé."
    ],
    explanation: "$9$ đơn vị trừ $7$ đơn vị bằng $2$ đơn vị. Giữ nguyên $1$ chục, ta được $12$."
  },
  {
    id: "sub-03",
    topic: "subtraction",
    grade: 2,
    difficulty: "easy",
    question: "Tính nhẩm: $80 - 30 = ?$",
    options: ["40", "50", "60", "55"],
    correctAnswer: "50",
    hints: [
      "$80$ là $8$ chục, $30$ là $3$ chục.",
      "Em lấy $8$ chục trừ đi $3$ chục xem còn lại mấy chục?"
    ],
    explanation: "$8$ chục $- 3$ chục $= 5$ chục. Vậy $80 - 30 = 50$."
  },
  {
    id: "sub-04",
    topic: "subtraction",
    grade: 2,
    difficulty: "easy",
    question: "Thực hiện phép tính: $48 - 23 = ?$",
    options: ["24", "25", "26", "35"],
    correctAnswer: "25",
    hints: [
      "Trừ hàng đơn vị trước: $8 - 3$ bằng mấy?",
      "Trừ tiếp hàng chục: $4 - 2$ bằng mấy rồi ghép hai số lại nhé."
    ],
    explanation: "Hàng đơn vị: $8 - 3 = 5$. Hàng chục: $4 - 2 = 2$. Vậy $48 - 23 = 25$."
  },
  {
    id: "sub-05",
    topic: "subtraction",
    grade: 2,
    difficulty: "medium",
    question: "Tìm kết quả của phép trừ có nhớ: $52 - 18 = ?$",
    options: ["34", "44", "36", "46"],
    correctAnswer: "34",
    hints: [
      "Ở hàng đơn vị, $2$ không trừ được $8$, em mượn $1$ chục để lấy $12 - 8$.",
      "Vì đã mượn $1$ chục ở $52$ nên hàng chục còn $4$, em lấy $4 - 1$ nhé."
    ],
    explanation: "$12 - 8 = 4$, viết $4$ nhớ $1$. $1$ thêm $1$ bằng $2$; $5 - 2 = 3$. Vậy $52 - 18 = 34$."
  },
  {
    id: "sub-06",
    topic: "subtraction",
    grade: 2,
    difficulty: "medium",
    question: "Tính hiệu: $70 - 26 = ?$",
    options: ["54", "44", "46", "56"],
    correctAnswer: "44",
    hints: [
      "$0$ không trừ được $6$, lấy $10 - 6 = 4$, viết $4$ nhớ $1$.",
      "Hàng chục lấy $7$ trừ đi $(2 + 1)$ sẽ ra kết quả."
    ],
    explanation: "$10 - 6 = 4$, viết $4$ nhớ $1$. $2$ thêm $1$ bằng $3$; $7 - 3 = 4$. Vậy $70 - 26 = 44$."
  },
  {
    id: "sub-07",
    topic: "subtraction",
    grade: 3,
    difficulty: "medium",
    question: "Thực hiện phép trừ: $465 - 132 = ?$",
    options: ["323", "333", "343", "233"],
    correctAnswer: "333",
    hints: [
      "Trừ lần lượt từng hàng từ phải sang trái: đơn vị ($5 - 2$), chục ($6 - 3$).",
      "Cuối cùng trừ hàng trăm ($4 - 1$) và viết kết quả."
    ],
    explanation: "Đơn vị: $5 - 2 = 3$; chục: $6 - 3 = 3$; trăm: $4 - 1 = 3$. Kết quả là $333$."
  },
  {
    id: "sub-08",
    topic: "subtraction",
    grade: 3,
    difficulty: "medium",
    question: "Tính kết quả: $534 - 218 = ?$",
    options: ["316", "326", "314", "216"],
    correctAnswer: "316",
    hints: [
      "Hàng đơn vị: $4$ không trừ được $8$, lấy $14 - 8 = 6$, viết $6$ nhớ $1$.",
      "Hàng chục: $1$ thêm $1$ bằng $2$, lấy $3 - 2 = 1$; hàng trăm: $5 - 2 = 3$."
    ],
    explanation: "$14 - 8 = 6$ (nhớ $1$); $3 - 2 = 1$; $5 - 2 = 3$. Vậy $534 - 218 = 316$."
  },
  {
    id: "sub-09",
    topic: "subtraction",
    grade: 3,
    difficulty: "hard",
    question: "Tìm hiệu của hai số: $800 - 347 = ?$",
    options: ["553", "463", "453", "563"],
    correctAnswer: "453",
    hints: [
      "Đơn vị: $10 - 7 = 3$ (viết $3$ nhớ $1$). Chục: $4$ thêm $1$ là $5$, lấy $10 - 5 = 5$ (nhớ $1$).",
      "Trăm: $3$ thêm $1$ là $4$, lấy $8 - 4$ sẽ ra chữ số hàng trăm."
    ],
    explanation: "$10 - 7 = 3$ nhớ $1$; $10 - 5 = 5$ nhớ $1$; $8 - 4 = 4$. Vậy $800 - 347 = 453$."
  },
  {
    id: "sub-10",
    topic: "subtraction",
    grade: 4,
    difficulty: "hard",
    question: "Tính giá trị biểu thức: $650 - 125 - 75 = ?$",
    options: ["450", "500", "400", "550"],
    correctAnswer: "450",
    hints: [
      "Thay vì trừ hai lần, em hãy cộng hai số trừ lại với nhau trước: $125 + 75$ bằng bao nhiêu?",
      "Sau đó lấy $650$ trừ đi tổng vừa tìm được nhé."
    ],
    explanation: "Ta có $650 - (125 + 75) = 650 - 200 = 450$."
  },
  {
    id: "sub-11",
    topic: "subtraction",
    grade: 4,
    difficulty: "hard",
    question: "Thực hiện phép tính: $4320 - 1875 = ?$",
    options: ["2445", "2545", "2455", "3445"],
    correctAnswer: "2445",
    hints: [
      "Trừ từ phải sang trái: $10 - 5 = 5$ (nhớ $1$); $12 - 8 = 4$ (nhớ $1$).",
      "Tiếp tục hàng trăm: $13 - 9 = 4$ (nhớ $1$); hàng nghìn: $4 - 2 = 2$."
    ],
    explanation: "Đặt tính thẳng hàng từ phải sang trái: $4320 - 1875 = 2445$."
  },
  {
    id: "sub-12",
    topic: "subtraction",
    grade: 5,
    difficulty: "hard",
    question: "Tính hiệu hai số thập phân: $35,4 - 12,85 = ?$",
    options: ["23,45", "22,55", "22,65", "23,55"],
    correctAnswer: "22,55",
    hints: [
      "Viết $35,4$ thành $35,40$ để thẳng cột phần thập phân với $12,85$.",
      "Thực hiện trừ như số tự nhiên: $3540 - 1285$, sau đó đặt dấu phẩy thẳng cột."
    ],
    explanation: "Ta có $35,40 - 12,85 = 22,55$."
  },
  // =========================================================================
  // 3. PHÉP NHÂN (multiplication) - 12 câu (4 easy, 4 medium, 4 hard)
  // =========================================================================
  {
    id: "mul-01",
    topic: "multiplication",
    grade: 2,
    difficulty: "easy",
    question: "Tính nhẩm theo bảng nhân $2$: $2 \\times 8 = ?$",
    options: ["14", "16", "18", "10"],
    correctAnswer: "16",
    hints: [
      "$2 \\times 8$ có nghĩa là số $2$ được lấy $8$ lần.",
      "Em có thể đếm cách $2$: $2, 4, 6, 8, 10, 12, 14, ...$"
    ],
    explanation: "Theo bảng nhân $2$, ta có $2 \\times 8 = 16$."
  },
  {
    id: "mul-02",
    topic: "multiplication",
    grade: 2,
    difficulty: "easy",
    question: "Tìm tích của hai số: $5 \\times 7 = ?$",
    options: ["30", "35", "40", "25"],
    correctAnswer: "35",
    hints: [
      "Các số trong bảng nhân $5$ luôn tận cùng bằng chữ số $0$ hoặc $5$.",
      "Em biết $5 \\times 6 = 30$, hãy cộng thêm $5$ nữa nhé."
    ],
    explanation: "Theo bảng nhân $5$, ta có $5 \\times 7 = 35$."
  },
  {
    id: "mul-03",
    topic: "multiplication",
    grade: 3,
    difficulty: "easy",
    question: "Tính nhẩm theo bảng cửu chương: $7 \\times 6 = ?$",
    options: ["36", "42", "48", "49"],
    correctAnswer: "42",
    hints: [
      "Phép tính $7 \\times 6$ có nghĩa là $6$ số $7$ cộng lại với nhau.",
      "Em đã biết $7 \\times 5 = 35$, chỉ cần cộng thêm $7$ nữa là ra kết quả."
    ],
    explanation: "Theo bảng nhân $7$, ta có $7 \\times 6 = 42$."
  },
  {
    id: "mul-04",
    topic: "multiplication",
    grade: 3,
    difficulty: "easy",
    question: "Tính kết quả của phép nhân: $9 \\times 4 = ?$",
    options: ["32", "36", "45", "27"],
    correctAnswer: "36",
    hints: [
      "$9 \\times 4$ cũng có kết quả giống với $4 \\times 9$.",
      "Em có thể lấy $10 \\times 4 = 40$ rồi trừ đi $4$ sẽ ra đáp án."
    ],
    explanation: "Theo bảng nhân $9$, ta có $9 \\times 4 = 36$."
  },
  {
    id: "mul-05",
    topic: "multiplication",
    grade: 3,
    difficulty: "medium",
    question: "Tính nhẩm: $30 \\times 4 = ?$",
    options: ["70", "120", "1200", "90"],
    correctAnswer: "120",
    hints: [
      "$30$ là $3$ chục. Em hãy lấy $3$ chục nhân với $4$.",
      "$3 \\times 4 = 12$, thêm chữ số $0$ vào bên phải sẽ ra kết quả."
    ],
    explanation: "$3$ chục $\\times 4 = 12$ chục $= 120$. Vậy $30 \\times 4 = 120$."
  },
  {
    id: "mul-06",
    topic: "multiplication",
    grade: 3,
    difficulty: "medium",
    question: "Thực hiện phép nhân: $23 \\times 3 = ?$",
    options: ["66", "69", "96", "59"],
    correctAnswer: "69",
    hints: [
      "Nhân $3$ với chữ số hàng đơn vị trước: $3 \\times 3 = 9$.",
      "Nhân $3$ với chữ số hàng chục: $3 \\times 2 = 6$, sau đó ghép hai kết quả lại."
    ],
    explanation: "$3 \\times 3 = 9$, viết $9$; $3 \\times 2 = 6$, viết $6$. Vậy $23 \\times 3 = 69$."
  },
  {
    id: "mul-07",
    topic: "multiplication",
    grade: 3,
    difficulty: "medium",
    question: "Tính kết quả phép nhân có nhớ: $18 \\times 4 = ?$",
    options: ["62", "72", "82", "42"],
    correctAnswer: "72",
    hints: [
      "Nhân hàng đơn vị: $4 \\times 8 = 32$, viết $2$ nhớ $3$.",
      "Nhân hàng chục: $4 \\times 1 = 4$, cộng thêm $3$ vừa nhớ bằng mấy?"
    ],
    explanation: "$4 \\times 8 = 32$, viết $2$ nhớ $3$. $4 \\times 1 = 4$, thêm $3$ bằng $7$. Vậy $18 \\times 4 = 72$."
  },
  {
    id: "mul-08",
    topic: "multiplication",
    grade: 3,
    difficulty: "medium",
    question: "Tìm tích của: $124 \\times 2 = ?$",
    options: ["246", "248", "228", "148"],
    correctAnswer: "248",
    hints: [
      "Lấy $2$ nhân lần lượt từng chữ số từ phải sang trái: $2 \\times 4$, $2 \\times 2$.",
      "Cuối cùng lấy $2 \\times 1$ ở hàng trăm rồi viết đủ ba chữ số."
    ],
    explanation: "$2 \\times 4 = 8$; $2 \\times 2 = 4$; $2 \\times 1 = 2$. Vậy $124 \\times 2 = 248$."
  },
  {
    id: "mul-09",
    topic: "multiplication",
    grade: 4,
    difficulty: "hard",
    question: "Tính giá trị của phép nhân: $25 \\times 12 = ?$",
    options: ["250", "300", "325", "275"],
    correctAnswer: "300",
    hints: [
      "Em có thể tách $12 = 4 \\times 3$ để tính nhẩm dễ hơn.",
      "Tính $25 \\times 4 = 100$ trước, sau đó nhân tiếp với $3$ nhé."
    ],
    explanation: "Ta có $25 \\times 12 = 25 \\times 4 \\times 3 = 100 \\times 3 = 300$."
  },
  {
    id: "mul-10",
    topic: "multiplication",
    grade: 4,
    difficulty: "hard",
    question: "Tính nhanh: $37 \\times 6 + 37 \\times 4 = ?$",
    options: ["370", "3700", "740", "337"],
    correctAnswer: "370",
    hints: [
      "Hai tích đều có chung thừa số $37$, em hãy đặt $37$ ra ngoài dấu ngoặc.",
      "Tính tổng trong ngoặc $6 + 4 = 10$, rồi lấy $37 \\times 10$."
    ],
    explanation: "Áp dụng tính chất phân phối: $37 \\times (6 + 4) = 37 \\times 10 = 370$."
  },
  {
    id: "mul-11",
    topic: "multiplication",
    grade: 4,
    difficulty: "hard",
    question: "Thực hiện phép nhân: $135 \\times 6 = ?$",
    options: ["710", "810", "800", "780"],
    correctAnswer: "810",
    hints: [
      "Đơn vị: $6 \\times 5 = 30$ (viết $0$ nhớ $3$). Chục: $6 \\times 3 = 18$, thêm $3$ là $21$ (viết $1$ nhớ $2$).",
      "Trăm: $6 \\times 1 = 6$, cộng thêm $2$ vừa nhớ sẽ ra kết quả."
    ],
    explanation: "$6 \\times 5 = 30$ viết $0$ nhớ $3$; $6 \\times 3 + 3 = 21$ viết $1$ nhớ $2$; $6 \\times 1 + 2 = 8$. Kết quả là $810$."
  },
  {
    id: "mul-12",
    topic: "multiplication",
    grade: 5,
    difficulty: "hard",
    question: "Tính tích của số thập phân: $4,5 \\times 6 = ?$",
    options: ["2,7", "27", "24,5", "270"],
    correctAnswer: "27",
    hints: [
      "Em nhân như số tự nhiên: $45 \\times 6$ bằng bao nhiêu?",
      "Vì $4,5$ có $1$ chữ số ở phần thập phân nên em dùng dấu phẩy tách $1$ chữ số từ phải sang trái."
    ],
    explanation: "Ta có $45 \\times 6 = 270$. Tách $1$ chữ số ở phần thập phân ta được $27,0 = 27$."
  },
  // =========================================================================
  // 4. PHÉP CHIA (division) - 12 câu (4 easy, 4 medium, 4 hard)
  // =========================================================================
  {
    id: "div-01",
    topic: "division",
    grade: 2,
    difficulty: "easy",
    question: "Tính nhẩm theo bảng chia $2$: $14 \\div 2 = ?$",
    options: ["6", "7", "8", "9"],
    correctAnswer: "7",
    hints: [
      "Em hãy nhẩm xem $2$ nhân với mấy thì bằng $14$?",
      "Vì $2 \\times 7 = 14$ nên $14 \\div 2$ sẽ bằng số đó."
    ],
    explanation: "Từ phép nhân $2 \\times 7 = 14$, ta suy ra $14 \\div 2 = 7$."
  },
  {
    id: "div-02",
    topic: "division",
    grade: 2,
    difficulty: "easy",
    question: "Tìm thương của phép chia: $25 \\div 5 = ?$",
    options: ["4", "5", "6", "7"],
    correctAnswer: "5",
    hints: [
      "Em hãy đọc nhẩm bảng nhân $5$ cho đến khi gặp kết quả $25$.",
      "$5$ nhân với mấy thì bằng $25$?"
    ],
    explanation: "Vì $5 \\times 5 = 25$ nên $25 \\div 5 = 5$."
  },
  {
    id: "div-03",
    topic: "division",
    grade: 3,
    difficulty: "easy",
    question: "Tính nhẩm: $36 \\div 6 = ?$",
    options: ["5", "6", "7", "8"],
    correctAnswer: "6",
    hints: [
      "Nhẩm bảng nhân $6$: $6 \\times 5 = 30$, vậy $6$ nhân mấy bằng $36$?",
      "Lấy $30 + 6 = 36$, tức là $6$ được lấy $6$ lần."
    ],
    explanation: "Theo bảng chia $6$, ta có $36 \\div 6 = 6$."
  },
  {
    id: "div-04",
    topic: "division",
    grade: 3,
    difficulty: "easy",
    question: "Tìm kết quả của phép chia: $56 \\div 8 = ?$",
    options: ["6", "7", "8", "9"],
    correctAnswer: "7",
    hints: [
      "Em hãy nhẩm xem $8$ nhân với số nào để được $56$?",
      "Gợi ý: số đó đứng liền trước số $8$."
    ],
    explanation: "Vì $8 \\times 7 = 56$ nên $56 \\div 8 = 7$."
  },
  {
    id: "div-05",
    topic: "division",
    grade: 3,
    difficulty: "medium",
    question: "Tính nhẩm: $80 \\div 4 = ?$",
    options: ["20", "40", "10", "2"],
    correctAnswer: "20",
    hints: [
      "$80$ là $8$ chục. Em hãy lấy $8$ chục chia cho $4$.",
      "$8 \\div 4 = 2$, vậy $8$ chục chia $4$ bằng mấy chục?"
    ],
    explanation: "$8$ chục $\\div 4 = 2$ chục $= 20$. Vậy $80 \\div 4 = 20$."
  },
  {
    id: "div-06",
    topic: "division",
    grade: 3,
    difficulty: "medium",
    question: "Thực hiện phép chia: $69 \\div 3 = ?$",
    options: ["21", "23", "32", "13"],
    correctAnswer: "23",
    hints: [
      "Lấy chữ số hàng chục chia trước: $6 \\div 3 = 2$ (viết $2$).",
      "Hạ $9$ ở hàng đơn vị xuống và chia tiếp: $9 \\div 3 = 3$ (viết $3$)."
    ],
    explanation: "$6$ chia $3$ được $2$; $9$ chia $3$ được $3$. Vậy $69 \\div 3 = 23$."
  },
  {
    id: "div-07",
    topic: "division",
    grade: 3,
    difficulty: "medium",
    question: "Tìm thương của phép chia: $84 \\div 6 = ?$",
    options: ["12", "13", "14", "16"],
    correctAnswer: "14",
    hints: [
      "Lấy $8$ chia $6$ được $1$, dư $2$.",
      "Hạ $4$ xuống cạnh số dư $2$ để được $24$, rồi lấy $24 \\div 6$ nhé."
    ],
    explanation: "$8$ chia $6$ được $1$ dư $2$. Hạ $4$ được $24$, $24$ chia $6$ được $4$. Vậy $84 \\div 6 = 14$."
  },
  {
    id: "div-08",
    topic: "division",
    grade: 3,
    difficulty: "medium",
    question: "Tính kết quả: $369 \\div 3 = ?$",
    options: ["121", "123", "132", "113"],
    correctAnswer: "123",
    hints: [
      "Chia lần lượt từ trái sang phải: $3 \\div 3 = 1$, $6 \\div 3 = 2$.",
      "Cuối cùng hạ $9$ xuống chia cho $3$ sẽ ra chữ số hàng đơn vị."
    ],
    explanation: "$3 \\div 3 = 1$; $6 \\div 3 = 2$; $9 \\div 3 = 3$. Vậy $369 \\div 3 = 123$."
  },
  {
    id: "div-09",
    topic: "division",
    grade: 4,
    difficulty: "hard",
    question: "Tìm thương của phép chia sau: $144 \\div 12 = ?$",
    options: ["11", "12", "13", "14"],
    correctAnswer: "12",
    hints: [
      "Lấy hai chữ số đầu tiên là $14$ chia cho $12$ được mấy và dư mấy?",
      "Hạ chữ số $4$ còn lại xuống cạnh số dư vừa tìm được, rồi chia tiếp cho $12$."
    ],
    explanation: "$14$ chia $12$ được $1$, dư $2$. Hạ $4$ được $24$, $24$ chia $12$ được $2$. Vậy $144 \\div 12 = 12$."
  },
  {
    id: "div-10",
    topic: "division",
    grade: 4,
    difficulty: "hard",
    question: "Tính kết quả: $420 \\div 15 = ?$",
    options: ["26", "28", "32", "24"],
    correctAnswer: "28",
    hints: [
      "Lấy $42$ chia cho $15$ được $2$ (vì $15 \\times 2 = 30$), còn dư $12$.",
      "Hạ $0$ xuống cạnh $12$ được $120$, sau đó lấy $120 \\div 15$ nhé."
    ],
    explanation: "$42$ chia $15$ được $2$ dư $12$. Hạ $0$ được $120$, $120$ chia $15$ được $8$. Vậy $420 \\div 15 = 28$."
  },
  {
    id: "div-11",
    topic: "division",
    grade: 4,
    difficulty: "hard",
    question: "Tính nhanh: $3600 \\div 90 = ?$",
    options: ["4", "40", "400", "30"],
    correctAnswer: "40",
    hints: [
      "Khi chia hai số có tận cùng là chữ số $0$, em có thể cùng xóa đi một chữ số $0$ ở cả hai số.",
      "Phép tính trở thành $360 \\div 9$, em hãy lấy $36 \\div 9$ rồi thêm $0$ nhé."
    ],
    explanation: "Bỏ cùng một chữ số $0$ ở tận cùng hai số: $3600 \\div 90 = 360 \\div 9 = 40$."
  },
  {
    id: "div-12",
    topic: "division",
    grade: 5,
    difficulty: "hard",
    question: "Tính thương của số thập phân: $18,6 \\div 3 = ?$",
    options: ["6,2", "62", "0,62", "6,3"],
    correctAnswer: "6,2",
    hints: [
      "Chia phần nguyên trước: $18 \\div 3 = 6$, viết $6$ rồi đánh dấu phẩy vào thương.",
      "Hạ chữ số $6$ ở phần thập phân xuống và chia tiếp: $6 \\div 3 = 2$."
    ],
    explanation: "$18$ chia $3$ được $6$, viết dấu phẩy; hạ $6$ chia $3$ được $2$. Vậy $18,6 \\div 3 = 6,2$."
  },
  // =========================================================================
  // 5. TOÁN LỜI VĂN (word_problem) - 12 câu (4 easy, 4 medium, 4 hard)
  // =========================================================================
  {
    id: "wp-01",
    topic: "word_problem",
    grade: 1,
    difficulty: "easy",
    question: "Mai có $8$ bông hoa, Hà cho Mai thêm $5$ bông hoa nữa. Hỏi Mai có tất cả bao nhiêu bông hoa?",
    options: ["12 bông hoa", "13 bông hoa", "14 bông hoa", "3 bông hoa"],
    correctAnswer: "13 bông hoa",
    hints: [
      "Từ khóa 'cho thêm' và 'có tất cả' cho biết em cần dùng phép tính gì?",
      "Em hãy lấy số hoa ban đầu của Mai cộng với số hoa Hà cho thêm ($8 + 5$) nhé."
    ],
    explanation: "Số bông hoa Mai có tất cả là: $8 + 5 = 13$ (bông hoa)."
  },
  {
    id: "wp-02",
    topic: "word_problem",
    grade: 1,
    difficulty: "easy",
    question: "Trên cành cây có $16$ con chim đang đậu, sau đó có $5$ con chim bay đi. Hỏi trên cành cây còn lại bao nhiêu con chim?",
    options: ["10 con chim", "11 con chim", "12 con chim", "21 con chim"],
    correctAnswer: "11 con chim",
    hints: [
      "Chim 'bay đi' tức là số chim trên cành giảm bớt, em dùng phép tính trừ nhé.",
      "Lấy $16 - 5$ để tìm số chim còn lại."
    ],
    explanation: "Số con chim còn lại trên cành cây là: $16 - 5 = 11$ (con chim)."
  },
  {
    id: "wp-03",
    topic: "word_problem",
    grade: 2,
    difficulty: "easy",
    question: "Mỗi đĩa có $5$ quả cam. Hỏi $4$ đĩa như thế có tất cả bao nhiêu quả cam?",
    options: ["9 quả cam", "15 quả cam", "20 quả cam", "25 quả cam"],
    correctAnswer: "20 quả cam",
    hints: [
      "$4$ đĩa, mỗi đĩa có $5$ quả cam nghĩa là $5$ quả cam được lấy $4$ lần.",
      "Em hãy thực hiện phép nhân $5 \\times 4$ nhé."
    ],
    explanation: "Số quả cam $4$ đĩa có tất cả là: $5 \\times 4 = 20$ (quả cam)."
  },
  {
    id: "wp-04",
    topic: "word_problem",
    grade: 2,
    difficulty: "easy",
    question: "Cô giáo có $18$ quyển vở, cô chia đều cho $2$ bạn học sinh giỏi. Hỏi mỗi bạn được nhận mấy quyển vở?",
    options: ["8 quyển vở", "9 quyển vở", "10 quyển vở", "16 quyển vở"],
    correctAnswer: "9 quyển vở",
    hints: [
      "Khi đề bài nhắc đến việc 'chia đều', em hãy dùng phép tính chia.",
      "Lấy tổng số vở chia cho số bạn ($18 \\div 2$)."
    ],
    explanation: "Mỗi bạn được nhận số quyển vở là: $18 \\div 2 = 9$ (quyển vở)."
  },
  {
    id: "wp-05",
    topic: "word_problem",
    grade: 3,
    difficulty: "medium",
    question: "Lan có $24$ cái kẹo, Lan chia đều số kẹo đó vào $4$ túi. Hỏi mỗi túi có bao nhiêu cái kẹo?",
    options: ["4 cái kẹo", "5 cái kẹo", "6 cái kẹo", "8 cái kẹo"],
    correctAnswer: "6 cái kẹo",
    hints: [
      "Đề bài cho biết tổng số kẹo và muốn 'chia đều' vào các túi, vậy em cần dùng phép tính gì?",
      "Em hãy lấy tổng số kẹo của Lan chia cho số túi ($24 \\div 4$) nhé."
    ],
    explanation: "Số cái kẹo mỗi túi có là: $24 \\div 4 = 6$ (cái kẹo)."
  },
  {
    id: "wp-06",
    topic: "word_problem",
    grade: 3,
    difficulty: "medium",
    question: "Thùng thứ nhất đựng $35$ lít dầu, thùng thứ hai đựng nhiều hơn thùng thứ nhất $18$ lít dầu. Hỏi thùng thứ hai đựng bao nhiêu lít dầu?",
    options: ["43 lít dầu", "53 lít dầu", "17 lít dầu", "52 lít dầu"],
    correctAnswer: "53 lít dầu",
    hints: [
      "Bài toán 'nhiều hơn': muốn tìm số lớn, ta lấy số bé cộng với phần nhiều hơn.",
      "Em hãy tính $35 + 18$ nhé."
    ],
    explanation: "Số lít dầu thùng thứ hai đựng là: $35 + 18 = 53$ (lít dầu)."
  },
  {
    id: "wp-07",
    topic: "word_problem",
    grade: 3,
    difficulty: "medium",
    question: "Một mảnh vườn hình chữ nhật có chiều dài $15\\text{ m}$ và chiều rộng $8\\text{ m}$. Tính chu vi của mảnh vườn đó.",
    options: ["23 m", "46 m", "120 m", "38 m"],
    correctAnswer: "46 m",
    hints: [
      "Muốn tính chu vi hình chữ nhật, ta lấy chiều dài cộng chiều rộng (cùng đơn vị đo) rồi nhân với $2$.",
      "Tính tổng $15 + 8 = 23$ trước, sau đó lấy $23 \\times 2$."
    ],
    explanation: "Chu vi mảnh vườn hình chữ nhật là: $(15 + 8) \\times 2 = 46\\text{ (m)}$."
  },
  {
    id: "wp-08",
    topic: "word_problem",
    grade: 3,
    difficulty: "medium",
    question: "Cửa hàng có $45\\text{ kg}$ gạo, buổi sáng đã bán được $\\frac{1}{5}$ số gạo đó. Hỏi buổi sáng cửa hàng đã bán được bao nhiêu ki-lô-gam gạo?",
    options: ["5 kg", "8 kg", "9 kg", "40 kg"],
    correctAnswer: "9 kg",
    hints: [
      "Muốn tìm một trong các phần bằng nhau của một số, ta lấy số đó chia cho số phần.",
      "Em hãy lấy $45 \\div 5$ nhé."
    ],
    explanation: "Số ki-lô-gam gạo buổi sáng cửa hàng bán được là: $45 \\div 5 = 9\\text{ (kg)}$."
  },
  {
    id: "wp-09",
    topic: "word_problem",
    grade: 4,
    difficulty: "hard",
    question: "Mẹ mua $3$ hộp bánh, mỗi hộp có $12$ cái bánh. Sau đó mẹ chia đều tất cả số bánh đó cho $4$ anh em. Hỏi mỗi người nhận được bao nhiêu cái bánh?",
    options: ["8 cái bánh", "9 cái bánh", "10 cái bánh", "12 cái bánh"],
    correctAnswer: "9 cái bánh",
    hints: [
      "Bước 1: Tìm tổng số bánh mẹ đã mua bằng phép tính $12 \\times 3$.",
      "Bước 2: Lấy tổng số bánh vừa tìm được chia đều cho $4$ anh em."
    ],
    explanation: "Tổng số bánh mẹ mua là: $12 \\times 3 = 36$ (cái). Mỗi người nhận được: $36 \\div 4 = 9$ (cái bánh)."
  },
  {
    id: "wp-10",
    topic: "word_problem",
    grade: 4,
    difficulty: "hard",
    question: "Tuổi của hai mẹ con cộng lại là $48$ tuổi. Mẹ hơn con $26$ tuổi. Hỏi con bao nhiêu tuổi?",
    options: ["11 tuổi", "12 tuổi", "22 tuổi", "37 tuổi"],
    correctAnswer: "11 tuổi",
    hints: [
      "Đây là bài toán tìm hai số khi biết tổng ($48$) và hiệu ($26$).",
      "Muốn tìm số bé (tuổi con), ta lấy $(\\text{Tổng} - \\text{Hiệu}) \\div 2$, tức là $(48 - 26) \\div 2$."
    ],
    explanation: "Tuổi của con là: $(48 - 26) \\div 2 = 22 \\div 2 = 11$ (tuổi)."
  },
  {
    id: "wp-11",
    topic: "word_problem",
    grade: 4,
    difficulty: "hard",
    question: "Một đội công nhân ngày đầu sửa được $120\\text{ m}$ đường, ngày thứ hai sửa được gấp đôi ngày đầu. Hỏi cả hai ngày đội đó sửa được bao nhiêu mét đường?",
    options: ["240 m", "360 m", "180 m", "300 m"],
    correctAnswer: "360 m",
    hints: [
      "Ngày thứ hai 'gấp đôi' ngày đầu nghĩa là lấy số mét đường ngày đầu nhân với $2$: $120 \\times 2$.",
      "Sau khi tìm được số mét đường ngày thứ hai, em cộng với $120\\text{ m}$ của ngày đầu nhé."
    ],
    explanation: "Ngày thứ hai sửa được: $120 \\times 2 = 240\\text{ (m)}$. Cả hai ngày sửa được: $120 + 240 = 360\\text{ (m)}$."
  },
  {
    id: "wp-12",
    topic: "word_problem",
    grade: 5,
    difficulty: "hard",
    question: "Một ô tô đi trong $3$ giờ được $135\\text{ km}$. Hỏi với vận tốc đó, ô tô đi trong $5$ giờ được bao nhiêu ki-lô-mét?",
    options: ["215 km", "225 km", "235 km", "205 km"],
    correctAnswer: "225 km",
    hints: [
      "Bước 1 (rút về đơn vị): Tìm quãng đường ô tô đi được trong $1$ giờ bằng phép chia $135 \\div 3$.",
      "Bước 2: Lấy quãng đường đi trong $1$ giờ nhân với $5$ giờ sẽ ra đáp án."
    ],
    explanation: "Trong $1$ giờ ô tô đi được: $135 \\div 3 = 45\\text{ (km)}$. Trong $5$ giờ ô tô đi được: $45 \\times 5 = 225\\text{ (km)}$."
  }
];
