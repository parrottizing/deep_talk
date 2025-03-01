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

  return (
    <div className="embla overflow-hidden w-full h-full" ref={emblaRef}>
      <div className="embla__container flex h-full">
        {questions.map((question, index) => (
          <div 
            key={index} 
            className="embla__slide flex-[0_0_100%] min-w-0 relative px-4 py-2 h-full"
          >
            <motion.div 
              className="card relative w-full h-full bg-white rounded-xl shadow-lg flex flex-col overflow-hidden"
              initial={{ scale: 0.95, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              style={{
                backgroundImage: 'radial-gradient(circle at 90% 10%, rgba(42, 171, 238, 0.1), transparent 40%)',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.07), 0 6px 10px rgba(0, 0, 0, 0.05)',
                border: '1px solid rgba(42, 171, 238, 0.2)'
              }}
            >
              {/* Card content */}
              <div className="flex-grow flex items-center justify-center p-8">
                <p className="text-xl md:text-2xl font-medium text-center text-gray-800" style={{ lineHeight: 1.5 }}>
                  {question || (isLoading ? "Loading..." : "Swipe for more questions")}
                </p>
              </div>
              
              {/* Card footer */}
              <div className="px-6 py-4 border-t border-gray-100 flex justify-between items-center">
                <div className="flex items-center text-xs text-gray-500">
                  <span>F*ck Small Talk</span>
                </div>
                
                {question && (
                  <button 
                    className={`${favoriteQuestions.includes(question || '') ? 'text-[#E91E63]' : 'text-gray-400'} focus:outline-none transition-colors p-2`}
                    onClick={(e) => handleFavoriteClick(e, question)}
                  >
                    <Heart className={`h-5 w-5 ${favoriteQuestions.includes(question || '') ? 'fill-[#E91E63]' : ''}`} />
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardDeck;