# MathDuo AI — Nền tảng học Toán Tiểu Học tích hợp AI

## Giới thiệu đề tài
Website hỗ trợ học sinh tiểu học rèn luyện kỹ năng tính toán **cộng, trừ, nhân, chia** và **giải toán lời văn**. Hệ thống tích hợp **AI Chatbot** áp dụng phương pháp **gợi mở tư duy (Socratic)** — không đưa trực tiếp đáp án mà đặt câu hỏi dẫn dắt từng bước — đi kèm **Dashboard quản lý tiến độ** trực quan cho phụ huynh và giáo viên.

## Tính năng chính
- **Luyện tập 5 kỹ năng:** Cộng, Trừ, Nhân, Chia và Toán lời văn.
- **AI Chatbot gợi mở (Socratic):** Hướng dẫn học sinh tự suy nghĩ từng bước thay vì giải hộ đáp án.
- **Dashboard Phụ huynh & Giáo viên:** Theo dõi tổng số bài đã làm, tỷ lệ đúng/sai theo từng kỹ năng và lịch sử ôn tập.

## Công nghệ sử dụng
- **Framework:** Next.js (App Router), React, TypeScript
- **Giao diện:** Tailwind CSS, KaTeX (hiển thị công thức toán)
- **AI:** Google Gemini API (`@google/genai`)

## Cài đặt & chạy dự án
1. Cài đặt thư viện (nếu chưa có `node_modules`):
   ```bash
   npm install
   ```
2. Cấu hình biến môi trường trong `.env.local`:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```
3. Chạy môi trường phát triển:
   ```bash
   npm run dev
   ```
4. Mở trình duyệt tại `http://localhost:3000`.
