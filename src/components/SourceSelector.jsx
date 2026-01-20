import { BookOpen, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { SAMPLE_SOURCES } from '../utils/constants';

export default function SourceSelector({ onSelect }) {
  const [isOpen, setIsOpen] = useState(false);

  const categories = [...new Set(SAMPLE_SOURCES.map(s => s.category))];

  const handleSelect = (source) => {
    onSelect(source.code);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
      >
        <BookOpen className="w-4 h-4 text-primary-600" />
        <span className="font-medium text-gray-700">Nguồn mẫu</span>
        <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown */}
          <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-20 overflow-hidden">
            {categories.map(category => (
              <div key={category}>
                <div className="px-3 py-2 bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  {category}
                </div>
                {SAMPLE_SOURCES
                  .filter(s => s.category === category)
                  .map(source => (
                    <button
                      key={source.id}
                      onClick={() => handleSelect(source)}
                      className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700 transition-colors"
                    >
                      {source.name}
                    </button>
                  ))
                }
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
