export interface Question {
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  difficulty: number; // 1-15
}

export enum GameState {
  WELCOME,
  CHAPTER_SELECT, // New state for selecting chapter
  LOADING,
  PLAYING,
  GAME_OVER,
  VICTORY
}

export interface Lifelines {
  fiftyFifty: boolean;
  phoneAFriend: boolean;
  askAudience: boolean;
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
}

export const MONEY_TREE = [
  "200.000", "400.000", "600.000", "1.000.000", "2.000.000",
  "3.000.000", "6.000.000", "10.000.000", "14.000.000", "22.000.000",
  "30.000.000", "40.000.000", "60.000.000", "85.000.000", "150.000.000"
];

// Safe havens are at question 5 and 10 (indexes 4 and 9)
export const SAFE_HAVENS = [4, 9];

export const MATH_CHAPTERS: Chapter[] = [
  { id: 'all', title: 'Tổng Hợp Kiến Thức', description: 'Kiến thức toàn bộ chương trình Toán 9' },
  { id: 'ch1', title: 'Chương I: Phương trình & Hệ phương trình', description: 'Phương trình quy về bậc nhất, hệ hai ẩn' },
  { id: 'ch2', title: 'Chương II: Phương trình & Bất phương trình', description: 'Bất đẳng thức, bất phương trình bậc nhất một ẩn' },
  { id: 'ch3', title: 'Chương III: Căn thức bậc hai & bậc ba', description: 'Tính chất, biến đổi đơn giản biểu thức chứa căn' },
  { id: 'ch4', title: 'Chương IV: Hệ thức lượng trong tam giác vuông', description: 'Tỉ số lượng giác, hệ thức về cạnh và đường cao' },
  { id: 'ch5', title: 'Chương V: Đường tròn', description: 'Đường kính, dây cung, tiếp tuyến, vị trí tương đối' },
  { id: 'ch6', title: 'Chương VI: Hàm số y = ax²', description: 'Phương trình bậc hai một ẩn, định lý Viète' },
  { id: 'ch7', title: 'Chương VII: Tần số & Tần suất', description: 'Bảng tần số, biểu đồ tần số tương đối' },
  { id: 'ch8', title: 'Chương VIII: Xác suất của biến cố', description: 'Phép thử ngẫu nhiên, xác suất thực nghiệm' },
  { id: 'ch9', title: 'Chương IX: Đường tròn ngoại tiếp & nội tiếp', description: 'Đa giác đều, đường tròn ngoại tiếp, nội tiếp' },
  { id: 'ch10', title: 'Chương X: Hình học không gian', description: 'Hình trụ, hình nón và hình cầu' },
];