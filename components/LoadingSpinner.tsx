import React from 'react';
import { RobotIcon } from './icons';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex items-start gap-3">
        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white">
          <RobotIcon className="h-6 w-6" />
        </div>
        <div className="max-w-md rounded-xl px-4 py-3 bg-slate-700 text-slate-200">
            <div className="flex items-center space-x-1 h-5">
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse" style={{animationDelay: '0s'}}></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
            </div>
        </div>
    </div>
  );
};

export default LoadingSpinner;