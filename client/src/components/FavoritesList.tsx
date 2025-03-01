import React from 'react';
import { Heart, Share2 } from 'lucide-react';
import { Favorite } from '@/lib/types';

interface FavoritesListProps {
  favorites: Favorite[];
  onRemoveFavorite: (text: string) => void;
  onShareFavorite: (text: string) => void;
  isEmpty: boolean;
  onSwitchToQuestions: () => void;
}

const FavoritesList: React.FC<FavoritesListProps> = ({ 
  favorites, 
  onRemoveFavorite, 
  onShareFavorite,
  isEmpty,
  onSwitchToQuestions
}) => {
  if (isEmpty) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center text-center p-6">
        <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-gray-200 rounded-full text-gray-500">
          <Heart className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-medium text-gray-700 mb-2">No favorites yet</h3>
        <p className="text-gray-500 mb-4">Your favorite questions will appear here</p>
        <button 
          className="text-[#2AABEE] hover:underline"
          onClick={onSwitchToQuestions}
        >
          Go back to questions
        </button>
      </div>
    );
  }
  
  return (
    <div className="space-y-4 py-4">
      {favorites.map((favorite) => (
        <div key={favorite.id} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <p className="text-lg font-medium mb-3">{favorite.text}</p>
          <div className="flex justify-between">
            <button 
              className="text-[#E91E63] hover:text-gray-500 focus:outline-none transition-colors"
              onClick={() => onRemoveFavorite(favorite.text)}
            >
              <Heart className="h-5 w-5 fill-[#E91E63]" />
            </button>
            <button 
              className="text-gray-500 hover:text-[#2AABEE] focus:outline-none transition-colors"
              onClick={() => onShareFavorite(favorite.text)}
            >
              <Share2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FavoritesList;
