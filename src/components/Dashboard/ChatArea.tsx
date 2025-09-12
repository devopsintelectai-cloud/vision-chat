import React from 'react';
import { ChatMessages } from './ChatMessages';
import { ChatInput } from './ChatInput';
import { FilterSubChat } from './FilterSubChat';
import { useChat } from '../../contexts/ChatContext';
import { Trash2 } from 'lucide-react';

interface ChatAreaProps {
  selectedFilter?: any;
  formData?: Record<string, string>;
  isFilterLoading?: boolean;
  onFilterFormChange?: (key: string, value: string) => void;
  onFilterSendMessage?: () => void;
  onFilterCancel?: () => void;
  canSendFilterMessage?: () => boolean;
}

export const ChatArea: React.FC<ChatAreaProps> = ({
  selectedFilter,
  formData = {},
  isFilterLoading = false,
  onFilterFormChange = () => {},
  onFilterSendMessage = () => {},
  onFilterCancel = () => {},
  canSendFilterMessage = () => false
}) => {
  const { clearMessages } = useChat();

  const handleClearHistory = async () => {
    try {
      // Enviar para o webhook para limpar histórico no banco
      await fetch('https://webhook-flows.intelectai.com.br/webhook/lixeiro-Vision', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'clear_history' })
      });
      
      // Limpar mensagens localmente
      clearMessages();
    } catch (error) {
      console.error('Erro ao limpar histórico:', error);
    }
  };

  return (
    <div className="h-full flex flex-col bg-dark-secondary border-r border-dark">
      <div className="px-3 md:px-5 py-2 md:py-3 border-b border-dark bg-dark-tertiary shadow-medium flex-shrink-0">
        <div className="flex items-center justify-between">
           <div>
             <h2 className="text-sm md:text-base font-semibold text-dark-primary">Conversa</h2>
             <p className="text-xs text-dark-secondary mt-0.5 hidden sm:block">Faça suas perguntas e obtenha insights</p>
           </div>
          <button
             onClick={handleClearHistory}
             className="p-1.5 md:p-2 text-dark-secondary hover:text-red-400 hover:bg-red-900/20 rounded-xl transition-all duration-300 group hover:shadow-lg"
             title="Limpar histórico"
           >
            <Trash2 className="w-3.5 h-3.5 md:w-4 md:h-4 group-hover:scale-110 transition-all duration-300" />
          </button>
        </div>
      </div>
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-shrink-0">
          <FilterSubChat
            selectedFilter={selectedFilter}
            formData={formData}
            isLoading={isFilterLoading}
            onFormChange={onFilterFormChange}
            onSendMessage={onFilterSendMessage}
            onCancel={onFilterCancel}
            canSendMessage={canSendFilterMessage}
          />
        </div>
        <div className="flex-1 min-h-0">
          <ChatMessages />
        </div>
        <div className="border-t border-dark p-2 md:p-4 bg-dark-tertiary shadow-inner flex-shrink-0">
          <ChatInput />
        </div>
      </div>
    </div>
  );
};