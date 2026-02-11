import React from 'react';
import { User as UserIcon, MicOff } from 'lucide-react';

interface VideoTileProps {
  isLocal?: boolean;
  name: string;
  isCameraOff?: boolean;
  videoRef?: React.RefObject<HTMLVideoElement>;
}

export const VideoTile: React.FC<VideoTileProps> = ({ isLocal, name, isCameraOff, videoRef }) => {
  return (
    <div className="relative w-full aspect-[3/4] bg-black rounded-lg overflow-hidden border border-ledger-border shadow-lg group">
      {/* Video Element */}
      {!isCameraOff ? (
         isLocal && videoRef ? (
          <video 
            ref={videoRef} 
            autoPlay 
            muted 
            playsInline 
            className="w-full h-full object-cover transform scale-x-[-1]" 
          />
         ) : (
          <img 
            src={`https://picsum.photos/400/600?random=${name}`} 
            alt="Study Partner" 
            className="w-full h-full object-cover opacity-80" 
          />
         )
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-ledger-surface text-ledger-muted">
          <UserIcon className="w-12 h-12 mb-2 opacity-50" />
          <span className="text-xs uppercase tracking-wider">Camera Off</span>
        </div>
      )}

      {/* Overlay Info */}
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
        <div className="flex items-center justify-between">
          <span className="text-white text-sm font-medium truncate shadow-black drop-shadow-md">
            {name} {isLocal && "(You)"}
          </span>
          <div className="bg-red-500/20 p-1.5 rounded-full backdrop-blur-sm border border-red-500/30">
            <MicOff className="w-3 h-3 text-red-400" />
          </div>
        </div>
      </div>
      
      {/* Status Indicator */}
      <div className="absolute top-3 right-3">
         <div className={`w-2 h-2 rounded-full ${isCameraOff ? 'bg-red-500' : 'bg-green-500'} shadow-[0_0_8px_rgba(0,0,0,0.5)]`} />
      </div>
    </div>
  );
};
