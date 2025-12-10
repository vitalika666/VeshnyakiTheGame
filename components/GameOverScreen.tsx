import React from 'react';
import { Scene } from '../types';
import { RotateCcw, Trophy, Skull } from 'lucide-react';

interface GameOverScreenProps {
  scene: Scene;
  onRestart: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ scene, onRestart }) => {
  const isWin = scene.type === 'win';

  return (
    <div className="h-full w-full relative bg-gray-900 flex flex-col">
       {/* Image Header (Top 50%) */}
       <div className="h-1/2 relative w-full overflow-hidden">
          <img 
            src={scene.image} 
            alt={scene.locationName}
            className={`w-full h-full object-cover transition-transform duration-[10s] scale-110 ease-linear ${isWin ? '' : 'grayscale contrast-125'}`}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900" />
          
          {/* Status Icon */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
             <div className={`p-6 rounded-full border-4 shadow-2xl ${isWin ? 'bg-yellow-500/20 border-yellow-500 text-yellow-500' : 'bg-red-600/20 border-red-600 text-red-600'}`}>
                {isWin ? <Trophy size={64} /> : <Skull size={64} />}
             </div>
          </div>
       </div>

       {/* Content (Bottom 50%) */}
       <div className="h-1/2 p-8 flex flex-col items-center justify-center text-center -mt-10 z-10">
          <h2 className={`text-4xl font-black uppercase mb-4 tracking-tighter ${isWin ? 'text-yellow-400' : 'text-red-500'}`}>
             {isWin ? 'Вечер Удалcя!' : 'Провал'}
          </h2>
          
          <p className="text-gray-300 text-lg leading-relaxed mb-8 font-light">
             {scene.text}
          </p>

          <button 
            onClick={onRestart}
            className={`
              w-full max-w-xs py-4 rounded-xl font-bold flex items-center justify-center space-x-3 transition-all
              ${isWin 
                ? 'bg-yellow-600 hover:bg-yellow-500 text-black shadow-[0_0_20px_rgba(202,138,4,0.3)]' 
                : 'bg-red-700 hover:bg-red-600 text-white shadow-[0_0_20px_rgba(185,28,28,0.3)]'
              }
            `}
          >
             <RotateCcw size={20} />
             <span>{isWin ? 'Ещё один вечер' : 'Попробовать снова'}</span>
          </button>
       </div>
    </div>
  );
};

export default GameOverScreen;
