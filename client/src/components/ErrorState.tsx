import React from 'react';

interface ErrorStateProps {
  message: string;
  onUseFallback: () => void;
}

const ErrorState: React.FC<ErrorStateProps> = ({ message, onUseFallback }) => {
  return (
    <div className="bg-red-50 border border-red-100 rounded-lg p-4 mb-4">
      <div className="flex items-center mb-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span className="font-medium text-red-800">Error</span>
      </div>
      <p className="text-sm text-red-700 mb-3">{message}</p>
      <button 
        className="bg-white border border-red-200 text-red-600 px-4 py-2 rounded-md text-sm font-medium shadow-sm hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition-colors"
        onClick={onUseFallback}
      >
        Use Fallback Question
      </button>
    </div>
  );
};

export default ErrorState;