
import React, { useState } from 'react';
import { Question } from '../types';
import { exportQuestionsToDocx } from '../services/exportService';
import { DownloadIcon } from './icons';


interface ResultsViewProps {
  score: number;
  total: number;
  feedback: string;
  questions: Question[];
  userAnswers: (string | null)[];
  lessonUnit: string;
  onRetakeQuiz: () => void;
  onNewQuizSameTopic: () => void;
  onStartNewTopic: () => void;
  onSaveResults: () => void;
}

const ResultsView: React.FC<ResultsViewProps> = ({
  score,
  total,
  feedback,
  questions,
  userAnswers,
  lessonUnit,
  onRetakeQuiz,
  onNewQuizSameTopic,
  onStartNewTopic,
  onSaveResults,
}) => {
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saved'>('idle');

  const getOptionClass = (option: string, question: Question, userAnswer: string | null) => {
    const isCorrectAnswer = option === question.correctAnswer;
    const isSelectedAnswer = option === userAnswer;

    if (isCorrectAnswer) {
      return 'bg-green-500/20 border-green-500 text-slate-100 ring-1 ring-green-500';
    }
    if (isSelectedAnswer && !isCorrectAnswer) {
      return 'bg-red-500/20 border-red-500 text-slate-100 ring-1 ring-red-500';
    }
    return 'border-slate-600 bg-slate-900/70 text-slate-400';
  };

  const handleSave = () => {
    onSaveResults();
    setSaveStatus('saved');
    setTimeout(() => setSaveStatus('idle'), 2000);
  };

  const handleExport = () => {
    exportQuestionsToDocx(questions, lessonUnit);
  };

  return (
    <div className="bg-slate-800/80 backdrop-blur-sm rounded-xl shadow-2xl w-full border border-slate-700 animate-fade-in">
      <div className="p-6 border-b border-slate-700 bg-slate-900/50 rounded-t-xl text-center">
        <h2 className="text-3xl font-bold text-slate-100 mb-2">Quiz Complete!</h2>
        <p className="text-5xl font-bold text-blue-400">
          {score} <span className="text-2xl text-slate-400">/ {total}</span>
        </p>
        <p className="text-lg text-slate-300 mt-4 max-w-md mx-auto">
          {feedback}
        </p>
      </div>

      <div className="p-4 sm:p-6">
        <h3 className="text-xl font-bold text-slate-200 mb-4">Review Your Answers</h3>
        <div className="space-y-8">
            {questions.map((q, index) => (
                <div key={index} className="p-6 bg-slate-800/50 rounded-lg border border-slate-700/50">
                    <p className="text-lg font-semibold text-slate-100 mb-4">
                        Question {index + 1}: {q.questionText}
                    </p>
                    {q.imageUrl && (
                      <div className="mb-6 flex justify-center">
                        <img 
                          src={q.imageUrl} 
                          alt={`Diagram for question ${index + 1}`} 
                          className="max-h-64 max-w-full rounded-lg shadow-md border border-slate-600"
                        />
                      </div>
                    )}
                    <div className="space-y-3">
                        {q.options.map((option) => (
                           <div key={option} className={`flex items-center p-3 rounded-lg border transition-colors duration-200 ${getOptionClass(option, q, userAnswers[index])}`}>
                                <span className="text-slate-200">{option}</span>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
      </div>
      
      <div className="p-4 border-t border-slate-700 bg-slate-900/50 rounded-b-xl">
        <div className="flex flex-col sm:flex-row gap-3 justify-center flex-wrap items-center">
            <button
                onClick={handleSave}
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105 duration-300 shadow-md"
            >
                {saveStatus === 'saved' ? 'Results Saved!' : 'Save Results'}
            </button>
            <button
                onClick={handleExport}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105 duration-300 shadow-md"
            >
                <DownloadIcon className="h-5 w-5" />
                Export to Word
            </button>
            <button
                onClick={onRetakeQuiz}
                className="bg-slate-600 hover:bg-slate-700 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105 duration-300 shadow-md"
            >
                Retake Quiz
            </button>
            <button
                onClick={onNewQuizSameTopic}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105 duration-300 shadow-md"
            >
                New Quiz (Same Topic)
            </button>
            <button
                onClick={onStartNewTopic}
                className="border border-slate-600 hover:bg-slate-700 text-slate-300 font-bold py-3 px-6 rounded-lg transition-all duration-300"
            >
                New Topic
            </button>
        </div>
      </div>
    </div>
  );
};

export default ResultsView;
