
import React, { useState, useCallback, useRef, useEffect } from 'react';

interface FinalProposalProps {
  onBack: () => void;
}

const FinalProposal: React.FC<FinalProposalProps> = ({ onBack }) => {
  const [isAccepted, setIsAccepted] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ top: '0px', left: '0px' });
  const [isInitial, setIsInitial] = useState(true);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const moveNoButton = useCallback(() => {
    if (!containerRef.current || !noButtonRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const btnRect = noButtonRef.current.getBoundingClientRect();

    // Calculate max boundaries
    const maxX = containerRect.width - btnRect.width;
    const maxY = containerRect.height - btnRect.height;

    // Generate random position
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    setNoButtonPos({ top: `${randomY}px`, left: `${randomX}px` });
    setIsInitial(false);
  }, []);

  useEffect(() => {
    // Initial centering of the No button is handled by CSS, 
    // we only start applying absolute coordinates after the first hover.
  }, []);

  if (isAccepted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center animate-in zoom-in fade-in duration-700">
        <div className="text-9xl mb-8">💖</div>
        <h1 className="text-5xl md:text-6xl font-romantic font-bold text-pink-600 mb-6 drop-shadow-md">
          Yay! You just made my heart smile 💕
        </h1>
        <p className="text-xl text-gray-700 mb-10 max-w-lg">
          Every moment with you is like a beautiful dream come true. 
          Thank you for being my Valentine!
        </p>
        <button 
          onClick={onBack}
          className="px-8 py-3 bg-pink-500 text-white rounded-full font-bold shadow-xl hover:bg-pink-600 transition-all hover:scale-105"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[70vh] text-center px-4 overflow-hidden">
      <div className="z-10 bg-white/60 backdrop-blur-md p-10 rounded-3xl shadow-2xl border border-white/50 w-full max-w-2xl animate-in slide-in-from-bottom-10 duration-500">
        <div className="text-8xl mb-6">💌</div>
        <h1 className="text-4xl md:text-5xl font-romantic font-bold text-red-500 mb-12 drop-shadow-sm">
          Will you be my Valentine? 💖
        </h1>

        <div 
          ref={containerRef}
          className="relative flex items-center justify-center gap-8 min-h-[200px]"
        >
          {/* Yes Button */}
          <button
            onClick={() => setIsAccepted(true)}
            className="group relative z-20 px-10 py-4 bg-green-500 hover:bg-green-600 text-white text-2xl font-bold rounded-2xl shadow-xl transition-all transform hover:scale-110 active:scale-95 flex items-center gap-2"
          >
            ✅ Yes <span className="hidden group-hover:inline animate-ping absolute -top-1 -right-1 flex h-3 w-3 rounded-full bg-green-400 opacity-75"></span>
          </button>

          {/* No Button Container */}
          <div className={!isInitial ? "absolute inset-0 pointer-events-none" : "relative"}>
            <button
              ref={noButtonRef}
              onMouseEnter={moveNoButton}
              onClick={moveNoButton} // Just in case someone touches it on mobile
              className={`px-10 py-4 bg-gray-400 text-white text-2xl font-bold rounded-2xl shadow-lg transition-all transform duration-150 pointer-events-auto
                ${!isInitial ? 'absolute' : 'relative'}
              `}
              style={!isInitial ? { top: noButtonPos.top, left: noButtonPos.left } : {}}
            >
              ❌ No
            </button>
          </div>
        </div>
      </div>
      
      <p className="mt-8 text-pink-600 font-medium italic opacity-80 z-10">
        * Hint: There is no 'No' when it comes to love! 😄
      </p>
    </div>
  );
};

export default FinalProposal;
