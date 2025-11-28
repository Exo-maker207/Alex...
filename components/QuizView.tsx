
import React, { useState, useEffect, useCallback } from 'react';
import { Question } from '../types';
import { generateQuizQuestions } from '../services/geminiService';
import { RobotIcon, RefreshIcon } from './icons';

interface QuizViewProps {
  subject: string;
  level: string;
  lessonUnit: string;
  lessonContent: string;
  onEndQuiz: (score: number, totalQuestions: number, questions: Question[], userAnswers: (string | null)[]) => void;
  questions: Question[];
  userAnswers: (string | null)[];
  onQuit: () => void;
  onSaveProgress: (questions: Question[], userAnswers: (string | null)[]) => void;
}

const QuizView: React.FC<QuizViewProps> = ({ subject, level, lessonUnit, lessonContent, onEndQuiz, questions: initialQuestions, userAnswers: initialAnswers, onQuit, onSaveProgress }) => {
  const [generatedQuestions, setGeneratedQuestions] = useState<Question[]>(initialQuestions || []);
  const [isLoading, setIsLoading] = useState(!initialQuestions || initialQuestions.length === 0);
  const [userAnswers, setUserAnswers] = useState<(string | null)[]>(initialAnswers || []);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saved'>('idle');
  const [error, setError] = useState<string | null>(null);

  const fetchQuestions = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const questions = await generateQuizQuestions(subject, level, lessonUnit, lessonContent);
      setGeneratedQuestions(questions);
      setUserAnswers(new Array(questions.length).fill(null));
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred while creating questions.");
    } finally {
      setIsLoading(false);
    }
  }, [subject, level, lessonUnit, lessonContent]);

  useEffect(() => {
    if (!initialQuestions || initialQuestions.length === 0) {
      fetchQuestions();
    } else {
      if (initialAnswers.length !== initialQuestions.length) {
        setUserAnswers(new Array(initialQuestions.length).fill(null));
      }
    }
  }, [fetchQuestions, initialQuestions, initialAnswers]);

  const handleAnswerChange = (questionIndex: number, answer: string) => {
    setUserAnswers(prev => {
      const newAnswers = [...prev];
      newAnswers[questionIndex] = answer;
      return newAnswers;
    });
  };

  const handleSave = () => {
    onSaveProgress(generatedQuestions, userAnswers);
    setSaveStatus('saved');
    setTimeout(() => setSaveStatus('idle'), 2000); // Reset after 2s
  };

  const handleRegenerate = () => {
      if (window.confirm("Are you sure you want to generate new questions? Your current progress on this quiz will be lost.")) {
          fetchQuestions();
      }
  };

  const handleQuit = () => {
      if (window.confirm("Are you sure you want to quit? Your progress for this session will be lost unless you've saved it.")) {
          onQuit();
      }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let score = 0;
    generatedQuestions.forEach((question, index) => {
      if (question.correctAnswer === userAnswers[index]) {
        score++;
      }
    });
    onEndQuiz(score, generatedQuestions.length, generatedQuestions, userAnswers);
  };

  const allQuestionsAnswered = generatedQuestions.length > 0 && userAnswers.length === generatedQuestions.length && userAnswers.every(answer => answer !== null);

  if (isLoading) {
    return (
      <div className="text-center bg-slate-800/80 backdrop-blur-sm p-8 sm:p-10 rounded-xl shadow-2xl animate-fade-in border border-slate-700 flex flex-col items-center justify-center">
        <RobotIcon className="h-16 w-16 text-blue-500 animate-bounce mb-6" />
        <h2 className="text-2xl font-bold text-slate-100 mb-2">Creating Your Quiz</h2>
        <p className="text-slate-400">Your questions (and diagrams!) are being prepared. This may take a moment.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center bg-slate-800/80 backdrop-blur-sm p-8 sm:p-10 rounded-xl shadow-2xl animate-fade-in border border-red-500/50">
        <h2 className="text-2xl font-bold text-red-400 mb-2">Quiz Creation Failed</h2>
        <p className="text-slate-300 mb-8 max-w-md mx-auto">{error}</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={fetchQuestions}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300"
          >
            Try Again
          </button>
          <button
            onClick={onQuit}
            className="w-full sm:w-auto bg-slate-600 hover:bg-slate-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300"
          >
            New Topic
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="bg-slate-800/80 backdrop-blur-sm rounded-xl shadow-2xl w-full border border-slate-700 animate-fade-in">
       <div className="p-4 border-b border-slate-700 bg-slate-900/50 rounded-t-xl flex justify-between items-center">
        <div className="flex-1"></div>
        <h2 className="flex-1 text-center font-semibold text-slate-300 text-lg truncate px-2">
           {lessonUnit}
        </h2>
        <div className="flex-1 flex justify-end items-center space-x-4">
            <button
                onClick={handleRegenerate}
                className="text-slate-400 hover:text-white transition-colors"
                aria-label="Regenerate questions"
                title="Regenerate questions"
            >
                <RefreshIcon className="h-5 w-5" />
            </button>
            <button
                onClick={handleQuit}
                className="text-slate-400 hover:text-white transition-colors text-sm font-semibold"
            >
                Quit
            </button>
        </div>
      </div>
      <div className="p-4 sm:p-6">
        <form onSubmit={handleSubmit} className="space-y-8">
            {generatedQuestions.map((q, index) => (
                <fieldset key={index} className="p-6 bg-slate-800/50 rounded-lg border border-slate-700/50">
                    <legend className="text-lg font-semibold text-slate-100 mb-4 w-full">
                        <span className="text-blue-400 mr-2">Q{index + 1}.</span> {q.questionText}
                    </legend>
                    
                    {q.imageUrl && (
                      <div className="mb-6 flex justify-center">
                        <img 
                          src={q.imageUrl} 
                          alt={`Diagram for question ${index + 1}`} 
                          className="max-h-64 max-w-full rounded-lg shadow-md border border-slate-600"
                          loading="lazy" 
                        />
                      </div>
                    )}

                    <div className="space-y-3">
                        {q.options.map((option) => (
                           <label key={option} className={`flex items-center p-3 rounded-lg border hover:bg-slate-700 transition-colors duration-200 cursor-pointer ${userAnswers[index] === option ? 'bg-blue-500/20 border-blue-500 ring-1 ring-blue-500' : 'border-slate-600 bg-slate-900/70'}`}>
                                <input
                                    type="radio"
                                    name={`question-${index}`}
                                    value={option}
                                    checked={userAnswers[index] === option}
                                    onChange={() => handleAnswerChange(index, option)}
                                    className="sr-only"
                                />
                                <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mr-3 flex items-center justify-center transition-colors duration-200 ${userAnswers[index] === option ? 'border-blue-400' : 'border-slate-500'}`}>
                                    {userAnswers[index] === option && <div className="w-2.5 h-2.5 rounded-full bg-blue-400"></div>}
                                </div>
                                <span className="text-slate-200">{option}</span>
                            </label>
                        ))}
                    </div>
                </fieldset>
            ))}
            <div className="pt-4 flex flex-col sm:flex-row gap-3">
                 <button
                    type="button"
                    onClick={handleSave}
                    className="w-full sm:w-auto bg-slate-600 hover:bg-slate-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300"
                >
                    {saveStatus === 'saved' ? 'Saved!' : 'Save Progress'}
                </button>
                <button
                    type="submit"
                    disabled={!allQuestionsAnswered}
                    className="w-full sm:flex-grow bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 duration-300 shadow-md disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed disabled:transform-none"
                >
                    Submit Quiz
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};

export default QuizView;
