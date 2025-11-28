import React from 'react';
import { RobotIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-950/70 backdrop-blur-lg border-b border-slate-700/80 sticky top-0 z-50 w-full">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center">
        <RobotIcon className="h-8 w-8 text-blue-500 mr-3" />
        <h1 className="text-2xl font-bold text-slate-100 tracking-tight">ALEX</h1>
      </div>
    </header>
  );
};

export default Header;