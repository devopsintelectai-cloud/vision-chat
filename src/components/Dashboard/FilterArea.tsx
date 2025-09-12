import React, { useState } from 'react';
import { useChat } from '../../contexts/ChatContext';
import { sendChatMessage } from '../../services/api';
import { Filter, Users, UserCheck, Calendar, Clock, User, Phone, Hash, ChevronDown, ChevronRight, Send } from 'lucide-react';

interface FilterOption {
  id: string;
  label: string;
  message: string;
  requiresData?: boolean;
  dataFields?: Array<{
    key: string;
    label: string;
    type: 'text' | 'select';
    options?: string[];
    required?: boolean;
  }>;
}

interface FilterCategory {
  id: string;
  label: string;
  icon: React.ReactNode;
  subcategories: Array<{
    id: string;
    label: string;
    options: FilterOption[];
  }>;
}

const FILTER_CATEGORIES: FilterCategory[] = [
  {
    id: 'vendedor',
    label: 'Análise por Vendedor',
    icon: <UserCheck className="w-4 h-4" />,
    subcategories: [
      {
        id: 'vendedor_options',
        label: '',
        options: [
          {
            id: 'vendedor_geral_semanal',
            label: 'Semanal',
            message: 'Gerar análise semanal de todos os vendedores'
          },
          {
            id: 'vendedor_geral_mensal',
            label: 'Mensal',
            message: 'Gerar análise mensal de todos os vendedores'
          },
          {
            id: 'vendedor_geral_anual',
            label: 'Anual',
            message: 'Gerar análise anual de todos os vendedores'
          }
        ]
      }
    ]
  },
  {
    id: 'cliente',
    label: 'Análise por Cliente',
    icon: <Users className="w-4 h-4" />,
    subcategories: [
      {
        id: 'cliente_options',
        label: '',
        options: [
          {
            id: 'cliente_geral_semanal',
            label: 'Semanal',
            message: 'Gerar análise semanal de todos os clientes'
          },
          {
            id: 'cliente_geral_mensal',
            label: 'Mensal',
            message: 'Gerar análise mensal de todos os clientes'
          },
          {
            id: 'cliente_geral_anual',
            label: 'Anual',
            message: 'Gerar análise anual de todos os clientes'
          }
        ]
      }
    ]
  }
];

interface FilterAreaProps {
  onFilterSelect: (filter: FilterOption | null) => void;
  onLoadingChange: (loading: boolean) => void;
  selectedFilter: FilterOption | null;
  formData: Record<string, string>;
  onFormChange: (key: string, value: string) => void;
}

export const FilterArea: React.FC<FilterAreaProps> = ({
  onFilterSelect,
  onLoadingChange,
  selectedFilter,
  formData,
  onFormChange
}) => {
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);
  const [expandedSubcategories, setExpandedSubcategories] = useState<string[]>([]);
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  
  const { addMessage, removeMessage } = useChat();
  
  // Webhook URL atualizado
  const getWebhook = () => 'https://webhook-flows.intelectai.com.br/webhook/Yan-Coversacional';

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const toggleSubcategory = (subcategoryId: string) => {
    setExpandedSubcategories(prev => 
      prev.includes(subcategoryId) 
        ? prev.filter(id => id !== subcategoryId)
        : [...prev, subcategoryId]
    );
  };

  const handleFilterSelect = (filter: FilterOption) => {
    onFilterSelect(filter);
  };

  return (
    <>
      {/* Mobile toggle button */}
      <div className="md:hidden fixed top-20 right-4 z-50">
        <button
          onClick={() => setIsSidebarExpanded(!isSidebarExpanded)}
          className="bg-orange hover:bg-orange-dark text-white p-2 rounded-full shadow-lg transition-all duration-300"
        >
          <ChevronRight className={`w-5 h-5 transition-transform duration-300 ${
            isSidebarExpanded ? 'rotate-180' : ''
          }`} />
        </button>
      </div>

      {/* Overlay for mobile */}
       {isSidebarExpanded && (
         <div 
           className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
           onClick={() => setIsSidebarExpanded(false)}
         />
       )}

       {/* Sidebar */}
       <div className={`${
         isSidebarExpanded ? 'translate-x-0' : 'translate-x-full'
       } md:translate-x-0 fixed md:relative top-0 right-0 h-full w-64 bg-dark-secondary border-l border-dark flex flex-col shadow-sm transition-transform duration-300 ease-in-out z-40 md:z-auto`}>
        <div className="px-3 py-2 border-b border-dark flex items-center justify-between bg-dark-secondary">
           <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-dark-primary" />
              <div>
                <h2 className="text-sm font-semibold text-dark-primary">Filtros</h2>
                <p className="text-xs text-dark-secondary -mt-0.5">Análises pré-configuradas</p>
              </div>
            </div>
            {/* Close button for mobile */}
            <button
              onClick={() => setIsSidebarExpanded(false)}
              className="md:hidden text-dark-secondary hover:text-dark-primary"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
         </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {FILTER_CATEGORIES.map(category => (
          <div key={category.id} className="bg-dark-tertiary rounded border border-dark shadow-sm">
            <button
              onClick={() => toggleCategory(category.id)}
              className="w-full px-3 py-2 flex items-center justify-between text-left hover:bg-dark-secondary transition-colors rounded"
            >
              <div className="flex items-center gap-2">
                <div className="text-dark-secondary">
                  {category.icon}
                </div>
                <span className="font-medium text-dark-primary text-xs">{category.label}</span>
              </div>
              {expandedCategories.includes(category.id) ? 
                <ChevronDown className="w-4 h-4 text-dark-secondary" /> : 
                <ChevronRight className="w-4 h-4 text-dark-secondary" />
              }
            </button>
            
            {expandedCategories.includes(category.id) && (
              <div className="px-2 pb-2 space-y-1">
                {category.subcategories[0].options.map(option => (
                  <button
                    key={option.id}
                    onClick={() => handleFilterSelect(option)}
                    className={`w-full text-left px-2 py-1 rounded text-xs transition-colors ${
                      selectedFilter?.id === option.id
                        ? 'bg-orange/20 text-orange-light border border-orange/30'
                        : 'bg-dark-secondary hover:bg-dark-tertiary text-dark-secondary border border-dark'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3 h-3" />
                      {option.label}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>


    </div>
    </>
  );
};