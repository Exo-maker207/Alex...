import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import WelcomeView from './components/WelcomeView';
import QuizView from './components/QuizView';
import LessonSelectionView from './components/LessonSelectionView';
import ResultsView from './components/ResultsView';
import ChoiceView from './components/ChoiceView';
import { QuizState, Question } from './types';

const SAVE_PROGRESS_KEY = 'alex_quiz_progress';
const SAVE_RESULTS_KEY = 'alex_quiz_results';

const App: React.FC = () => {
  const [quizState, setQuizState] = useState<QuizState>(QuizState.LESSON_SELECTION);
  const [subject, setSubject] = useState('');
  const [level, setLevel] = useState('');
  const [lessonUnit, setLessonUnit] = useState('');
  const [lessonContent, setLessonContent] = useState('');
  const [finalScore, setFinalScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [userAnswers, setUserAnswers] = useState<(string | null)[]>([]);
  const [isSaveAvailable, setIsSaveAvailable] = useState(false);

  useEffect(() => {
    try {
      const savedQuiz = localStorage.getItem(SAVE_PROGRESS_KEY);
      if (savedQuiz) {
        setIsSaveAvailable(true);
      }
    } catch (error) {
      console.error("Could not read from localStorage", error);
    }
  }, []);

  const handleLessonSelected = (selectedSubject: string, selectedLevel: string) => {
    setSubject(selectedSubject);
    setLevel(selectedLevel);
    setQuizState(QuizState.SUBJECT_SELECTED);
  };

  const startQuiz = (unit: string, content: string) => {
    setLessonUnit(unit);
    setLessonContent(content);
    setQuestions([]);
    setUserAnswers([]);
    setQuizState(QuizState.IN_PROGRESS);
  };

  const endQuiz = (score: number, total: number, generatedQuestions: Question[], submittedAnswers: (string | null)[]) => {
    setFinalScore(score);
    setTotalQuestions(total);
    setQuestions(generatedQuestions);
    setUserAnswers(submittedAnswers);
    setQuizState(QuizState.FINISHED);
    localStorage.removeItem(SAVE_PROGRESS_KEY); // Quiz is finished, clear progress
    setIsSaveAvailable(false);
  }

  const retakeQuiz = () => {
    setFinalScore(0);
    setTotalQuestions(0);
    setUserAnswers([]);
    setQuizState(QuizState.IN_PROGRESS);
  }

  const newQuizSameTopic = () => {
    setFinalScore(0);
    setTotalQuestions(0);
    setQuestions([]);
    setUserAnswers([]);
    setQuizState(QuizState.IN_PROGRESS);
  }

  const startNewTopic = () => {
    setSubject('');
    setLevel('');
    setLessonUnit('');
    setLessonContent('');
    setFinalScore(0);
    setTotalQuestions(0);
    setQuestions([]);
    setUserAnswers([]);
    localStorage.removeItem(SAVE_PROGRESS_KEY);
    setIsSaveAvailable(false);
    setQuizState(QuizState.LESSON_SELECTION);
  }

  const backToLessonSelection = () => {
    setSubject('');
    setLevel('');
    setQuizState(QuizState.LESSON_SELECTION);
  };
  
  const backToChoiceView = () => {
    setQuizState(QuizState.SUBJECT_SELECTED);
  };

  const saveProgress = (currentQuestions: Question[], currentAnswers: (string | null)[]) => {
    try {
      const progress = {
        subject,
        level,
        lessonUnit,
        lessonContent,
        questions: currentQuestions,
        userAnswers: currentAnswers,
        quizState: QuizState.IN_PROGRESS
      };
      localStorage.setItem(SAVE_PROGRESS_KEY, JSON.stringify(progress));
      setIsSaveAvailable(true);
    } catch (error) {
      console.error("Failed to save progress:", error);
    }
  };

  const resumeQuiz = () => {
    try {
      const savedQuizJSON = localStorage.getItem(SAVE_PROGRESS_KEY);
      if (savedQuizJSON) {
        const savedQuiz = JSON.parse(savedQuizJSON);
        setSubject(savedQuiz.subject);
        setLevel(savedQuiz.level);
        setLessonUnit(savedQuiz.lessonUnit);
        setLessonContent(savedQuiz.lessonContent);
        setQuestions(savedQuiz.questions);
        setUserAnswers(savedQuiz.userAnswers);
        setQuizState(savedQuiz.quizState);
      }
    } catch (error) {
      console.error("Failed to resume quiz:", error);
      startNewTopic();
    }
  };

  const saveResults = () => {
    try {
        const newResult = {
            subject,
            level,
            lessonUnit,
            score: finalScore,
            total: totalQuestions,
            questions,
            userAnswers,
            date: new Date().toISOString(),
        };
        const existingResultsJSON = localStorage.getItem(SAVE_RESULTS_KEY);
        const existingResults = existingResultsJSON ? JSON.parse(existingResultsJSON) : [];
        existingResults.push(newResult);
        localStorage.setItem(SAVE_RESULTS_KEY, JSON.stringify(existingResults));
    } catch (error) {
        console.error("Failed to save results:", error);
    }
  };

  const getFeedbackMessage = (score: number, total: number): string => {
    if (total === 0) return "Let's try another quiz!";
    const percentage = (score / total) * 100;

    if (percentage === 100) {
        return "Excellent! You achieved a perfect score. 🏆";
    } else if (percentage >= 80) {
        return "Great job! You have a strong understanding of this topic.";
    } else if (percentage >= 60) {
        return "Good effort. Keep reviewing to improve your score.";
    } else {
        return "Keep practicing. Reviewing the lesson will help you improve.";
    }
  };

  const renderContent = () => {
    switch (quizState) {
      case QuizState.LESSON_SELECTION:
        return <LessonSelectionView onLessonSelect={handleLessonSelected} isResumeAvailable={isSaveAvailable} onResumeQuiz={resumeQuiz} />;
      case QuizState.SUBJECT_SELECTED:
        return <ChoiceView subject={subject} level={level} onSelectQuiz={() => setQuizState(QuizState.NOT_STARTED)} onBack={backToLessonSelection} />;
      case QuizState.NOT_STARTED:
        return <WelcomeView subject={subject} level={level} onStartQuiz={startQuiz} onBack={backToChoiceView} />;
      case QuizState.IN_PROGRESS:
        return <QuizView subject={subject} level={level} lessonUnit={lessonUnit} lessonContent={lessonContent} onEndQuiz={endQuiz} questions={questions} userAnswers={userAnswers} onQuit={startNewTopic} onSaveProgress={saveProgress} />;
      case QuizState.FINISHED:
        const feedback = getFeedbackMessage(finalScore, totalQuestions);
        return (
          <ResultsView
            score={finalScore}
            total={totalQuestions}
            feedback={feedback}
            questions={questions}
            userAnswers={userAnswers}
            lessonUnit={lessonUnit}
            onRetakeQuiz={retakeQuiz}
            onNewQuizSameTopic={newQuizSameTopic}
            onStartNewTopic={startNewTopic}
            onSaveResults={saveResults}
          />
        );
      default:
        return null;
    }
  }

  return (
    <div className="min-h-screen flex flex-col font-sans antialiased">
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-2xl mx-auto">
          {renderContent()}
        </div>
      </main>
       <footer className="text-center py-4 text-slate-500 text-sm">
        Made by EXO
      </footer>
    </div>
  );
};

export default App;