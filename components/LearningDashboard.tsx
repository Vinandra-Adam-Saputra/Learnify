import React, { useState } from 'react';
import type { LearningMaterial, ChatMessage } from '../types';
import { BookOpen, HelpCircle, MessageSquare, ListChecks, ArrowLeft } from 'lucide-react';
import { LessonCardView } from './LessonCardView';
import { QuizView } from './QuizView';
import { ChatTutor } from './ChatTutor';
import { motion, AnimatePresence } from 'framer-motion';

interface LearningDashboardProps {
  material: LearningMaterial;
  chatHistory: ChatMessage[];
  setChatHistory: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  onReset: () => void;
}

type Tab = 'summary' | 'lessons' | 'quiz' | 'tutor';

export const LearningDashboard: React.FC<LearningDashboardProps> = ({ material, chatHistory, setChatHistory, onReset }) => {
  const [activeTab, setActiveTab] = useState<Tab>('summary');

  const TABS: { id: Tab; icon: React.ElementType; label: string, label_id: string }[] = [
    { id: 'summary', icon: BookOpen, label: 'Summary', label_id: 'Ringkasan' },
    { id: 'lessons', icon: ListChecks, label: 'Lessons', label_id: 'Pelajaran' },
    { id: 'quiz', icon: HelpCircle, label: 'Quiz', label_id: 'Kuis' },
    { id: 'tutor', icon: MessageSquare, label: 'AI Tutor', label_id: 'Tutor AI' },
  ];
  
  const getLabel = (tab: {id: Tab; icon: React.ElementType; label: string, label_id: string}) => {
      return material.language === 'id' ? tab.label_id : tab.label;
  }

  const tabContent = () => {
    switch (activeTab) {
      case 'summary':
        return (
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <h2 className="text-2xl font-bold border-b pb-2 mb-4">{material.language === 'id' ? 'Ringkasan Materi' : 'Content Summary'}</h2>
            <p>{material.summary}</p>
          </div>
        );
      case 'lessons':
        return <LessonCardView lessons={material.lessons} language={material.language} />;
      case 'quiz':
        return <QuizView quiz={material.quiz} language={material.language} />;
      case 'tutor':
        return <ChatTutor originalContentSummary={material.summary} chatHistory={chatHistory} setChatHistory={setChatHistory} language={material.language} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between flex-wrap gap-2">
         <button onClick={onReset} className="flex items-center text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline">
          <ArrowLeft className="w-4 h-4 mr-2" />
          {material.language === 'id' ? 'Mulai Lagi' : 'Start Over'}
        </button>
        <div className="flex items-center space-x-2">
            <span className={`px-3 py-1 text-xs font-semibold rounded-full ${material.language === 'id' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'}`}>
                {material.language === 'id' ? 'Indonesian' : 'English'}
            </span>
        </div>
      </div>
      <div className="flex flex-col md:flex-row flex-grow overflow-hidden">
        {/* Navigation - Grid 2x2 on Mobile, Vertical on Desktop */}
        <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-gray-200 dark:border-gray-700 p-3 md:p-4">
          <nav className="grid grid-cols-2 gap-2 md:flex md:flex-col md:space-y-2">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col md:flex-row items-center justify-center md:justify-start text-center md:text-left px-3 py-3 md:py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-200 font-semibold'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/50'
                }`}
              >
                <tab.icon className="w-5 h-5 mb-1 md:mb-0 md:mr-3 flex-shrink-0" />
                <span className="text-xs md:text-sm truncate">{getLabel(tab)}</span>
              </button>
            ))}
          </nav>
        </div>
        <div className="flex-grow p-4 sm:p-6 overflow-y-auto">
           <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              {tabContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};