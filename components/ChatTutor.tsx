import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage, Language } from '../types';
import { GoogleGenAI } from '@google/genai';
import { Send, User, Bot } from 'lucide-react';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface ChatTutorProps {
  originalContentSummary: string;
  chatHistory: ChatMessage[];
  setChatHistory: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  language: Language;
}

// Function to render markdown-like text to HTML
const renderMarkdown = (text: string): string => {
  return text
    // Bold: **text** or __text__
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/__(.+?)__/g, '<strong>$1</strong>')
    // Italic: *text* or _text_ (but not ** which is already handled)
    .replace(/(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)/g, '<em>$1</em>')
    .replace(/(?<!_)_(?!_)(.+?)(?<!_)_(?!_)/g, '<em>$1</em>')
    // Code: `code`
    .replace(/`(.+?)`/g, '<code class="bg-gray-200 dark:bg-gray-600 px-1 py-0.5 rounded text-sm">$1</code>')
    // Line breaks
    .replace(/\n/g, '<br />');
};

export const ChatTutor: React.FC<ChatTutorProps> = ({ originalContentSummary, chatHistory, setChatHistory, language }) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  
  const systemInstruction = language === 'id'
    ? `Kamu adalah seorang tutor AI yang ramah dan membantu. Tugasmu adalah menjawab pertanyaan berdasarkan ringkasan materi berikut. Jangan menjawab pertanyaan yang tidak berhubungan dengan materi. Ringkasan materi: "${originalContentSummary}"`
    : `You are a friendly and helpful AI tutor. Your task is to answer questions based on the following material summary. Do not answer questions that are not related to the material. Material summary: "${originalContentSummary}"`;

  useEffect(() => {
    chatContainerRef.current?.scrollTo(0, chatContainerRef.current.scrollHeight);
  }, [chatHistory]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setChatHistory(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
        const chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: { systemInstruction },
        });

        const responseStream = await chat.sendMessageStream({ message: input });

        let modelResponseText = '';
        setChatHistory(prev => [...prev, { role: 'model', text: '' }]);
        
        for await (const chunk of responseStream) {
            modelResponseText += chunk.text;
            setChatHistory(prev => {
                const newHistory = [...prev];
                newHistory[newHistory.length - 1] = { role: 'model', text: modelResponseText };
                return newHistory;
            });
        }
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage = language === 'id' 
        ? 'Maaf, terjadi kesalahan saat menghubungi tutor AI.' 
        : 'Sorry, an error occurred while contacting the AI tutor.';
      setChatHistory(prev => [...prev, { role: 'model', text: errorMessage }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-18rem)] sm:max-h-[calc(100vh-20rem)]">
      <h2 className="text-2xl font-bold mb-4 border-b pb-2">{language === 'id' ? 'Tutor AI' : 'AI Tutor'}</h2>
      <div ref={chatContainerRef} className="flex-grow overflow-y-auto space-y-6 mb-4">
        {chatHistory.length === 0 && (
          <div className="flex items-center justify-center h-full text-center">
            <div className="max-w-md">
              <Bot className="w-16 h-16 mx-auto mb-4 text-primary-500" />
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {language === 'id' ? 'Halo! Ada yang bisa saya bantu?' : 'Hello! How can I help you?'}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {language === 'id' 
                  ? 'Tanyakan apa saja tentang materi yang telah Anda pelajari.' 
                  : 'Ask me anything about the material you\'ve learned.'}
              </p>
            </div>
          </div>
        )}
        {chatHistory.map((msg, index) => (
          <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'model' && (
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center text-white">
                <Bot size={22} />
              </div>
            )}
            <div className={`max-w-[75%] p-4 rounded-2xl shadow-md ${
              msg.role === 'user' 
                ? 'bg-primary-600 text-white rounded-br-lg' 
                : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-lg'
            }`}>
              <div 
                className="text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.text) }}
              />
            </div>
            {msg.role === 'user' && (
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center text-gray-600 dark:text-gray-300">
                <User size={22} />
              </div>
            )}
          </div>
        ))}
        {isLoading && (
            <div className="flex items-start gap-3 justify-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center text-white">
                  <Bot size={22} />
                </div>
                <div className="max-w-md p-4 rounded-2xl bg-gray-100 dark:bg-gray-700 rounded-bl-lg shadow-md">
                    <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-75"></div>
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-150"></div>
                    </div>
                </div>
            </div>
        )}
      </div>
      <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="relative max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder={language === 'id' ? 'Ketik pertanyaan Anda...' : 'Type your question...'}
            className="w-full pl-5 pr-14 py-4 bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 rounded-full focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors text-base"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-primary-600 text-white rounded-full hover:bg-primary-700 disabled:bg-primary-300 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};