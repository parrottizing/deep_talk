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
      className="bg-white rounded-xl shadow-md p-6 mb-4 relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      style={{
        backgroundImage: 'radial-gradient(circle at 90% 10%, rgba(42, 171, 238, 0.1), transparent 40%)',
        boxShadow: '0 6px 15px rgba(0, 0, 0, 0.05), 0 4px 6px rgba(0, 0, 0, 0.03)',
        border: '1px solid rgba(42, 171, 238, 0.15)'
      }}
    >
      <p className="text-lg font-medium text-gray-800 mb-4">{text}</p>
      <div className="flex justify-end">
        <button 
          className="text-[#E91E63] transition-colors p-2"
          onClick={onRemove}
        >
          <Heart className="h-5 w-5 fill-[#E91E63]" />
        </button>
      </div>
    </motion.div>
  );
};

export default FavoriteCard;