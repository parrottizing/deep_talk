import React from 'react';
import { useTelegram } from '@/hooks/useTelegram';
import { MessageSquare } from 'lucide-react';

const Header: React.FC = () => {
  const { user } = useTelegram();
  
  return (
    <header className="flex items-center justify-between p-4 bg-[#2AABEE] text-white">
      <div className="flex items-center">
        <MessageSquare className="w-5 h-5 mr-2" />
        <h1 className="text-xl font-semibold">F*ck Small Talk</h1>
      </div>
      
      <div className="flex items-center">
        {user && (
          <>
            <span className="text-sm mr-2">Hi, {user.first_name}</span>
            <div className="w-8 h-8 rounded-full bg-white/30 flex items-center justify-center overflow-hidden">
              {user.photo_url ? (
                <img 
                  src={user.photo_url} 
                  alt={`${user.first_name}'s profile`} 
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-xs font-medium">
                  {user.first_name.charAt(0)}
                </span>
              )}
            </div>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
