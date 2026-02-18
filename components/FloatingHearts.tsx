
import React, { useEffect, useState } from 'react';

const FloatingHearts: React.FC = () => {
  const [elements, setElements] = useState<{ id: number; left: string; delay: string; duration: string; size: string; type: 'heart' | 'text' }[]>([]);

  useEffect(() => {
    // Fix: Ensure 'type' property is inferred as the union 'heart' | 'text' rather than widening to 'string'
    const newElements = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 10}s`,
      duration: `${5 + Math.random() * 7}s`,
      size: i % 2 === 0 ? `${12 + Math.random() * 15}px` : `${14 + Math.random() * 10}px`,
      type: (i % 3 === 0 ? 'text' : 'heart') as 'heart' | 'text',
    }));
    setElements(newElements);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((el) => (
        <div
          key={el.id}
          className={`absolute opacity-20 animate-float whitespace-nowrap ${el.type === 'text' ? 'text-red-600 font-romantic font-bold' : 'text-pink-400'}`}
          style={{
            left: el.left,
            bottom: '-100px',
            animationDelay: el.delay,
            animationDuration: el.duration,
            fontSize: el.size,
          }}
        >
          {el.type === 'text' ? 'i always love you guru maa ❤️' : '❤️'}
        </div>
      ))}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          10% { opacity: 0.4; }
          90% { opacity: 0.4; }
          100% { transform: translateY(-110vh) rotate(10deg); opacity: 0; }
        }
        .animate-float {
          animation-name: float;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>
    </div>
  );
};

export default FloatingHearts;
