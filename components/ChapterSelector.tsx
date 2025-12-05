import React from 'react';
import { MATH_CHAPTERS, Chapter } from '../types';

interface ChapterSelectorProps {
  onSelect: (chapterId: string) => void;
  onBack: () => void;
}

const ChapterSelector: React.FC<ChapterSelectorProps> = ({ onSelect, onBack }) => {
  return (
    <div className="flex flex-col h-full w-full max-w-5xl mx-auto p-4 animate-fade-in-up">
      <div className="flex items-center justify-between mb-6 border-b border-blue-500/30 pb-4">
        <button 
          onClick={onBack}
          className="px-4 py-2 rounded-full border border-blue-500 text-blue-300 hover:bg-blue-900/50 transition-colors flex items-center gap-2"
        >
          <span>⬅</span> Quay lại
        </button>
        <h2 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-300 uppercase tracking-wide">
          Mục Lục Chương Trình
        </h2>
        <div className="w-24"></div> {/* Spacer for center alignment */}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-y-auto pr-2 custom-scrollbar pb-20">
        {MATH_CHAPTERS.map((chapter) => (
          <button
            key={chapter.id}
            onClick={() => onSelect(chapter.id)}
            className={`
              relative group overflow-hidden rounded-xl border-2 transition-all duration-300 text-left p-5
              ${chapter.id === 'all' 
                ? 'bg-gradient-to-br from-purple-900/80 to-blue-900/80 border-purple-400 hover:shadow-[0_0_20px_rgba(168,85,247,0.5)]' 
                : 'bg-black/40 border-blue-800 hover:border-blue-400 hover:bg-blue-900/20 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]'
              }
            `}
          >
            {/* Background Accent */}
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
               <span className="text-6xl font-black">{chapter.id === 'all' ? 'Σ' : chapter.id.replace('ch', '')}</span>
            </div>

            <div className="relative z-10">
              <h3 className={`font-bold text-lg mb-1 ${chapter.id === 'all' ? 'text-yellow-300' : 'text-blue-200 group-hover:text-white'}`}>
                {chapter.title}
              </h3>
              <p className="text-sm text-gray-400 group-hover:text-gray-300 leading-relaxed">
                {chapter.description}
              </p>
            </div>

            {/* Selection Indicator */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChapterSelector;