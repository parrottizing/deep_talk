import React from 'react';
import { Heart, X } from 'lucide-react';
import { motion } from 'framer-motion';

interface FavoriteCardProps {
  text: string;
  onRemove: () => void;
}

const FavoriteCard: React.FC<FavoriteCardProps> = ({ text, onRemove }) => {
  return (
    <div className="relative w-full bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden mb-3">
      <div className="flex items-center p-3">
        {/* Favorite indicator */}
        <div className="flex-shrink-0 mr-3">
          <Heart className="h-5 w-5 text-[#D32F2F] fill-[#D32F2F]" />
        </div>
        
        {/* Question text */}
        <div className="flex-grow pr-8">
          <p className="text-sm font-medium text-gray-800">{text}</p>
        </div>
        
        {/* Remove button */}
        <button 
          className="absolute right-2 top-2 text-gray-400 hover:text-[#D32F2F] focus:outline-none transition-colors rounded-full p-1"
          onClick={onRemove}
          aria-label="Remove from favorites"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default FavoriteCard;