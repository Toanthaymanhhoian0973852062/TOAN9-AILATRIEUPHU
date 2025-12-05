import React from 'react';

interface ModalProps {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ title, children, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-blue-900 border-2 border-orange-500 rounded-xl p-6 max-w-md w-full shadow-[0_0_30px_#ea580c] text-center">
        <h2 className="text-2xl font-bold text-orange-400 mb-4 uppercase">{title}</h2>
        <div className="text-white text-lg mb-6">
          {children}
        </div>
        <button 
          onClick={onClose}
          className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-6 rounded-full transition-colors"
        >
          Đóng
        </button>
      </div>
    </div>
  );
};

export default Modal;
