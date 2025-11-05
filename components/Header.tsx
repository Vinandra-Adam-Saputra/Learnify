import React from 'react';
import { BrainCircuit } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <BrainCircuit className="h-8 w-8 text-primary-600" />
            <span className="ml-3 text-2xl font-bold text-gray-900 dark:text-white">Learnify</span>
          </div>
        </div>
      </div>
    </header>
  );
};