import React from 'react';
import { Play, Flame, Zap } from 'lucide-react';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="h-full w-full relative bg-gray-900 flex flex-col justify-between overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="assets/locations/start_screen.jpg" 
          alt="Veshnyaki Neon Background" 
          className="w-full h-full object-cover"
          onError={(e) => {
              (e.target as HTMLImageElement).src = "https://picsum.photos/seed/veshnyaki_intro/800/1200";
          }}
        />
        {/* Complex Gradient Overlay to make text pop but keep art visible */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 via-transparent to-transparent mix-blend-overlay" />
      </div>

      {/* TOP SECTION: Title */}
      <div className="relative z-10 pt-12 px-6 flex flex-col items-center animate-fade-in-down">
        <div className="flex items-center space-x-2 mb-4">
            <div className="bg-pink-600/90 backdrop-blur-sm text-white text-[10px] font-bold px-3 py-1 rounded border border-pink-400 shadow-[0_0_15px_rgba(236,72,153,0.6)] uppercase tracking-widest">
                Veshnyaki RPG
            </div>
            <div className="bg-cyan-600/90 backdrop-blur-sm text-white text-[10px] font-bold px-3 py-1 rounded border border-cyan-400 shadow-[0_0_15px_rgba(8,145,178,0.6)] uppercase tracking-widest">
                Offline
            </div>
        </div>
        
        <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-pink-200 to-purple-400 mb-2 leading-[0.85] uppercase drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] text-center tracking-tighter filter">
          Вешняки
          <br />
          <span className="text-4xl text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.8)] font-serif italic tracking-normal">
            Adventures
          </span>
        </h1>
      </div>

      {/* BOTTOM SECTION: Controls & Hints */}
      <div className="relative z-10 pb-8 px-6 w-full flex flex-col items-center space-y-6">
        
        {/* Veteran Hint - Glassmorphism Style */}
        <div className="w-full max-w-sm backdrop-blur-md bg-black/40 border border-white/10 rounded-2xl p-4 shadow-2xl relative overflow-hidden group">
            {/* Neon Border Effect */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500" />
            
            <div className="flex items-start space-x-4 relative z-10">
                <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-2 rounded-lg shadow-lg shrink-0 animate-pulse">
                    <Flame size={20} className="text-white" />
                </div>
                <div>
                    <h3 className="text-xs font-bold text-pink-300 uppercase tracking-widest mb-1 flex items-center">
                        <Zap size={12} className="mr-1" /> Совет бывалого
                    </h3>
                    <p className="text-sm text-gray-100 font-medium leading-snug text-shadow-sm">
                        Чем выше градус <span className="text-cyan-300 font-bold">ОПЬЯНЕНИЯ</span>, тем безумнее сюжет. Трезвым здесь не выжить!
                    </p>
                </div>
            </div>
        </div>

        {/* Main Action Button */}
        <button 
          onClick={onStart}
          className="w-full max-w-xs group relative isolate flex items-center justify-center py-5 px-8 border-0 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(168,85,247,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
            {/* Button Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-indigo-500 group-hover:via-purple-500 group-hover:to-pink-500" />
            
            {/* Button Noise Texture overlay */}
            <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
            
            {/* Content */}
            <div className="relative flex items-center space-x-3">
                <span className="text-xl font-black text-white uppercase tracking-widest drop-shadow-md">
                    Погнали
                </span>
                <div className="bg-white text-purple-600 rounded-full p-1">
                    <Play size={16} fill="currentColor" />
                </div>
            </div>
        </button>

        <div className="text-[10px] text-gray-500 font-mono">
            PRESS START TO DRINK
        </div>
      </div>
    </div>
  );
};

export default StartScreen;