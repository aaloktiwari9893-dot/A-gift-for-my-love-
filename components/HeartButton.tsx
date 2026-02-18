
import React from 'react';

interface HeartButtonProps {
  onClick: () => void;
  onMouseEnter?: () => void;
  label: string;
  variant: 'yes' | 'no';
  className?: string;
  style?: React.CSSProperties;
}

const HeartButton: React.FC<HeartButtonProps> = ({ onClick, onMouseEnter, label, variant, className = '', style }) => {
  const isYes = variant === 'yes';
  
  return (
    <button
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      style={style}
      className={`relative group transition-all duration-300 transform hover:scale-110 active:scale-95 focus:outline-none ${className}`}
    >
      <div className={`relative transition-all duration-300 ${isYes ? 'drop-shadow-lg group-hover:drop-shadow-[0_0_25px_rgba(219,39,119,0.6)]' : 'drop-shadow-md'}`}>
        <svg
          viewBox="0 0 24 24"
          className={`w-32 h-32 md:w-40 md:h-40 transition-colors duration-300 ${
            isYes 
              ? 'fill-pink-600 group-hover:fill-pink-500' 
              : 'fill-pink-200 group-hover:fill-pink-300'
          }`}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
        
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <span className={`font-romantic text-xl md:text-2xl font-bold text-center leading-tight select-none ${
            isYes ? 'text-white' : 'text-pink-600'
          }`}>
            {label}
          </span>
        </div>
      </div>
      
      {/* Decorative sparkles for the 'Yes' button on hover */}
      {isYes && (
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="absolute top-0 left-0 animate-ping text-yellow-400">✨</div>
          <div className="absolute bottom-0 right-0 animate-ping text-yellow-400" style={{ animationDelay: '0.2s' }}>✨</div>
          <div className="absolute top-1/2 -right-4 animate-bounce text-pink-400">❤️</div>
        </div>
      )}
    </button>
  );
};

export default HeartButton;
