import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Question, MATH_CHAPTERS } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const MODEL_NAME = "gemini-2.5-flash";

// Schema definition used for all batches
const RESPONSE_SCHEMA: Schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      questionText: { type: Type.STRING },
      options: { 
        type: Type.ARRAY,
        items: { type: Type.STRING }
      },
      correctAnswerIndex: { type: Type.INTEGER },
      explanation: { type: Type.STRING },
      difficulty: { type: Type.INTEGER }
    },
    required: ["questionText", "options", "correctAnswerIndex", "explanation", "difficulty"]
  }
};

const createBatchPrompt = (topicId: string, startDiff: number, endDiff: number, levelDesc: string): string => {
  const selectedChapter = MATH_CHAPTERS.find(c => c.id === topicId);
  const topicContext = selectedChapter 
    ? `Chủ đề: "${selectedChapter.title}" (${selectedChapter.description})`
    : `Chủ đề: Tổng hợp Toán 9.`;

  return `
    Tạo ${endDiff - startDiff + 1} câu hỏi trắc nghiệm Toán 9 (Sách Kết nối tri thức).
    ${topicContext}
    Độ khó từ ${startDiff} đến ${endDiff}: ${levelDesc}.

    QUY TẮC ĐỊNH DẠNG (BẮT BUỘC):
    1. Dùng LaTeX trong dấu $ cho công thức (VD: $\\sqrt{x}$).
    2. Phân số dùng \\dfrac{tu}{mau} (VD: $\\dfrac{1}{2}$).
    3. JSON Output: Escape dấu gạch chéo ngược (VD: "\\\\dfrac").
    4. KHÔNG dùng markdown block (\`\`\`json). Chỉ trả về JSON thuần.

    Output fields:
    - questionText (String)
    - options (Array 4 strings)
    - correctAnswerIndex (0-3)
    - explanation (String)
    - difficulty (Integer: từ ${startDiff} đến ${endDiff})
  `;
};

const fetchBatch = async (topicId: string, start: number, end: number, level: string): Promise<Question[]> => {
  try {
    const prompt = createBatchPrompt(topicId, start, end, level);
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
        temperature: 0.7 // Slight creativity but focused
      }
    });

    const jsonStr = response.text || "[]";
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error(`Error fetching batch ${start}-${end}:`, error);
    return []; // Return empty to be filled by fallback
  }
};

export const generateQuestions = async (topicId: string = 'all'): Promise<Question[]> => {
  try {
    // Parallel Execution: Request 3 batches simultaneously to speed up generation (3x faster)
    const [batchEasy, batchMedium, batchHard] = await Promise.all([
      fetchBatch(topicId, 1, 5, "Nhận biết, Thông hiểu cơ bản"),
      fetchBatch(topicId, 6, 10, "Vận dụng, Tính toán đơn giản"),
      fetchBatch(topicId, 11, 15, "Vận dụng cao, Tư duy logic, Thực tế")
    ]);

    let allQuestions = [...batchEasy, ...batchMedium, ...batchHard];

    // Validation and Fallback filling
    if (allQuestions.length < 15) {
      console.warn("API returned insufficient questions. Filling with fallback.");
      const missingCount = 15 - allQuestions.length;
      const startIdx = allQuestions.length;
      const fill = FALLBACK_QUESTIONS.slice(startIdx, startIdx + missingCount);
      allQuestions = [...allQuestions, ...fill];
    }

    // Sort ensuring 1-15 order
    return allQuestions
      .map((q, index) => ({ ...q, difficulty: index + 1 })) // Force re-index to ensure smooth ladder
      .sort((a, b) => a.difficulty - b.difficulty)
      .slice(0, 15);

  } catch (error) {
    console.error("Critical error in generateQuestions:", error);
    return FALLBACK_QUESTIONS;
  }
};

