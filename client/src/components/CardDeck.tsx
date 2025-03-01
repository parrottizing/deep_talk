import React, { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useTelegram } from '@/hooks/useTelegram';

interface CardDeckProps {
  questions: (string | null)[];
  isLoading: boolean;
  onSwipe: () => void;
  onToggleFavorite: (question: string) => void;
  favoriteQuestions: string[];
}

const CardDeck: React.FC<CardDeckProps> = ({ 
  questions, 
  isLoading, 
  onSwipe, 
  onToggleFavorite,
  favoriteQuestions
}) => {
  const { hapticFeedback } = useTelegram();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: 'center',
    containScroll: 'trimSnaps'
  });

  const onScroll = useCallback(() => {
    if (!emblaApi) return;
    // Check if we're at the last slide
    if (emblaApi.selectedScrollSnap() === emblaApi.scrollSnapList().length - 1) {
      onSwipe();
    }
  }, [emblaApi, onSwipe]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('scroll', onScroll);
    return () => {
      emblaApi.off('scroll', onScroll);
    };
  }, [emblaApi, onScroll]);

  const handleFavoriteClick = (e: React.MouseEvent, question: string) => {
    e.stopPropagation();
    if (question) {
      try {
        hapticFeedback(favoriteQuestions.includes(question) ? 'warning' : 'success');
      } catch (error) {
        // Ignore - this is just for haptic feedback which is optional
      }
      onToggleFavorite(question);
    }
  };

  // Filter out empty questions
  const filteredQuestions = questions.filter(q => q !== null && q !== '');

  return (
    <div className="embla overflow-hidden w-full h-full" ref={emblaRef}>
      <div className="embla__container flex h-full">
        {filteredQuestions.map((question, index) => (
          <div 
            key={index} 
            className="embla__slide flex-[0_0_100%] min-w-0 relative px-4 py-2 h-full"
          >
            <motion.div 
              className="playing-card relative w-full h-full bg-white rounded-lg flex flex-col overflow-hidden"
              initial={{ scale: 0.95, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              style={{
                boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)',
                border: '1px solid #e0e0e0',
                backgroundImage: 'radial-gradient(circle at 90% 10%, rgba(255, 255, 255, 1), rgba(252, 252, 252, 0.7) 40%)',
              }}
            >
              {/* Card corners */}
              <div className="absolute top-3 left-3 text-[#D32F2F] font-bold">Q</div>
              <div className="absolute bottom-3 right-3 text-[#D32F2F] font-bold rotate-180">Q</div>
              
              {/* Card content */}
              <div className="flex-grow flex items-center justify-center p-8 pt-12">
                <p className="text-xl md:text-2xl font-medium text-center text-gray-800" style={{ lineHeight: 1.5 }}>
                  {question || (isLoading ? "Loading..." : "")}
                </p>
              </div>
              
              {/* Favorite button */}
              {question && (
                <button 
                  className={`absolute bottom-3 left-3 focus:outline-none transition-colors p-2
                  ${favoriteQuestions.includes(question) ? 'text-[#D32F2F]' : 'text-gray-400'}`}
                  onClick={(e) => handleFavoriteClick(e, question)}
                >
                  <Heart className={`h-5 w-5 ${favoriteQuestions.includes(question) ? 'fill-[#D32F2F]' : ''}`} />
                </button>
              )}
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardDeck;