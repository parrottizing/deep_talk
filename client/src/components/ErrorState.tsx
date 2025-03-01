import React from 'react';
import { AlertCircle } from 'lucide-react';

interface ErrorStateProps {
  message: string;
  onUseFallback: () => void;
}

const ErrorState: React.FC<ErrorStateProps> = ({ message, onUseFallback }) => {
  return (
    <div className="mt-4 p-4 bg-red-100 border border-red-300 text-red-700 rounded-lg">
      <div className="flex items-center">
        <AlertCircle className="mr-2 h-4 w-4" />
        <p>{message}</p>
      </div>
      <button 
        className="mt-2 text-sm text-[#2AABEE] hover:underline"
        onClick={onUseFallback}
      >
        Use a fallback question
      </button>
    </div>
  );
};

export default ErrorState;
