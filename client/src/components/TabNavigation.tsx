import React from 'react';
import { motion } from 'framer-motion';
import { Shuffle, Heart } from 'lucide-react';

interface TabNavigationProps {
  activeTab: 'questions' | 'favorites';
  onTabChange: (tab: 'questions' | 'favorites') => void;
}

const TabNavigation: React.FC<TabNavigationProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="flex justify-center shadow-sm bg-white sticky top-0 z-10">
      <div className="flex w-full max-w-md">
        <TabButton 
          isActive={activeTab === 'questions'} 
          onClick={() => onTabChange('questions')}
          icon={<Shuffle className="h-4 w-4" />}
          label="Cards" 
        />
        <TabButton 
          isActive={activeTab === 'favorites'} 
          onClick={() => onTabChange('favorites')}
          icon={<Heart className="h-4 w-4" />}
          label="Favorites" 
        />
      </div>
    </div>
  );
};

interface TabButtonProps {
  isActive: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

const TabButton: React.FC<TabButtonProps> = ({ isActive, onClick, icon, label }) => {
  return (
    <button
      className={`flex-1 py-3 flex items-center justify-center gap-2 relative transition-colors ${
        isActive ? 'text-[#D32F2F]' : 'text-gray-500 hover:text-gray-700'
      }`}
      onClick={onClick}
    >
      {icon}
      <span className="text-xs font-medium">{label}</span>
      
      {isActive && (
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D32F2F]"
          layoutId="tabIndicator"
          initial={false}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      )}
    </button>
  );
};

export default TabNavigation;