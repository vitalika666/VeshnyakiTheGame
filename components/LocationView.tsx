import React from 'react';
import { Scene } from '../types';
import { MapPin } from 'lucide-react';

interface LocationViewProps {
  scene: Scene;
}

const LocationView: React.FC<LocationViewProps> = ({ scene }) => {
  return (
    <div className="relative h-full w-full bg-black">
      <img 
        src={scene.image} 
        alt={scene.locationName}
        className="w-full h-full object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-gray-900" />
      
      <div className="absolute top-4 left-4 flex items-center space-x-2 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
        <MapPin size={16} className="text-yellow-500" />
        <span className="text-sm font-medium text-white tracking-wide uppercase">{scene.locationName}</span>
      </div>
    </div>
  );
};

export default LocationView;