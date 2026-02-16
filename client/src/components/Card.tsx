import React, { useState, useEffect } from 'react';
import { HelpCircle, Heart, Share2 } from 'lucide-react';
import { useTelegram } from '@/hooks/useTelegram';

interface CardProps {
  text: string | null;
  isFlipped: boolean;
  onFlip: () => void;
  onShare: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

const Card: React.FC<CardProps> = ({ 
  text, 
  isFlipped, 
  onFlip, 
  onShare, 
  isFavorite,
  onToggleFavorite
}) => {
  const { hapticFeedback } = useTelegram();
  
  const handleShareClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card flip
    hapticFeedback('medium');
    onShare();
  };
  
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card flip
    hapticFeedback(isFavorite ? 'warning' : 'success');
    onToggleFavorite();
  };

  return (
    <div className="card-container flex-grow flex items-center justify-center my-4">
      <div 
        className={`card-inner w-full max-w-sm h-64 relative rounded-xl shadow-lg ${isFlipped ? 'flipped' : ''}`} 
        onClick={onFlip}
      >
        {/* Card Front */}
        <div className="card-front flex items-center justify-center p-6 bg-white rounded-xl w-full h-full border-2 border-[#2AABEE]">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-[#2AABEE] rounded-full text-white">
              <HelpCircle className="h-8 w-8" />
            </div>
            <p className="text-gray-800 font-medium">Tap to reveal a deep question</p>
          </div>
        </div>
        
        {/* Card Back */}
        <div className="card-back p-6 bg-white rounded-xl w-full h-full border-2 border-[#2AABEE] flex flex-col">
          <div className="flex-grow flex items-center justify-center">
            <p className="text-xl font-medium text-center">
              {text}
            </p>
          </div>
          
          {/* Card actions */}
          <div className="flex justify-between mt-4">
            <button 
              className={`${isFavorite ? 'text-[#E91E63]' : 'text-gray-500 hover:text-[#E91E63]'} focus:outline-none transition-colors`}
              onClick={handleFavoriteClick}
            >
              <Heart className={`h-5 w-5 ${isFavorite ? 'fill-[#E91E63]' : ''}`} />
            </button>
            <button 
              className="text-gray-500 hover:text-[#2AABEE] focus:outline-none transition-colors"
              onClick={handleShareClick}
            >
              <Share2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
