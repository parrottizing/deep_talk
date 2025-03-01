import React from 'react';
import { motion } from 'framer-motion';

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
        icon={
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        }
        label="Questions" 
      />
      <TabButton 
        isActive={activeTab === 'favorites'} 
        onClick={() => onTabChange('favorites')}
        icon={
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        }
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
        isActive ? 'text-[#2AABEE]' : 'text-gray-500'
      }`}
      onClick={onClick}
    >
      {icon}
      <span className="mt-1 text-xs font-medium">{label}</span>
      
      {isActive && (
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2AABEE]"
          layoutId="tabIndicator"
          initial={false}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      )}
    </button>
  );
};

export default TabNavigation;