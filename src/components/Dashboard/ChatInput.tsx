import React from 'react';
import { Filter } from 'lucide-react';

export const ChatInput: React.FC = () => {
  return (
    <div className="flex items-center justify-center p-4 bg-dark-secondary rounded-2xl border border-dark">
      <div className="flex items-center gap-3 text-dark-secondary">
        <Filter className="w-5 h-5 text-orange" />
        <span className="text-sm font-medium">
          Use os filtros acima para fazer perguntas específicas sobre os dados
        </span>
      </div>
    </div>
  );
};