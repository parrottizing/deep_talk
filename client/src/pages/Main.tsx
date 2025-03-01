import React, { useState, useEffect } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { queryClient } from '@/lib/queryClient';
import { useTelegram } from '@/hooks/useTelegram';
import { Favorite } from '@/lib/types';
import Header from '@/components/Header';
import TabNavigation from '@/components/TabNavigation';
import Card from '@/components/Card';
import ActionButtons from '@/components/ActionButtons';
import ErrorState from '@/components/ErrorState';
import FavoritesList from '@/components/FavoritesList';
import ShareOverlay from '@/components/ShareOverlay';
import Footer from '@/components/Footer';

const Main: React.FC = () => {
  const { user, shareToChat, hapticFeedback } = useTelegram();
  const userId = user?.id || 'anonymous';
  
  // State for the application
  const [activeTab, setActiveTab] = useState<'questions' | 'favorites'>('questions');
  const [currentQuestion, setCurrentQuestion] = useState<string | null>(null);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [showShareOverlay, setShowShareOverlay] = useState(false);
  const [shareQuestion, setShareQuestion] = useState('');
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('Couldn\'t generate a question. Please try again.');
  
  // Fetch favorites query
  const favoritesQuery = useQuery({
    queryKey: ['/api/favorites', userId],
    enabled: !!userId && userId !== 'anonymous',
  });
  
  const favorites: Favorite[] = favoritesQuery.data?.favorites || [];
  
  // Draw card mutation
  const drawCardMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest('GET', '/api/question', undefined);
      return res.json();
    },
    onSuccess: (data) => {
      setCurrentQuestion(data.question);
      setHasError(false);
      // Flip the card after a short delay
      setTimeout(() => {
        setIsCardFlipped(true);
      }, 300);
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
      const res = await apiRequest('GET', '/api/fallback-question', undefined);
      return res.json();
    },
    onSuccess: (data) => {
      setCurrentQuestion(data.question);
      setHasError(false);
      // Flip the card after a short delay
      setTimeout(() => {
        setIsCardFlipped(true);
      }, 300);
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
      hapticFeedback('success');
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
      hapticFeedback('warning');
    },
    onError: (error) => {
      console.error('Error removing favorite:', error);
    }
  });
  
  // Handle drawing a new card
  const handleDrawCard = () => {
    setIsCardFlipped(false);
    // Short delay to see the card flip back before fetching
    setTimeout(() => {
      drawCardMutation.mutate();
    }, 300);
  };
  
  // Handle using a fallback question
  const handleUseFallback = () => {
    setIsCardFlipped(false);
    // Short delay to see the card flip back before fetching
    setTimeout(() => {
      fallbackQuestionMutation.mutate();
    }, 300);
  };
  
  // Handle toggling a favorite
  const handleToggleFavorite = () => {
    if (!currentQuestion) return;
    
    const isFavorite = favorites.some(fav => fav.text === currentQuestion);
    
    if (isFavorite) {
      removeFavoriteMutation.mutate(currentQuestion);
    } else {
      addFavoriteMutation.mutate(currentQuestion);
    }
  };
  
  // Handle sharing a question
  const handleShare = () => {
    if (!currentQuestion) return;
    setShareQuestion(currentQuestion);
    setShowShareOverlay(true);
  };
  
  // Handle sharing a favorite
  const handleShareFavorite = (text: string) => {
    setShareQuestion(text);
    setShowShareOverlay(true);
  };
  
  // Handle sharing to chat
  const handleShareToChat = () => {
    shareToChat(shareQuestion);
    setShowShareOverlay(false);
  };
  
  // Check if current question is favorited
  const isCurrentQuestionFavorited = !!currentQuestion && 
    favorites.some(fav => fav.text === currentQuestion);
  
  // Draw an initial card when the component mounts
  useEffect(() => {
    if (!currentQuestion && !drawCardMutation.isPending) {
      drawCardMutation.mutate();
    }
  }, [currentQuestion, drawCardMutation]);

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-white shadow-lg">
      <Header />
      
      <TabNavigation 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
      />
      
      <main className="flex-grow flex flex-col p-4">
        {activeTab === 'questions' && (
          <div className="flex-grow flex flex-col">
            <Card 
              text={currentQuestion}
              isFlipped={isCardFlipped}
              onFlip={() => setIsCardFlipped(true)}
              onShare={handleShare}
              isFavorite={isCurrentQuestionFavorited}
              onToggleFavorite={handleToggleFavorite}
            />
            
            <ActionButtons 
              isLoading={drawCardMutation.isPending || fallbackQuestionMutation.isPending}
              onDrawCard={handleDrawCard}
            />
            
            {hasError && (
              <ErrorState 
                message={errorMessage}
                onUseFallback={handleUseFallback}
              />
            )}
          </div>
        )}
        
        {activeTab === 'favorites' && (
          <FavoritesList 
            favorites={favorites}
            onRemoveFavorite={(text) => removeFavoriteMutation.mutate(text)}
            onShareFavorite={handleShareFavorite}
            isEmpty={favorites.length === 0}
            onSwitchToQuestions={() => setActiveTab('questions')}
          />
        )}
      </main>
      
      <Footer />
      
      <ShareOverlay 
        isVisible={showShareOverlay}
        question={shareQuestion}
        onShareToChat={handleShareToChat}
        onClose={() => setShowShareOverlay(false)}
      />
    </div>
  );
};

export default Main;
