import React from 'react';
import type { LessonCard, Language } from '../types';
import { BookText, Lightbulb, Tag } from 'lucide-react';

interface LessonCardViewProps {
  lessons: LessonCard[];
  language: Language;
}

export const LessonCardView: React.FC<LessonCardViewProps> = ({ lessons, language }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 border-b pb-2">{language === 'id' ? 'Kartu Pelajaran' : 'Lesson Cards'}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessons.map((lesson, index) => (
          <div key={index} className="bg-white dark:bg-gray-800/50 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col transform hover:-translate-y-1">
            <div className="border-t-4 border-primary-500" />
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center text-sm font-medium text-primary-600 dark:text-primary-400">
                  <Tag className="w-4 h-4 mr-2" />
                  <span>{lesson.topic}</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{lesson.title}</h3>
              
              <div className="mt-4 space-y-4 text-gray-700 dark:text-gray-300 flex-grow">
                <div className="flex items-start">
                  <BookText className="w-5 h-5 mt-1 mr-3 text-gray-400 flex-shrink-0" />
                  <p className="text-base">{lesson.summary}</p>
                </div>
                <div className="flex items-start">
                  <Lightbulb className="w-5 h-5 mt-1 mr-3 text-yellow-400 flex-shrink-0" />
                  <p className="text-base font-light italic">"{lesson.example}"</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};