import React, { useState, useEffect, useCallback } from 'react';
import { GameState, Hero, HeroId, Scene } from './types';
import { HEROES, SCENES } from './constants';
import HeroCard from './components/HeroCard';
import LocationView from './components/LocationView';
import StartScreen from './components/StartScreen';
import GameOverScreen from './components/GameOverScreen';
import { Battery, Beer, BrainCircuit, Coins, Phone } from 'lucide-react';

const INITIAL_STATE: GameState = {
  currentSceneId: 'start',
  hero: null,
  history: [],
  inventory: {
    beer: 0,
    money: 1000,
    hasCamera: false,
    drunkLevel: 0
  },
  isGameOver: false,
  gameMessage: null
};

const App: React.FC = () => {
  const [gameStarted, setGameStarted] = useState(false);
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);
  const [isProcessing, setIsProcessing] = useState(false);

  // Helper to pick a random hero
  const pickRandomHero = useCallback((): Hero => {
    const keys = Object.values(HeroId);
    const randomKey = keys[Math.floor(Math.random() * keys.length)];
    return HEROES[randomKey];
  }, []);

  const handleRestart = () => {
    setGameState(INITIAL_STATE);
    setGameStarted(false);
  };

  const startGame = () => {
    setGameState(INITIAL_STATE);
    setGameStarted(true);
  };

  // Handle Scene Transitions
  const transitionToScene = (sceneId: string, customAction?: (state: GameState) => Partial<GameState>) => {
    setIsProcessing(true);
    
    // Simulate brief loading for effect
    setTimeout(() => {
      setGameState(prev => {
        let newState = { 
          ...prev, 
          currentSceneId: sceneId, 
          history: [...prev.history, sceneId] 
        };

        if (customAction) {
          const updates = customAction(prev);
          newState = { ...newState, ...updates };
          // Merge inventory specifically if needed
          if (updates.inventory) {
             newState.inventory = { ...prev.inventory, ...updates.inventory };
          }
        }
        return newState;
      });
      setIsProcessing(false);
    }, 300);
  };

  // Special Logic Loop (The "Engine")
  useEffect(() => {
    if (gameState.currentSceneId === 'call_roulette' && !isProcessing) {
      setIsProcessing(true);
      
      const draftHero = pickRandomHero();
      let finalHero = draftHero;
      let message = `Тебе звонит ${draftHero.name}...`;
      let nextScene = 'street_start';

      // Special Case: Kostya's Wife
      if (draftHero.id === HeroId.KOSTYA) {
        if (Math.random() > 0.5) {
          message = "Костя хотел погулять, но жена загнала его домой. Тебе перезванивает другой...";
          // Re-roll once (simple implementation)
          let retry = pickRandomHero();
          while(retry.id === HeroId.KOSTYA) retry = pickRandomHero();
          finalHero = retry;
        }
      }

      setTimeout(() => {
        setGameState(prev => ({
          ...prev,
          hero: finalHero,
          gameMessage: message,
          inventory: {
              ...prev.inventory,
              hasCamera: finalHero.id === HeroId.VITALIK
          }
        }));

        setTimeout(() => {
           setGameState(prev => ({ ...prev, gameMessage: null, currentSceneId: nextScene }));
           setIsProcessing(false);
        }, 2500);
      }, 1000);
    }
  }, [gameState.currentSceneId, pickRandomHero, isProcessing]);

  // Incoming Call Screen Overlay
  if (gameStarted && gameState.gameMessage && gameState.currentSceneId === 'call_roulette') {
      return (
          <div className="h-screen w-full bg-black font-sans max-w-md mx-auto shadow-2xl overflow-hidden relative flex flex-col items-center justify-between py-20 animate-fade-in">
             <div className="text-center">
                 <p className="text-gray-400 text-sm uppercase tracking-widest mb-4">Входящий вызов</p>
                 <div className="w-40 h-40 rounded-full mx-auto border-4 border-green-500 overflow-hidden shadow-[0_0_30px_rgba(34,197,94,0.4)] animate-pulse">
                     {gameState.hero && (
                        <img 
                            src={gameState.hero.avatar} 
                            alt={gameState.hero.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${gameState.hero?.name}&background=random&size=256`;
                            }}
                        />
                     )}
                 </div>
                 <h2 className="text-3xl font-bold text-white mt-6">{gameState.hero?.name || 'Неизвестный'}</h2>
                 <p className="text-gray-400 mt-2">Вешняки Mobile...</p>
             </div>
             
             <div className="flex space-x-12">
                 <div className="flex flex-col items-center">
                     <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center animate-bounce delay-100">
                         <Phone className="text-white rotate-[135deg]" />
                     </div>
                 </div>
                 <div className="flex flex-col items-center">
                     <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center animate-bounce">
                         <Phone className="text-white" />
                     </div>
                 </div>
             </div>
          </div>
      )
  }

  if (!gameStarted) {
    return (
       <div className="h-screen w-full bg-black font-sans max-w-md mx-auto shadow-2xl overflow-hidden">
         <StartScreen onStart={startGame} />
       </div>
    );
  }

  const currentScene = SCENES[gameState.currentSceneId];
  
  // Fallback for missing scene
  if (!currentScene) return <div className="p-10 text-red-500">Error: Scene {gameState.currentSceneId} not found.</div>;

  // Check for Game Over / Win Screens
  if (currentScene.type === 'game_over' || currentScene.type === 'win') {
    return (
      <div className="h-screen w-full bg-black font-sans max-w-md mx-auto shadow-2xl overflow-hidden">
        <GameOverScreen scene={currentScene} onRestart={handleRestart} />
      </div>
    );
  }

  // Filter valid choices
  const validChoices = currentScene.choices.filter(c => !c.condition || c.condition(gameState));

  // Determine Drunk State Color
  const getDrunkColor = (level: number) => {
    if (level < 5) return 'text-green-500';
    if (level < 10) return 'text-yellow-500';
    if (level < 15) return 'text-orange-500';
    return 'text-red-600 animate-pulse';
  };

  return (
    <div className="flex flex-col h-screen w-full bg-gray-900 text-gray-100 font-sans max-w-md mx-auto shadow-2xl overflow-hidden border-x border-gray-800">
      
      {/* 1. VISUAL LAYER (Top 40%) */}
      <div className="flex-shrink-0 h-[40%] relative">
        <LocationView scene={currentScene} />
        
        {/* Overlays (Stats) */}
        <div className="absolute top-4 right-4 flex flex-col space-y-2 items-end">
            <div className={`bg-black/70 backdrop-blur px-3 py-1.5 rounded-lg flex items-center space-x-2 border border-white/10 shadow-lg ${gameState.inventory.drunkLevel > 12 ? 'animate-shake' : ''}`}>
                <BrainCircuit size={16} className={getDrunkColor(gameState.inventory.drunkLevel)} />
                <span className={`text-xs font-bold font-mono ${getDrunkColor(gameState.inventory.drunkLevel)}`}>
                  {gameState.inventory.drunkLevel > 15 ? 'БЕЗУМИЕ' : `ОПЬЯНЕНИЕ: ${gameState.inventory.drunkLevel}`}
                </span>
            </div>
             <div className="bg-black/70 backdrop-blur px-3 py-1.5 rounded-lg flex items-center space-x-2 border border-white/10 shadow-lg">
                <Coins size={16} className="text-yellow-400" />
                <span className="text-xs font-bold font-mono text-yellow-100">{gameState.inventory.money} ₽</span>
            </div>
             <div className="bg-black/70 backdrop-blur px-3 py-1.5 rounded-lg flex items-center space-x-2 border border-white/10 shadow-lg">
                <Beer size={16} className="text-yellow-400" />
                <span className="text-xs font-bold font-mono text-yellow-100">{gameState.inventory.beer} БУТ.</span>
            </div>
        </div>
      </div>

      {/* 2. CONTEXT LAYER (Middle) */}
      <div className="flex-1 flex flex-col relative z-10 -mt-6 rounded-t-3xl bg-gray-900 border-t border-gray-700 shadow-[0_-4px_20px_rgba(0,0,0,0.6)]">
        
        {/* Message Overlay (Phone call, etc) */}
        {gameState.gameMessage && (
            <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md rounded-t-3xl p-6 text-center animate-fade-in">
                <p className="text-2xl text-yellow-400 font-bold uppercase tracking-widest drop-shadow-lg">{gameState.gameMessage}</p>
            </div>
        )}

        <div className="p-6 pb-2 overflow-y-auto custom-scrollbar">
            <p className={`text-lg leading-relaxed font-light transition-all duration-500 ${gameState.inventory.drunkLevel > 10 ? 'text-pink-200 blur-[0.3px]' : 'text-gray-300'}`}>
                {currentScene.text}
            </p>
        </div>

        {/* Hero Card Sticky */}
        <div className="px-4 py-2">
             <HeroCard hero={gameState.hero} />
        </div>

      </div>

      {/* 3. ACTION LAYER (Bottom) */}
      <div className="flex-shrink-0 p-4 bg-gray-900 pb-8 relative z-20 overflow-y-auto max-h-[35%]">
        <div className="flex flex-col space-y-3">
          {validChoices.map((choice, idx) => (
            <button
              key={idx}
              disabled={isProcessing}
              onClick={() => transitionToScene(choice.nextSceneId, choice.action)}
              className={`
                w-full py-3 px-5 rounded-xl font-medium text-left transition-all active:scale-[0.98] border shadow-lg relative overflow-hidden group min-h-[3.5rem]
                whitespace-normal break-words leading-tight
                ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}
                bg-gray-800 border-gray-700 text-gray-200 hover:bg-gray-700 hover:border-gray-500
              `}
            >
              {/* Subtle hover effect instead of coloring */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              
              <span className="relative z-10 flex items-center justify-between gap-2">
                <span className="flex-1">{choice.text}</span>
                {/* Random arrows to keep it neutral */}
                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-500 shrink-0">→</span>
              </span>
            </button>
          ))}
          
          {validChoices.length === 0 && !isProcessing && (
              <button 
                onClick={handleRestart}
                className="w-full py-4 px-6 rounded-xl font-bold bg-yellow-600 text-black flex items-center justify-center space-x-2"
              >
                  <span>Начать заново</span>
              </button>
          )}
        </div>
      </div>

    </div>
  );
};

export default App;