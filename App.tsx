import React, { useState, useCallback, useMemo } from 'react';
import type { LearningMaterial, ChatMessage } from './types';
import { generateLearningMaterial } from './services/geminiService';
import { ContentInput } from './components/ContentInput';
import { LearningDashboard } from './components/LearningDashboard';
import { Header } from './components/Header';
import { BrainCircuit, Loader, ServerCrash, BookOpen, MessageSquare, HelpCircle, Zap } from 'lucide-react';

// Configuration: Change bot name here
const BOT_CONFIG = {
  name: 'LearnBot', // Options: 'LearnBot', 'StudyPal', 'BrainBot', 'Buddy', 'Scholar', 'Mentor'
  greeting: {
    id: 'Halo! Saya {name}, rekan belajar Anda. Tanyakan apa saja tentang materi ini.',
    en: 'Hello! I am {name}, your learning partner. Ask me anything about this material.'
  }
};

export const App: React.FC = () => {
  const [learningMaterial, setLearningMaterial] = useState<LearningMaterial | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);

  const handleContentSubmit = useCallback(async (text: string) => {
    if (!text.trim()) {
      setError("Please enter some text to learn from.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setLearningMaterial(null);
    setChatHistory([]);

    try {
      const material = await generateLearningMaterial(text);
      setLearningMaterial(material);
      // Initialize chat with context using configured bot name
      const greetingTemplate = material.language === 'id' ? BOT_CONFIG.greeting.id : BOT_CONFIG.greeting.en;
      const initialModelMessage = greetingTemplate.replace('{name}', BOT_CONFIG.name);
      setChatHistory([{ role: 'model', text: initialModelMessage }]);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const handleReset = useCallback(() => {
    setLearningMaterial(null);
    setIsLoading(false);
    setError(null);
    setChatHistory([]);
  }, []);

  const appContent = useMemo(() => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center text-center text-gray-500 dark:text-gray-400 h-full">
          <div className="relative">
            <Loader className="animate-spin h-16 w-16 text-primary-500" />
            <div className="absolute inset-0 flex items-center justify-center">
              <BrainCircuit className="h-8 w-8 text-primary-600 animate-pulse" />
            </div>
          </div>
          <h2 className="text-2xl font-bold mt-6 text-gray-800 dark:text-gray-200">
            Creating Your Learning Experience...
          </h2>
          <p className="mt-3 text-base max-w-md">
            Learnify is analyzing your content and preparing personalized lessons, flashcards, and quizzes.
          </p>
          <div className="mt-6 flex items-center gap-2 text-sm text-gray-500">
            <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
            <span>This usually takes 10-15 seconds</span>
          </div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center text-center text-red-600 dark:text-red-400 h-full p-4">
          <ServerCrash className="h-16 w-16 mb-4" />
          <h2 className="text-2xl font-bold">Oops! Something Went Wrong</h2>
          <p className="mt-3 max-w-md text-gray-600 dark:text-gray-400">{error}</p>
          <button
            onClick={handleReset}
            className="mt-6 px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-all transform hover:scale-105 shadow-lg"
          >
            Try Again
          </button>
        </div>
      );
    }

    if (learningMaterial) {
      return (
        <LearningDashboard 
          material={learningMaterial} 
          chatHistory={chatHistory} 
          setChatHistory={setChatHistory}
          onReset={handleReset} 
        />
      );
    }
    
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-6">
        <div className="max-w-3xl mx-auto">
          {/* Hero Icon with Gradient */}
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-purple-500 rounded-full blur-xl opacity-30 animate-pulse"></div>
            <BrainCircuit className="relative h-20 w-20 mx-auto text-primary-600 dark:text-primary-400" strokeWidth={1.5} />
          </div>
          
          {/* Main Heading */}
          <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
            Transform Any Content
            <span className="block mt-2 bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
              Into Smart Lessons
            </span>
          </h1>
          
          {/* Subheading */}
          <p className="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Upload documents or paste text, and let AI instantly generate summaries, interactive flashcards, quizzes, and a personal tutor. Learn smarter, not harder.
          </p>

          {/* Features Grid */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="flex flex-col items-center p-4 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200 dark:border-blue-800">
              <BookOpen className="w-8 h-8 text-blue-600 dark:text-blue-400 mb-2" />
              <h3 className="font-semibold text-gray-800 dark:text-gray-200">Smart Summaries</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Get key points instantly</p>
            </div>
            
            <div className="flex flex-col items-center p-4 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200 dark:border-purple-800">
              <HelpCircle className="w-8 h-8 text-purple-600 dark:text-purple-400 mb-2" />
              <h3 className="font-semibold text-gray-800 dark:text-gray-200">Interactive Quiz</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Test your knowledge</p>
            </div>
            
            <div className="flex flex-col items-center p-4 rounded-lg bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border border-green-200 dark:border-green-800">
              <MessageSquare className="w-8 h-8 text-green-600 dark:text-green-400 mb-2" />
              <h3 className="font-semibold text-gray-800 dark:text-gray-200">AI Tutor</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Ask anything, anytime</p>
            </div>
          </div>
        </div>

        {/* Input Section */}
        <div className="w-full max-w-3xl mt-10">
          <ContentInput onSubmit={handleContentSubmit} isLoading={isLoading} />
        </div>
      </div>
    );
  }, [isLoading, error, learningMaterial, handleContentSubmit, handleReset, chatHistory]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900 text-gray-900 dark:text-gray-100 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8 flex items-center justify-center">
        <div className="w-full max-w-7xl bg-white dark:bg-gray-800 rounded-2xl shadow-2xl h-full min-h-[calc(100vh-12rem)] flex flex-col overflow-hidden">
            {appContent}
        </div>
      </main>
    </div>
  );
};

export default App;