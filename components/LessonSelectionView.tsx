
import React, { useState } from 'react';

const SUBJECTS = ["Mathematics", "Social studies(SST)", "English", "French", "Creative arts", "Elementary science and technology(SET)", "Kinyarwanda"];
const LEVELS = ["Primary 1", "Primary 2", "Primary 3", "Primary 4", "Primary 5", "Primary 6"];

interface LessonSelectionViewProps {
    onLessonSelect: (subject: string, level: string) => void;
    isResumeAvailable: boolean;
    onResumeQuiz: () => void;
}

// Fix: Moved SelectionButton outside of the LessonSelectionView component to prevent re-rendering and fix key prop error.
const SelectionButton = ({ label, isSelected, onClick }: { label: string, isSelected: boolean, onClick: () => void }) => (
    <button
        onClick={onClick}
        className={`w-full text-left p-3 rounded-lg border transition-all duration-200 ${
            isSelected
                ? 'bg-blue-500/30 border-blue-500 text-slate-100 font-semibold ring-2 ring-blue-500'
                : 'bg-slate-900 hover:bg-slate-700 border-slate-600 text-slate-300'
        }`}
    >
        {label}
    </button>
);

const LessonSelectionView: React.FC<LessonSelectionViewProps> = ({ onLessonSelect, isResumeAvailable, onResumeQuiz }) => {
    const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
    const [selectedLevel, setSelectedLevel] = useState<string | null>(null);

    const canContinue = selectedSubject && selectedLevel;

    const handleContinue = () => {
        if (canContinue) {
            onLessonSelect(selectedSubject, selectedLevel);
        }
    };

    return (
        <div className="text-center bg-slate-800/80 backdrop-blur-sm p-8 sm:p-10 rounded-xl shadow-2xl animate-fade-in border border-slate-700">
            <h2 className="text-3xl font-bold text-slate-100 mb-2">Create a Quiz</h2>
            <p className="text-slate-400 mb-8 max-w-md mx-auto">
                Select a subject and a primary level to begin.
            </p>
            
            {isResumeAvailable && (
                <div className="mb-8 border border-blue-500/50 bg-blue-500/10 p-4 rounded-lg">
                    <p className="text-slate-200 mb-3">You have a quiz in progress.</p>
                    <button
                        onClick={onResumeQuiz}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 duration-300 shadow-md"
                    >
                        Resume Quiz
                    </button>
                </div>
            )}
            
            <div className="space-y-8">
                <div>
                    <h3 className="text-xl font-semibold text-slate-200 mb-4 text-left">1. Choose a Subject</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {SUBJECTS.map(subject => (
                           <SelectionButton
                             key={subject}
                             label={subject}
                             isSelected={selectedSubject === subject}
                             onClick={() => setSelectedSubject(subject)}
                           />
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-semibold text-slate-200 mb-4 text-left">2. Choose a Level</h3>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                        {LEVELS.map(level => (
                             <SelectionButton
                                key={level}
                                label={level.replace('Primary ', '')}
                                isSelected={selectedLevel === level}
                                onClick={() => setSelectedLevel(level)}
                             />
                        ))}
                    </div>
                </div>
            </div>

            <button
                onClick={handleContinue}
                disabled={!canContinue}
                className="mt-10 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 duration-300 shadow-md disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed disabled:transform-none"
            >
                Continue
            </button>
        </div>
    );
};

export default LessonSelectionView;