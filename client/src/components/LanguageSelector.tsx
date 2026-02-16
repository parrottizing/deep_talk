import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Check, ChevronDown, Search, X } from 'lucide-react';
import { Language, languages } from '@/lib/languages';

interface LanguageSelectorProps {
  selectedLanguage: Language;
  onLanguageChange: (language: Language) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ 
  selectedLanguage, 
  onLanguageChange 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    } else {
      setSearchQuery('');
    }
  }, [isOpen]);

  // Filter languages based on search query
  const filteredLanguages = languages.filter(language => {
    const query = searchQuery.toLowerCase();
    return (
      language.name.toLowerCase().includes(query) ||
      language.nativeName.toLowerCase().includes(query) ||
      language.code.toLowerCase().includes(query)
    );
  });

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Select language"
      >
        <Globe className="h-3 w-3 text-gray-500" />
        <span>{selectedLanguage.nativeName}</span>
        <ChevronDown className="h-3 w-3 text-gray-500" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute z-20 right-0 mt-2 py-1 w-48 max-h-72 overflow-y-auto bg-white rounded-lg shadow-lg border border-gray-100"
          >
            <div className="sticky top-0 bg-white border-b border-gray-100 px-3 py-2 z-10">
              <div className="text-xs font-medium text-gray-500 mb-2">
                Select Language
              </div>
              <div className="relative">
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-full text-sm px-2 py-1 pr-7 border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-[#D32F2F]"
                />
                {searchQuery ? (
                  <button 
                    className="absolute right-1 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    onClick={() => setSearchQuery('')}
                  >
                    <X className="h-3 w-3" />
                  </button>
                ) : (
                  <Search className="absolute right-1 top-1/2 transform -translate-y-1/2 h-3 w-3 text-gray-400" />
                )}
              </div>
            </div>
            
            <div className="mt-1">
              {filteredLanguages.length === 0 ? (
                <div className="px-3 py-2 text-sm text-gray-500 text-center">
                  No languages found
                </div>
              ) : (
                filteredLanguages.map(language => (
                  <button
                    key={language.code}
                    className={`w-full flex items-center justify-between px-3 py-2 text-sm hover:bg-gray-50 ${
                      selectedLanguage.code === language.code ? 'text-[#D32F2F]' : 'text-gray-700'
                    }`}
                    onClick={() => {
                      onLanguageChange(language);
                      setIsOpen(false);
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="inline-block w-6 text-xs opacity-70">{language.code}</span>
                      <span>{language.nativeName}</span>
                    </div>
                    {selectedLanguage.code === language.code && (
                      <Check className="h-4 w-4" />
                    )}
                  </button>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSelector;