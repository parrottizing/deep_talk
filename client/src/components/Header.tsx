import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-[#2AABEE] text-white p-4 shadow-sm">
      <h1 className="text-xl font-bold text-center">
        F*ck Small Talk
      </h1>
      <p className="text-sm text-center opacity-80">Deep conversations start here</p>
    </header>
  );
};

export default Header;