const FALLBACK_QUESTIONS: Question[] = [
  {
    questionText: "Căn bậc hai số học của $9$ là:",
    options: ["$-3$", "$3$", "$81$", "$\\pm 3$"],
    correctAnswerIndex: 1,
    explanation: "Căn bậc hai số học của số dương $a$ là số dương $x$ sao cho $x^2=a$.",
    difficulty: 1
  },
  {
    questionText: "Điều kiện xác định của $\\sqrt{2x-1}$ là:",
    options: ["$x \\geq \\dfrac{1}{2}$", "$x > \\dfrac{1}{2}$", "$x \\leq \\dfrac{1}{2}$", "$x < \\dfrac{1}{2}$"],
    correctAnswerIndex: 0,
    explanation: "$2x-1 \\geq 0 \\Leftrightarrow x \\geq \\dfrac{1}{2}$",
    difficulty: 2
  },
  {
    questionText: "Hàm số $y=(m-1)x+2$ đồng biến khi:",
    options: ["$m < 1$", "$m > 1$", "$m = 1$", "$m \\neq 1$"],
    correctAnswerIndex: 1,
    explanation: "Hàm bậc nhất đồng biến khi hệ số $a > 0 \\Rightarrow m-1 > 0$.",
    difficulty: 3
  },
  {
    questionText: "Cho tam giác ABC vuông tại A, đường cao AH. Hệ thức nào đúng?",
    options: ["$AH^2 = HB \\cdot HC$", "$AH^2 = AB \\cdot AC$", "$AB^2 = AH \\cdot BC$", "$AC^2 = HB \\cdot BC$"],
    correctAnswerIndex: 0,
    explanation: "Theo hệ thức lượng trong tam giác vuông: $h^2 = b' \\cdot c'$.",
    difficulty: 4
  },
  {
    questionText: "Giá trị của $\\sin 30^\\circ$ là:",
    options: ["$\\dfrac{1}{2}$", "$\\dfrac{\\sqrt{3}}{2}$", "$\\dfrac{\\sqrt{2}}{2}$", "$1$"],
    correctAnswerIndex: 0,
    explanation: "Tra bảng giá trị lượng giác đặc biệt.",
    difficulty: 5
  },
  {
    questionText: "Phương trình $x^2 - 5x + 6 = 0$ có nghiệm là:",
    options: ["$2; 3$", "$-2; -3$", "$1; 6$", "$-1; -6$"],
    correctAnswerIndex: 0,
    explanation: "Có thể dùng Viète hoặc tính $\\Delta$.",
    difficulty: 6
  },
  {
    questionText: "Đường thẳng $y=2x-3$ song song với đường thẳng nào?",
    options: ["$y=-2x+1$", "$y=2x+5$", "$y=3x-3$", "$y=2x-3$"],
    correctAnswerIndex: 1,
    explanation: "Hai đường thẳng song song có cùng hệ số góc $a$ và khác tung độ gốc $b$.",
    difficulty: 7
  },
  {
    questionText: "Góc nội tiếp chắn nửa đường tròn có số đo là:",
    options: ["$60^\\circ$", "$90^\\circ$", "$120^\\circ$", "$180^\\circ$"],
    correctAnswerIndex: 1,
    explanation: "Góc nội tiếp chắn nửa đường tròn là góc vuông.",
    difficulty: 8
  },
  {
    questionText: "Thể tích hình cầu bán kính $R$ là:",
    options: ["$\\dfrac{4}{3}\\pi R^3$", "$4\\pi R^3$", "$\\dfrac{4}{3}\\pi R^2$", "$2\\pi R^3$"],
    correctAnswerIndex: 0,
    explanation: "Công thức thể tích khối cầu.",
    difficulty: 9
  },
  {
    questionText: "Hệ phương trình $\\begin{cases} x+y=3 \\\\ x-y=1 \\end{cases}$ có nghiệm là:",
    options: ["$(2;1)$", "$(1;2)$", "$(3;0)$", "$(0;3)$"],
    correctAnswerIndex: 0,
    explanation: "Cộng hai vế: $2x=4 \\Rightarrow x=2 \\Rightarrow y=1$.",
    difficulty: 10
  },
  {
    questionText: "Cho $(O; 5cm)$, dây $AB=8cm$. Khoảng cách từ O đến dây AB là:",
    options: ["$3cm$", "$4cm$", "$2cm$", "$5cm$"],
    correctAnswerIndex: 0,
    explanation: "Dùng Pytago: $d = \\sqrt{R^2 - (AB/2)^2} = \\sqrt{25 - 16} = 3$.",
    difficulty: 11
  },
  {
    questionText: "Phương trình $x^4 - 5x^2 + 4 = 0$ có bao nhiêu nghiệm?",
    options: ["1", "2", "3", "4"],
    correctAnswerIndex: 3,
    explanation: "Đặt $t=x^2$, tìm được 2 nghiệm t dương, mỗi t dương cho 2 nghiệm x.",
    difficulty: 12
  },
  {
    questionText: "Cho $\\alpha + \\beta = 90^\\circ$. Khẳng định nào SAI?",
    options: ["$\\sin \\alpha = \\cos \\beta$", "$\\tan \\alpha = \\cot \\beta$", "$\\sin^2 \\alpha + \\cos^2 \\beta = 1$", "$\\tan \\alpha \\cdot \\cot \\alpha = 1$"],
    correctAnswerIndex: 2,
    explanation: "Đúng là $\\sin^2 \\alpha + \\cos^2 \\alpha = 1$, không phải $\\cos^2 \\beta$. Vì $\\sin \\alpha = \\cos \\beta$ nên câu C thành $2\\sin^2\\alpha$ (sai).",
    difficulty: 13
  },
  {
    questionText: "Một cột đèn cao 7m có bóng trên mặt đất dài 4m. Góc tia nắng mặt trời tạo với mặt đất (làm tròn độ) là:",
    options: ["$60^\\circ$", "$30^\\circ$", "$29^\\circ$", "$45^\\circ$"],
    correctAnswerIndex: 0,
    explanation: "$\\tan \\alpha = \\dfrac{7}{4} \\approx 1.75 \\Rightarrow \\alpha \\approx 60^\\circ$.",
    difficulty: 14
  },
  {
    questionText: "Cho $a,b > 0$. Biểu thức $P = \\dfrac{a}{b} + \\dfrac{b}{a}$ có giá trị nhỏ nhất là:",
    options: ["1", "2", "0", "4"],
    correctAnswerIndex: 1,
    explanation: "Theo BĐT Cauchy (AM-GM): $\\dfrac{a}{b} + \\dfrac{b}{a} \\geq 2\\sqrt{1} = 2$.",
    difficulty: 15
  }
];
