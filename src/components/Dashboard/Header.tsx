import React from 'react';
import { Eye } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-dark-secondary border-b border-dark px-3 md:px-6 py-2 shadow-medium">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 md:gap-3">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-orange-600 to-orange-700 rounded-xl flex items-center justify-center shadow-lg">
            <Eye className="w-4 h-4 md:w-5 md:h-5 text-white" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-bold text-dark-primary">Vision</h1>
            <p className="text-xs text-dark-secondary">Chat de Análises</p>
          </div>
          <div className="sm:hidden">
            <h1 className="text-base font-bold text-dark-primary">Vision</h1>
          </div>
        </div>
      </div>
    </header>
  );
};