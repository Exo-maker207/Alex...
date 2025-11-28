import React, { useState } from 'react';
import { Message, Question } from '../types';
import { RobotIcon } from './icons';

interface ChatMessageProps {
  message: Message;
  onOptionSelect: (selectedOption: string, correctAnswer: string) => void;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, onOptionSelect }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleOptionClick = (option: string, question: Question) => {
    if (isAnswered) return;
    setIsAnswered(true);
    setSelectedOption(option);
    onOptionSelect(option, question.correctAnswer);
  };

  const getButtonClass = (option: string, correctAnswer: string) => {
    const baseClasses = "p-3 rounded-lg border text-left transition-all duration-300 w-full";
    if (!isAnswered) {
      return `${baseClasses} bg-slate-800 hover:bg-slate-600 border-slate-600 text-slate-200 cursor-pointer`;
    }
    
    if (option === correctAnswer) {
      return `${baseClasses} bg-green-500/20 border-green-500 text-green-300 font-semibold cursor-not-allowed`;
    }
    if (option === selectedOption && option !== correctAnswer) {
      return `${baseClasses} bg-red-500/20 border-red-500 text-red-400 cursor-not-allowed`;
    }
    
    return `${baseClasses} bg-slate-700 border-slate-600 text-slate-400 cursor-not-allowed`;
  };
  
  const isTutor = message.sender === 'tutor';

  return (
    <div className={`flex items-start gap-3 ${isTutor ? '' : 'justify-end'}`}>
      {isTutor && (
        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white">
          <RobotIcon className="h-6 w-6" />
        </div>
      )}
      <div className={`max-w-md rounded-xl px-4 py-3 ${isTutor ? 'bg-slate-700 text-slate-200' : 'bg-blue-600 text-white'}`}>
        {message.text && <p>{message.text}</p>}
        {message.isQuestion && message.questionData && (
          <div>
            <p className="font-semibold text-slate-100 mb-4">
              {message.questionNumber && `${message.questionNumber}. `}
              {message.questionData.questionText}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {message.questionData.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleOptionClick(option, message.questionData!)}
                  disabled={isAnswered}
                  className={`${getButtonClass(option, message.questionData!.correctAnswer)}`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;