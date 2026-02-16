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
import ErrorState from '@/components/ErrorState';
import LanguageSelector from '@/components/LanguageSelector';
import { Language, getDefaultLanguage } from '@/lib/languages';

const Main: React.FC = () => {
  const { user } = useTelegram();
  const userId = user?.id || 'anonymous';
  
  // State for the application
  const [activeTab, setActiveTab] = useState<'questions' | 'favorites'>('questions');
  const [questions, setQuestions] = useState<(string | null)[]>([]);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('Couldn\'t generate a question. Please try again.');
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(getDefaultLanguage());
  
  // Store selected language in localStorage and fetch a new question when language changes
  useEffect(() => {
    localStorage.setItem('selectedLanguage', selectedLanguage.code);
    
    // Fetch a new question when language changes (but not on initial load)
    if (questions.length > 0) {
      drawCardMutation.mutate();
    }
  }, [selectedLanguage]);
  
  // Fetch favorites query
  const favoritesQuery = useQuery<FavoritesResponse>({
    queryKey: ['/api/favorites', userId],
    queryFn: async () => {
      const res = await fetch(`/api/favorites/${userId}`);
      if (!res.ok) {
        throw new Error('Failed to fetch favorites');
      }
      return res.json();
    },
    enabled: !!userId && userId !== 'anonymous',
  });
  
  const favorites: Favorite[] = favoritesQuery.data?.favorites || [];
  const favoriteTexts = favorites.map(fav => fav.text);
  
  // Draw card mutation
  const drawCardMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest('GET', `/api/question?lang=${selectedLanguage.code}`, undefined);
      return res.json();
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
  const fallbackQuestionMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest('GET', `/api/fallback-question?lang=${selectedLanguage.code}`, undefined);
      return res.json();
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
  
  // Toggle favorites mutation (single mutation that handles both add and remove)
  const toggleFavoriteMutation = useMutation({
    mutationFn: async (questionText: string) => {
      try {
        console.log('Toggling favorite for text:', questionText);
        
        // We're using POST for both adding and removing (server handles toggle logic)
        const res = await fetch('/api/favorites', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ userId, questionText })
        });
        
        if (!res.ok) {
          console.error(`Server error: ${res.status} ${res.statusText}`);
          throw new Error(`Failed to toggle favorite: ${res.status}`);
        }
        
        const result = await res.json();
        console.log('Toggle result:', result);
        return result;
      } catch (error) {
        console.error('Error toggling favorite:', error);
        throw error;
      }
    },
    onSuccess: () => {
      // Force refresh the favorites list
      queryClient.invalidateQueries({ queryKey: ['/api/favorites', userId] });
      // Immediately optimistically update the UI by refetching
      favoritesQuery.refetch();
    },
    onError: (error) => {
      console.error('Mutation error:', error);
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
    console.log('Handling toggle favorite for:', questionText);
    // Use the unified toggle mutation for both adding and removing
    toggleFavoriteMutation.mutate(questionText);
  }, [toggleFavoriteMutation]);
  
  // Remove a favorite
  const handleRemoveFavorite = useCallback((questionText: string) => {
    if (!questionText) return;
    console.log('Handling remove favorite for:', questionText);
    // Use the same toggle mutation for removing
    toggleFavoriteMutation.mutate(questionText);
  }, [toggleFavoriteMutation]);
  
  // Get an initial question when the component mounts
  useEffect(() => {
    if (questions.length === 0 && !drawCardMutation.isPending) {
      drawCardMutation.mutate();
    }
  }, [questions.length, drawCardMutation]);

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto">
      <Header />
      
      <div className="flex justify-between items-center px-3 py-2">
        <TabNavigation 
          activeTab={activeTab} 
          onTabChange={setActiveTab} 
        />
        <LanguageSelector
          selectedLanguage={selectedLanguage}
          onLanguageChange={setSelectedLanguage}
        />
      </div>
      
      <main className="flex-grow flex flex-col">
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
              <div className="flex-grow flex flex-col justify-center items-center">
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
                    className="px-4 py-2 bg-[#D32F2F] text-white rounded-lg shadow-sm"
                    onClick={() => setActiveTab('questions')}
                  >
                    Browse Questions
                  </button>
                </div>
              ) : (
                <div className="p-3">
                  {/* Header with count */}
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-100">
                    <h2 className="font-medium text-gray-700">Your Favorite Questions ({favorites.length})</h2>
                  </div>
                  
                  {/* List of favorites */}
                  <div className="overflow-y-auto max-h-[calc(100vh-200px)]">
                    <AnimatePresence>
                      {favorites.map((favorite) => (
                        <motion.div 
                          key={favorite.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.2 }}
                        >
                          <FavoriteCard 
                            text={favorite.text} 
                            onRemove={() => handleRemoveFavorite(favorite.text)}
                          />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Main;
