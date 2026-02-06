
import React from 'react';
import { ValentineDay } from '../types';

interface DayModalProps {
  day: ValentineDay | null;
  onClose: () => void;
}

const DayModal: React.FC<DayModalProps> = ({ day, onClose }) => {
  if (!day) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div 
        className={`relative w-full max-w-2xl p-6 md:p-10 rounded-3xl shadow-2xl border-2 transform transition-all animate-in zoom-in-95 duration-300 ${day.color} max-h-[90vh] flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-3xl transition-colors z-10"
        >
          &times;
        </button>
        
        <div className="overflow-y-auto pr-2 custom-scrollbar">
          <div className="text-center">
            <div className="text-7xl mb-6 animate-bounce-slow">{day.icon}</div>
            <h2 className="text-4xl font-bold mb-4 text-gray-800 font-romantic">{day.heading}</h2>
            <div className="h-1.5 w-24 bg-pink-400 mx-auto mb-8 rounded-full"></div>
            
            <div className="text-lg text-gray-700 leading-relaxed text-left md:text-center whitespace-pre-wrap font-medium italic px-2">
              {day.context}
            </div>
          </div>

          <div className="mt-12 flex justify-center pb-2">
            <button 
              onClick={onClose}
              className="px-10 py-4 bg-pink-500 hover:bg-pink-600 text-white rounded-full font-bold shadow-xl transform hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              With Love Always ❤️
            </button>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(236, 72, 153, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(236, 72, 153, 0.5);
        }
      `}</style>
    </div>
  );
};

export default DayModal;
