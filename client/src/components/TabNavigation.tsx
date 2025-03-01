import React from 'react';
import { motion } from 'framer-motion';
import { Shuffle, Heart } from 'lucide-react';

interface TabNavigationProps {
  activeTab: 'questions' | 'favorites';
  onTabChange: (tab: 'questions' | 'favorites') => void;
}

const TabNavigation: React.FC<TabNavigationProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="flex border-b border-gray-200 bg-white">
      <TabButton 
        isActive={activeTab === 'questions'} 
        onClick={() => onTabChange('questions')}
        icon={<Shuffle className="h-5 w-5" />}
        label="Cards" 
      />
      <TabButton 
        isActive={activeTab === 'favorites'} 
        onClick={() => onTabChange('favorites')}
        icon={<Heart className="h-5 w-5" />}
        label="Favorites" 
      />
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
      className={`flex-1 py-3 flex flex-col items-center justify-center relative ${
        isActive ? 'text-[#D32F2F]' : 'text-gray-500'
      }`}
      onClick={onClick}
    >
      {icon}
      <span className="mt-1 text-xs font-medium">{label}</span>
      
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