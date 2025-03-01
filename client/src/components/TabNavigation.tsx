import React from 'react';

interface TabNavigationProps {
  activeTab: 'questions' | 'favorites';
  onTabChange: (tab: 'questions' | 'favorites') => void;
}

const TabNavigation: React.FC<TabNavigationProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="flex border-b">
      <button 
        className={`flex-1 py-3 font-medium ${
          activeTab === 'questions' 
            ? 'text-[#2AABEE] border-b-2 border-[#2AABEE]' 
            : 'text-gray-500'
        }`}
        onClick={() => onTabChange('questions')}
      >
        Questions
      </button>
      <button 
        className={`flex-1 py-3 font-medium ${
          activeTab === 'favorites' 
            ? 'text-[#2AABEE] border-b-2 border-[#2AABEE]' 
            : 'text-gray-500'
        }`}
        onClick={() => onTabChange('favorites')}
      >
        Favorites
      </button>
    </div>
  );
};

export default TabNavigation;
