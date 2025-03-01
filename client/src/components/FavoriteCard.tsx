import React from 'react';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';

interface FavoriteCardProps {
  text: string;
  onRemove: () => void;
}

const FavoriteCard: React.FC<FavoriteCardProps> = ({ text, onRemove }) => {
  return (
    <motion.div 
      className="playing-card relative w-full p-6 mb-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      {/* Card corners */}
      <div className="absolute top-3 left-3 text-[#D32F2F] font-bold">Q</div>
      <div className="absolute bottom-3 right-3 text-[#D32F2F] font-bold rotate-180">Q</div>
      
      {/* Card content */}
      <div className="pt-6">
        <p className="text-lg font-medium text-gray-800">{text}</p>
      </div>
      
      {/* Remove button */}
      <button 
        className="absolute bottom-3 left-3 text-[#D32F2F] focus:outline-none transition-colors"
        onClick={onRemove}
      >
        <Heart className="h-5 w-5 fill-[#D32F2F]" />
      </button>
    </motion.div>
  );
};

export default FavoriteCard;