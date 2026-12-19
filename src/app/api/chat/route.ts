import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

interface ChatMessage {
  role: "user" | "assistant" | "model";
  text: string;
}

interface ChatRequestBody {
  question?: string;
  hints?: string[];
  studentAnswer?: string;
  messages?: ChatMessage[];
}

function buildFallbackReply(
  hints: string[],
  userMessageCount: number,
  studentAnswer?: string
): string {
  const validHints = hints.filter((h) => typeof h === "string" && h.trim().length > 0);

  if (validHints.length > 0) {
    const index = Math.min(Math.max(userMessageCount - 1, 0), validHints.length - 1);
    const chosenHint = validHints[index].trim();
    const prefix =
      studentAnswer && studentAnswer.trim().length > 0
        ? `Cảm ơn em đã thử chọn "${studentAnswer.trim()}"! `
        : "Đừng lo nhé, thầy/cô gợi ý cho em từng bước nha: ";

    return `${prefix}${chosenHint} Em thử nghĩ xem bước tiếp theo mình nên làm gì nhé?`;
  }

  if (studentAnswer && studentAnswer.trim().length > 0) {
    return `Thầy/cô thấy em đã chọn "${studentAnswer.trim()}". Em thử đọc lại đề bài và kiểm tra xem các con số liên kết với nhau bằng phép tính nào (ví dụ như gom kẹo lại hay chia đều ra) nhé?`;
  }

  return "Em thử đọc chậm lại đề bài và gạch chân các con số quan trọng nhé. Nếu tưởng tượng bài toán này bằng những viên kẹo hoặc que tính thì em sẽ xếp chúng như thế nào?";
}

export async function POST(req: Request) {
  let body: ChatRequestBody;

  try {
    body = (await req.json()) as ChatRequestBody;
  } catch {
    return NextResponse.json(
      {
        reply: "Dữ liệu gửi lên chưa đúng định dạng. Em thử gửi lại câu hỏi nhé!",
        isFallback: true,
      },
      { status: 400 }
    );
  }

  const question = typeof body.question === "string" ? body.question.trim() : "";
  const hints = Array.isArray(body.hints) ? body.hints : [];
  const studentAnswer =
    typeof body.studentAnswer === "string" ? body.studentAnswer.trim() : "";
  const messages = Array.isArray(body.messages) ? body.messages : [];

  if (!question) {
    return NextResponse.json(
      {
        reply: "Em chưa có đề bài hiện tại để hỏi. Hãy chọn một câu hỏi trên màn hình rồi nhắn cho thầy/cô nhé!",
        isFallback: true,
      },
      { status: 400 }
    );
  }

  const userMessageCount = messages.filter((m) => m.role === "user").length;
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  // Nếu chưa cấu hình GEMINI_API_KEY thì trả về câu trả lời dự phòng (offline fallback)
  if (!apiKey) {
    return NextResponse.json({
      reply: buildFallbackReply(hints, userMessageCount, studentAnswer),
      isFallback: true,
    });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const hintsContext =
      hints.length > 0
        ? hints.map((h, i) => `${i + 1}. ${h}`).join("\n")
        : "Không có gợi ý sẵn.";

    const systemInstruction = [
      "Bạn là một gia sư Toán tiểu học thân thiện, kiên nhẫn, nói chuyện vui vẻ với học sinh lớp 1 đến lớp 5 bằng tiếng Việt (xưng 'thầy/cô' hoặc 'mình', gọi học sinh là 'em').",
      "Sử dụng phương pháp gợi mở Socratic:",
      "- TUYỆT ĐỐI KHÔNG bao giờ nói thẳng đáp án đúng hay kết quả phép tính cuối cùng, kể cả khi học sinh năn nỉ hoặc xin trực tiếp đáp án.",
      "- Giải thích bằng ví dụ đời thường gần gũi với trẻ nhỏ (ví dụ: chia kẹo, đếm que tính, xếp bi, mua bánh).",
      "- Mỗi câu trả lời ngắn gọn (khoảng 2 đến 4 câu), dễ hiểu, động viên học sinh.",
      "- Kết thúc câu trả lời bằng ĐÚNG 1 câu hỏi gợi mở bước tiếp theo để học sinh tự suy nghĩ.",
      "",
      `Đề bài hiện tại: ${question}`,
      `Gợi ý tham khảo (dùng để dẫn dắt, không đọc nguyên văn lộ đáp án):\n${hintsContext}`,
      studentAnswer
        ? `Đáp án học sinh vừa chọn: ${studentAnswer}`
        : "Học sinh chưa chọn đáp án.",
    ].join("\n");

    // Chuyển đổi lịch sử hội thoại sang định dạng của Gemini (@google/genai)
    const contents = messages
      .filter((m) => typeof m.text === "string" && m.text.trim().length > 0)
      .slice(-10) // Giới hạn 10 tin nhắn gần nhất để tiết kiệm token và giữ mạch hội thoại
      .map((m) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.text.trim() }],
      }));

    // Đảm bảo luôn có ít nhất 1 tin nhắn user gửi lên model
    if (contents.length === 0 || contents[contents.length - 1].role !== "user") {
      contents.push({
        role: "user",
        parts: [{ text: "Em chưa hiểu bài này, thầy/cô gợi ý giúp em với ạ." }],
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.6,
        maxOutputTokens: 800,
      },
    });

    const replyText = response.text?.trim();

    if (!replyText) {
      return NextResponse.json({
        reply: buildFallbackReply(hints, userMessageCount, studentAnswer),
        isFallback: true,
      });
    }

    return NextResponse.json({
      reply: replyText,
      isFallback: false,
    });
  } catch (error) {
    console.error("Gemini API error in /api/chat:", error);
    return NextResponse.json({
      reply: buildFallbackReply(hints, userMessageCount, studentAnswer),
      isFallback: true,
    });
  }
}
