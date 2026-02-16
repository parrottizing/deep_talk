import React from 'react';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

interface ActionButtonsProps {
  isLoading: boolean;
  onDrawCard: () => void;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({ isLoading, onDrawCard }) => {
  return (
    <div className="mt-4 space-y-3">
      {!isLoading ? (
        <Button
          className="w-full py-6 bg-[#2AABEE] hover:bg-[#229ED9] text-white font-medium rounded-lg transition pulse"
          onClick={onDrawCard}
        >
          Draw a New Card
        </Button>
      ) : (
        <Button
          className="w-full py-6 bg-gray-300 text-gray-600 font-medium rounded-lg flex items-center justify-center"
          disabled
        >
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Thinking...
        </Button>
      )}
    </div>
  );
};

export default ActionButtons;
