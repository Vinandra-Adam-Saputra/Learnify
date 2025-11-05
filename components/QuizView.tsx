import React, { useState, useEffect } from 'react';
import type { QuizQuestion, Language } from '../types';
import { Check, X, Repeat, Award } from 'lucide-react';

interface QuizViewProps {
  quiz: QuizQuestion[];
  language: Language;
}

export const QuizView: React.FC<QuizViewProps> = ({ quiz, language }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(string | null)[]>(Array(quiz.length).fill(null));
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (showResults) {
        const finalScore = selectedAnswers.filter((answer, index) => answer === quiz[index].answer).length;
        setScore(finalScore);
    }
  }, [showResults, selectedAnswers, quiz]);


  const handleAnswerSelect = (option: string) => {
    if (showResults) return;
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = option;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < quiz.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers(Array(quiz.length).fill(null));
    setShowResults(false);
    setScore(0);
  };

  if (showResults) {
    const percentage = quiz.length > 0 ? Math.round((score / quiz.length) * 100) : 0;
    const circumference = 58 * 2 * Math.PI;

    return (
      <div>
        <div className="text-center p-6 bg-white dark:bg-gray-800/50 rounded-lg shadow-lg">
          <Award className="w-16 h-16 mx-auto text-yellow-500 mb-4" />
          <h2 className="text-3xl font-bold mb-2">{language === 'id' ? 'Hasil Kuis' : 'Quiz Results'}</h2>
          
          <div className="relative inline-flex items-center justify-center my-6">
            <svg className="w-32 h-32 transform -rotate-90">
                <circle className="text-gray-200 dark:text-gray-700" strokeWidth="8" stroke="currentColor" fill="transparent" r="58" cx="64" cy="64" />
                <circle className="text-primary-600" strokeWidth="8" strokeLinecap="round" stroke="currentColor" fill="transparent" r="58" cx="64" cy="64" style={{ strokeDasharray: circumference, strokeDashoffset: circumference - (percentage / 100) * circumference, transition: 'stroke-dashoffset 1s ease-out' }} />
            </svg>
            <span className="absolute text-3xl font-bold text-gray-800 dark:text-gray-100">{percentage}%</span>
          </div>

          <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
            {language === 'id' ? `Anda menjawab benar ${score} dari ${quiz.length} soal!` : `You got ${score} out of ${quiz.length} correct!`}
          </p>

          <button onClick={handleRestart} className="flex items-center justify-center mx-auto px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors">
            <Repeat className="w-5 h-5 mr-2" />
            {language === 'id' ? 'Ulangi Kuis' : 'Restart Quiz'}
          </button>
        </div>

        <div className="mt-8">
            <h3 className="text-xl font-bold mb-4 text-center">{language === 'id' ? 'Tinjau Jawaban Anda' : 'Review Your Answers'}</h3>
            <div className="space-y-4 text-left">
              {quiz.map((q, index) => {
                const userAnswer = selectedAnswers[index];
                const isCorrect = userAnswer === q.answer;
                return (
                  <div key={index} className={`p-4 rounded-lg border ${isCorrect ? 'bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-700' : 'bg-red-50 dark:bg-red-900/20 border-red-300 dark:border-red-700'}`}>
                    <p className="font-semibold text-gray-800 dark:text-gray-200">{index + 1}. {q.question}</p>
                    <p className={`mt-2 text-sm font-medium flex items-center ${isCorrect ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
                      {isCorrect ? <Check className="inline-block w-4 h-4 mr-2 flex-shrink-0" /> : <X className="inline-block w-4 h-4 mr-2 flex-shrink-0" />}
                      {language === 'id' ? 'Jawaban Anda: ' : 'Your answer: '} {userAnswer || <span className="italic opacity-70">{language === 'id' ? 'Tidak dijawab' : 'Not answered'}</span>}
                    </p>
                    {!isCorrect && (
                      <p className="mt-1 text-sm text-green-700 dark:text-green-300 font-medium flex items-center">
                         <Check className="inline-block w-4 h-4 mr-2 text-green-500 flex-shrink-0" />
                        {language === 'id' ? 'Jawaban yang benar: ' : 'Correct answer: '} {q.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
        </div>
      </div>
    );
  }

  const currentQuestion = quiz[currentQuestionIndex];
  const selectedAnswer = selectedAnswers[currentQuestionIndex];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">{language === 'id' ? 'Kuis Interaktif' : 'Interactive Quiz'}</h2>
      <div className="p-6 bg-gray-50 dark:bg-gray-800/50 rounded-lg shadow-inner">
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-6">
            <div className="bg-primary-600 h-2 rounded-full transition-all duration-500" style={{ width: `${((currentQuestionIndex) / quiz.length) * 100}%` }}></div>
        </div>
        <div className="flex justify-between items-center mb-4">
          <p className="text-lg font-semibold text-gray-800 dark:text-gray-200">
            {language === 'id' ? `Soal ${currentQuestionIndex + 1} dari ${quiz.length}` : `Question ${currentQuestionIndex + 1} of ${quiz.length}`}
          </p>
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
            currentQuestion.difficulty === 'basic' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
            currentQuestion.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
          }`}>
            {currentQuestion.difficulty}
          </span>
        </div>
        <h3 className="text-xl mb-6 text-gray-900 dark:text-gray-100">{currentQuestion.question}</h3>
        <div className="space-y-3">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer === option;
            const isCorrect = currentQuestion.answer === option;
            
            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(option)}
                disabled={!!selectedAnswer}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 flex items-center justify-between font-medium ${
                  !selectedAnswer 
                    ? 'bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20'
                    : isCorrect 
                      ? 'bg-green-100 dark:bg-green-900/30 border-green-500 text-green-800 dark:text-green-200' 
                      : isSelected 
                        ? 'bg-red-100 dark:bg-red-900/30 border-red-500 text-red-800 dark:text-red-200'
                        : 'bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 opacity-60 cursor-not-allowed'
                }`}
              >
                <span>{option}</span>
                {selectedAnswer && isCorrect && <Check className="w-5 h-5 text-green-600" />}
                {selectedAnswer && isSelected && !isCorrect && <X className="w-5 h-5 text-red-600" />}
              </button>
            );
          })}
        </div>
        {selectedAnswer && (
          <div className="mt-6 text-center">
            <button
              onClick={handleNext}
              className="px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
            >
              {currentQuestionIndex < quiz.length - 1 ? (language === 'id' ? 'Lanjut' : 'Next') : (language === 'id' ? 'Lihat Hasil' : 'Show Results')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};