import React from 'react';
import { X } from 'lucide-react';

interface ShareOverlayProps {
  isVisible: boolean;
  question: string;
  onShareToChat: () => void;
  onClose: () => void;
}

const ShareOverlay: React.FC<ShareOverlayProps> = ({ 
  isVisible, 
  question, 
  onShareToChat, 
  onClose 
}) => {
  if (!isVisible) return null;
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10" onClick={onClose}>
      <div className="bg-white rounded-lg p-5 w-11/12 max-w-sm" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium">Share this question</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="h-5 w-5" />
          </button>
        </div>
        <p className="mb-4 text-gray-700">{question}</p>
        <div className="flex flex-col space-y-3">
          <button 
            className="py-2 bg-[#2AABEE] text-white rounded-lg"
            onClick={onShareToChat}
          >
            Share to Chat
          </button>
          <button 
            className="py-2 border border-gray-300 text-gray-700 rounded-lg"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShareOverlay;
