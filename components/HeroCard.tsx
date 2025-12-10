import React from 'react';
import { Hero } from '../types';
import { User, Phone } from 'lucide-react';

interface HeroCardProps {
  hero: Hero | null;
  className?: string;
}

const HeroCard: React.FC<HeroCardProps> = ({ hero, className }) => {
  if (!hero) return null;

  const isRemote = hero.traits.includes('remote');

  return (
    <div className={`bg-gray-800 border-l-4 border-yellow-500 p-4 shadow-lg flex items-center space-x-4 ${className}`}>
      <div className="relative">
        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gray-600 bg-gray-700">
             {/* Using placeholder image logic, but ready for local assets */}
            <img 
              src={hero.avatar} 
              alt={hero.name} 
              className="w-full h-full object-cover"
              onError={(e) => {
                  // Fallback if local asset missing
                  (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${hero.name}&background=random`;
              }}
            />
        </div>
        {isRemote && (
          <div className="absolute -bottom-1 -right-1 bg-blue-600 rounded-full p-1 border border-white">
            <Phone size={12} className="text-white" />
          </div>
        )}
      </div>
      
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-yellow-400">{hero.name}</h3>
        </div>
        <p className="text-xs text-gray-400 leading-tight">{hero.description}</p>
        <div className="mt-1 flex flex-wrap gap-1">
          {hero.traits.map(trait => (
            <span key={trait} className="px-1.5 py-0.5 bg-gray-700 text-[10px] text-gray-300 rounded uppercase tracking-wider">
              {trait}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeroCard;