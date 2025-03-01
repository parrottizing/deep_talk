import React, { useState, useEffect, useCallback } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { apiRequest, queryClient, FavoritesResponse, QuestionResponse } from '@/lib/queryClient';
import { useTelegram } from '@/hooks/useTelegram';
import { Favorite } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/Header';
import TabNavigation from '@/components/TabNavigation';
import CardDeck from '@/components/CardDeck';
import FavoriteCard from '@/components/FavoriteCard';
import Footer from '@/components/Footer';
import ErrorState from '@/components/ErrorState';

const Main: React.FC = () => {
  const { user } = useTelegram();
  const userId = user?.id || 'anonymous';
  
  // State for the application
  const [activeTab, setActiveTab] = useState<'questions' | 'favorites'>('questions');
  const [questions, setQuestions] = useState<(string | null)[]>(['']);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('Couldn\'t generate a question. Please try again.');
  
  // Fetch favorites query
  const favoritesQuery = useQuery({
    queryKey: ['/api/favorites', userId],
    enabled: !!userId && userId !== 'anonymous',
  });
  
  useEffect(() => {
    console.log('Favorites query data:', favoritesQuery.data);
  }, [favoritesQuery.data]);
  
  const favorites: Favorite[] = favoritesQuery.data?.favorites || [];
  const favoriteTexts = favorites.map(fav => fav.text);
  
  // Draw card mutation
  const drawCardMutation = useMutation<QuestionResponse>({
    mutationFn: async () => {
      const res = await apiRequest('GET', '/api/question', undefined);
      return res.json() as Promise<QuestionResponse>;
    },
    onSuccess: (data) => {
      setQuestions(prevQuestions => [...prevQuestions, data.question]);
      setHasError(false);
    },
    onError: (error) => {
      console.error('Error drawing card:', error);
      setHasError(true);
      setErrorMessage('Failed to generate a question. Please try again or use a fallback.');
    }
  });
  
  // Fallback question mutation
  const fallbackQuestionMutation = useMutation<QuestionResponse>({
    mutationFn: async () => {
      const res = await apiRequest('GET', '/api/fallback-question', undefined);
      return res.json() as Promise<QuestionResponse>;
    },
    onSuccess: (data) => {
      setQuestions(prevQuestions => [...prevQuestions, data.question]);
      setHasError(false);
    },
    onError: (error) => {
      console.error('Error getting fallback question:', error);
      setErrorMessage('Could not load fallback questions. Please try again later.');
    }
  });
  
  // Add to favorites mutation
  const addFavoriteMutation = useMutation({
    mutationFn: async (questionText: string) => {
      const res = await apiRequest('POST', '/api/favorites', { userId, questionText });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/favorites', userId] });
    },
    onError: (error) => {
      console.error('Error adding favorite:', error);
    }
  });
  
  // Remove from favorites mutation
  const removeFavoriteMutation = useMutation({
    mutationFn: async (questionText: string) => {
      const res = await apiRequest('DELETE', '/api/favorites', { userId, questionText });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/favorites', userId] });
    },
    onError: (error) => {
      console.error('Error removing favorite:', error);
    }
  });
  
  // Handle using a fallback question
  const handleUseFallback = () => {
    fallbackQuestionMutation.mutate();
  };
  
  // Handle swiping to get a new question
  const handleSwipe = useCallback(() => {
    if (!drawCardMutation.isPending) {
      drawCardMutation.mutate();
    }
  }, [drawCardMutation]);
  
  // Handle toggling a favorite
  const handleToggleFavorite = useCallback((questionText: string) => {
    if (!questionText) return;
    
    const isFavorite = favoriteTexts.includes(questionText);
    
    if (isFavorite) {
      removeFavoriteMutation.mutate(questionText);
    } else {
      addFavoriteMutation.mutate(questionText);
    }
  }, [favoriteTexts, addFavoriteMutation, removeFavoriteMutation]);
  
  // Get an initial question when the component mounts
  useEffect(() => {
    if (questions.length <= 1 && !drawCardMutation.isPending) {
      drawCardMutation.mutate();
    }
  }, [questions, drawCardMutation]);

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-gradient-to-b from-white to-gray-50">
      <Header />
      
      <TabNavigation 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />
      
      <main className="flex-grow flex flex-col p-4">
        <AnimatePresence mode="wait">
          {activeTab === 'questions' && (
            <motion.div 
              className="flex-grow flex flex-col"
              key="questions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex-grow flex flex-col justify-center">
                <CardDeck 
                  questions={questions}
                  isLoading={drawCardMutation.isPending}
                  onSwipe={handleSwipe}
                  onToggleFavorite={handleToggleFavorite}
                  favoriteQuestions={favoriteTexts}
                />
              </div>
              
              {hasError && (
                <ErrorState 
                  message={errorMessage}
                  onUseFallback={handleUseFallback}
                />
              )}
              
              <div className="text-center text-sm text-gray-500 mt-4">
                <p>Swipe to see more questions</p>
              </div>
            </motion.div>
          )}
          
          {activeTab === 'favorites' && (
            <motion.div 
              className="flex-grow"
              key="favorites"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {favorites.length === 0 ? (
                <div className="flex-grow flex flex-col items-center justify-center text-center p-6">
                  <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-gray-100 rounded-full text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-medium text-gray-700 mb-2">No favorites yet</h3>
                  <p className="text-gray-500 mb-4">Tap the heart icon on questions you love</p>
                  <button 
                    className="px-4 py-2 bg-[#2AABEE] text-white rounded-lg shadow-sm"
                    onClick={() => setActiveTab('questions')}
                  >
                    Browse Questions
                  </button>
                </div>
              ) : (
                <div className="space-y-3 py-4">
                  <AnimatePresence>
                    {favorites.map((favorite) => (
                      <motion.div 
                        key={favorite.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                      >
                        <FavoriteCard 
                          text={favorite.text} 
                          onRemove={() => removeFavoriteMutation.mutate(favorite.text)}
                        />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
      <Footer />
    </div>
  );
};

export default Main;
