import React from 'react';
import { MONEY_TREE, SAFE_HAVENS } from '../types';

interface MoneyLadderProps {
  currentQuestionIndex: number;
}

const MoneyLadder: React.FC<MoneyLadderProps> = ({ currentQuestionIndex }) => {
  const reversedTree = [...MONEY_TREE].reverse();
  const reversedIndex = (index: number) => 14 - index;

  return (
    <div className="bg-gradient-to-b from-blue-900 via-[#020b20] to-black border-l-2 border-orange-500/50 w-full h-full p-6 flex flex-col justify-center overflow-y-auto shadow-inner">
      <div className="mb-6 text-center border-b border-orange-500/30 pb-2">
        <h3 className="text-orange-400 font-bold uppercase tracking-[0.2em] text-sm">Mức Tiền Thưởng</h3>
      </div>
      
      <div className="flex flex-col gap-[2px]">
        {reversedTree.map((money, idx) => {
          const originalIndex = reversedIndex(idx);
          const isCurrent = originalIndex === currentQuestionIndex;
          const isPassed = originalIndex < currentQuestionIndex;
          
          // Mốc quan trọng: Câu 5 (index 4), Câu 10 (index 9), Câu 15 (index 14)
          const isSafe = SAFE_HAVENS.includes(originalIndex) || originalIndex === 14;

          let containerClass = "flex justify-between items-center px-4 py-1.5 rounded transition-all duration-300 ";
          let indexClass = "w-8 text-right mr-4 font-mono ";
          let moneyClass = "flex-1 text-right font-bold tracking-wide ";

          if (isCurrent) {
            // Đang ở câu này: Nền cam, chữ đen, nổi bật
            containerClass += "bg-gradient-to-r from-orange-400 to-orange-600 scale-110 z-10 shadow-[0_0_15px_rgba(249,115,22,0.6)] my-1 border border-white";
            indexClass += "text-black font-black";
            moneyClass += "text-black";
          } else if (isPassed) {
             // Đã qua: Mờ đi
             containerClass += "opacity-40 hover:opacity-60";
             indexClass += isSafe ? "text-gray-300" : "text-orange-700";
             moneyClass += isSafe ? "text-gray-300" : "text-orange-700";
          } else {
             // Chưa tới
             containerClass += "hover:bg-white/5";
             if (isSafe) {
               // Mốc quan trọng chưa tới: Chữ trắng phát sáng
               indexClass += "text-white font-black drop-shadow-[0_0_3px_rgba(255,255,255,0.8)]";
               moneyClass += "text-white drop-shadow-[0_0_3px_rgba(255,255,255,0.8)]";
             } else {
               // Câu thường chưa tới: Màu cam đặc trưng
               indexClass += "text-orange-400";
               moneyClass += "text-orange-300";
             }
          }

          return (
            <div key={originalIndex} className={containerClass}>
              <span className={indexClass}>
                {originalIndex + 1}
              </span>
              <span className={moneyClass}>
                {money} <span className="text-[10px] opacity-70">VNĐ</span>
              </span>
              
              {/* Chỉ báo mốc an toàn (kim cương nhỏ) */}
              {isSafe && !isCurrent && (
                <span className="absolute left-1 text-[8px] text-white opacity-50">♦</span>
              )}
               {isSafe && !isCurrent && (
                <span className="absolute right-1 text-[8px] text-white opacity-50">♦</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MoneyLadder;