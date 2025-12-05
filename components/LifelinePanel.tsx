import React from 'react';
import { Lifelines } from '../types';

interface LifelinePanelProps {
  lifelines: Lifelines;
  onUseLifeline: (type: keyof Lifelines) => void;
  disabled: boolean;
}

const LifelinePanel: React.FC<LifelinePanelProps> = ({ lifelines, onUseLifeline, disabled }) => {
  
  const getButtonClass = (used: boolean) => `
    relative group w-16 h-10 rounded-full border-2 flex items-center justify-center transition-all
    ${used 
      ? "border-gray-600 bg-gray-800 cursor-not-allowed opacity-50" 
      : "border-blue-300 bg-blue-900 hover:bg-blue-700 cursor-pointer shadow-[0_0_10px_#3b82f6]"}
    ${disabled ? "pointer-events-none" : ""}
  `;

  return (
    <div className="flex gap-4 mb-4 justify-center">
      {/* 50:50 */}
      <button 
        className={getButtonClass(!lifelines.fiftyFifty)}
        onClick={() => onUseLifeline('fiftyFifty')}
        title="50:50"
      >
        <span className={`text-xs font-bold ${!lifelines.fiftyFifty ? "text-white" : "text-gray-500"}`}>50:50</span>
        {!lifelines.fiftyFifty && <div className="absolute inset-0 rounded-full bg-red-500 h-[2px] w-full rotate-45 hidden group-disabled:block"></div>}
      </button>

      {/* Phone a Friend */}
      <button 
        className={getButtonClass(!lifelines.phoneAFriend)}
        onClick={() => onUseLifeline('phoneAFriend')}
        title="Gọi điện thoại cho người thân"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      </button>

      {/* Ask Audience */}
      <button 
        className={getButtonClass(!lifelines.askAudience)}
        onClick={() => onUseLifeline('askAudience')}
        title="Hỏi ý kiến khán giả"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      </button>
    </div>
  );
};

export default LifelinePanel;
