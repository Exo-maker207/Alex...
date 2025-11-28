import React from 'react';
import { BookOpenIcon, PencilIcon } from './icons';

const LEVEL_GUIDES = {
  'Primary 1': [
    { subject: 'Mathematics', url: 'https://drive.google.com/file/d/1OeXZLNyrEcKZd6HaBAWQxhxBeBIdYJiR/view?usp=sharing' },
    { subject: 'English', url: 'https://drive.google.com/file/d/1iIMq8pKqeXkqZeGffGEGpGlFgoVzkAYG/view?usp=sharing' },
    { subject: 'French', url: 'https://drive.google.com/file/d/1ma9ZS7WnCmp2Gkn0w4Vjq-JuNcx0reLj/view?usp=sharing' },
    { subject: 'Kinyarwanda', url: 'https://drive.google.com/file/d/1iZxmZpabWP9Nu6J-V3mmpfhgGXKsh5l0/view?usp=sharing' },
    { subject: 'Elementary science and technology(SET)', url: 'https://drive.google.com/file/d/1htECR4ZiBRka267kdtE9yh-9Y-Abp09D/view?usp=sharing' },
    { subject: 'Social studies(SST)', url: 'https://drive.google.com/file/d/1o-kYUDdHUuAuSyhQt7IjbAU1_aXfb-7e/view?usp=sharing' },
    { subject: 'Creative arts', url: 'https://drive.google.com/file/d/1wAG3qrJStVnSrNox4eorgc8PgKkxLHA6/view?usp=sharing' }
  ],
  'Primary 2': [
    { subject: 'Mathematics', url: 'https://drive.google.com/file/d/1hUNc4WCTcfguf3e5ebvCGasR6lgAJSHe/view?usp=sharing' },
    { subject: 'English', url: 'https://drive.google.com/file/d/1-weNUBcVOzcLUemSmFhE-MG22QMhpYdx/view?usp=sharing' },
    { subject: 'French', url: 'https://drive.google.com/file/d/1_fjZAIaxPu_ZOkUK9ZM56lFHdBKIb3Hh/view?usp=sharing' },
    { subject: 'Elementary science and technology(SET)', url: 'https://drive.google.com/file/d/1_vySxjg18YNEUJHkWSJcCRC1RLBQ_bkm/view?usp=sharing' },
    { subject: 'Social studies(SST)', url: 'https://drive.google.com/file/d/1vRbeEGFYfhvDuyUWaUK1hjUdJJsg2RyL/view?usp=sharing' },
    { subject: 'Kinyarwanda', url: 'https://drive.google.com/file/d/1FCWJxHcH78sob0FfZgR7IGgJIP6HihPC/view?usp=sharing' },
    { subject: 'Creative arts', url: 'https://drive.google.com/file/d/1VW1Q5Sd5qSjhNM-gAyj0Wb_aQ5vgLob9/view?usp=sharing' },
  ],
  'Primary 3': [
    { subject: 'Mathematics', url: 'https://drive.google.com/file/d/1NKWsczaGTr9TswZSo9KkfNULlWHDnvkt/view?usp=sharing' },
    { subject: 'English', url: 'https://drive.google.com/file/d/108K1R8rmzxhGpDuwhO4SVyYb8ny0CBb0/view?usp=sharing' },
    { subject: 'French', url: 'https://drive.google.com/file/d/1gQnmopzUcVLMPuaRzx6Y-uElLZWww_EM/view?usp=sharing' },
    { subject: 'Elementary science and technology(SET)', url: 'https://drive.google.com/file/d/1coU_4EE2hXZWW07_9iSrQh57PeW0dTyA/view?usp=sharing' },
    { subject: 'Social studies(SST)', url: 'https://drive.google.com/file/d/1uZWtPKFcd_GKPar1wllGvkAVaaYlcXar/view?usp=sharing' },
    { subject: 'Creative arts', url: 'https://drive.google.com/file/d/13MX630e1KGKH7mCs5cT3LHske4iQqFlG/view?usp=sharing' },
    { subject: 'Kinyarwanda', url: 'https://drive.google.com/file/d/1T_nKwhzAhJ7AD-gQS_DkxSgioC0J5WvZ/view?usp=sharing' },
  ],
  'Primary 4': [
    { subject: 'Mathematics', url: 'https://drive.google.com/file/d/1qi6b-PlWgwOxMYo90y0uNkRZbPIVSbQ4/view?usp=sharing' },
    { subject: 'Creative arts', url: 'https://drive.google.com/file/d/1zrKJiOK7wSt_SwdJEA-HOAC2yul8B0PM/view?usp=sharing' },
    { subject: 'English', url: 'https://drive.google.com/file/d/1VMDLahYeEGoR3vKlrKo7ylmb8aXz_tIk/view?usp=sharing' },
    { subject: 'French', url: 'https://drive.google.com/file/d/12sNBros4dCYb07XLLH70gLkBSA56PvxF/view?usp=sharing' },
    { subject: 'Kinyarwanda', url: 'https://drive.google.com/file/d/18aHjQ_JoGfwIo9TCvz_igF_6yBUWrGrD/view?usp=sharing' },
    { subject: 'Elementary science and technology(SET)', url: 'https://drive.google.com/file/d/1GNe4GSVUtWZg94zIbV7OayOWHIlmFD7c/view?usp=sharing' },
    { subject: 'Social studies(SST)', url: 'https://drive.google.com/file/d/1HrwMW7LuLmKTdtzTvebgpgnR5BQs3z6U/view?usp=sharing' },
  ],
  'Primary 5': [
    { subject: 'Creative arts', url: 'https://drive.google.com/file/d/10yTdUTyNjlLlUuazts1uMIx92mPwF_oj/view?usp=sharing' },
    { subject: 'English', url: 'https://drive.google.com/file/d/13W8sw3xlH9QZ4n73YszkqsFVjRBTH-Jz/view?usp=sharing' },
    { subject: 'French', url: 'https://drive.google.com/file/d/11ZTYYMcncMokRMaWm0gfJ1asUr1u9FnU/view?usp=sharing' },
    { subject: 'Mathematics', url: 'https://drive.google.com/file/d/1S4RJW4iV8dEAJKH5KsGFaW4ENXE6DhrO/view?usp=sharing' },
    { subject: 'Elementary science and technology(SET)', url: 'https://drive.google.com/file/d/1XbT86V2GVLY2Lb1ucgT3nh7-zp8jIazw/view?usp=sharing' },
    { subject: 'Social studies(SST)', url: 'https://drive.google.com/file/d/1luDG_nxqMGsnRTFZ_dnc4gOQjrHHNhnF/view?usp=sharing' },
    { subject: 'Kinyarwanda', url: 'https://drive.google.com/file/d/1Mg2j3HKDV_4PaQszhQLOPWVk2O6MQS9G/view?usp=sharing' },
  ],
  'Primary 6': [
    { subject: 'Mathematics', url: 'https://drive.google.com/file/d/10SjLwQwaVLmjHYsBFEcSLPJr0EQAarDU/view?usp=sharing' },
    { subject: 'Creative arts', url: 'https://drive.google.com/file/d/14tVkjtZbX_7sO9D6hsmuCCEZSXsCXODG/view?usp=sharing' },
    { subject: 'English', url: 'https://drive.google.com/file/d/1et496jeCc3O-AIv86J9dLk9il32l5aGz/view?usp=sharing' },
    { subject: 'French', url: 'https://drive.google.com/file/d/1_vhhiEAuBd_Aj67OUH7awAsAkmRshpGp/view?usp=sharing' },
    { subject: 'Kinyarwanda', url: 'https://drive.google.com/file/d/1LyxJtrTMjHyoI2CZjdWvAX904SYQqRQV/view?usp=sharing' },
    { subject: 'Social studies(SST)', url: 'https://drive.google.com/file/d/1L110YX1cOsYTF44SFo3EEZuyVTMBvPea/view?usp=sharing' },
    { subject: 'Elementary science and technology(SET)', url: 'https://drive.google.com/file/d/1C-qhvWjzdmsofuoiGsa3CPfhJMHmFbmO/view?usp=sharing' },
  ]
};


interface ChoiceViewProps {
    subject: string;
    level: string;
    onSelectQuiz: () => void;
    onBack: () => void;
}

const ChoiceView: React.FC<ChoiceViewProps> = ({ subject, level, onSelectQuiz, onBack }) => {
    const guidesForLevel = level ? LEVEL_GUIDES[level as keyof typeof LEVEL_GUIDES] : [];
    const guideForSubject = guidesForLevel?.find(g => g.subject === subject);

    return (
        <div className="text-center bg-slate-800/80 backdrop-blur-sm p-8 sm:p-10 rounded-xl shadow-2xl animate-fade-in border border-slate-700">
            <h2 className="text-3xl font-bold text-slate-100 mb-2">Ready to Go!</h2>
            <p className="text-slate-400 mb-8 max-w-md mx-auto">
                You've selected <span className="font-semibold text-blue-400">{subject}</span> for <span className="font-semibold text-blue-400">{level}</span>. What's next?
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
                {/* Quiz Card */}
                <div
                    onClick={onSelectQuiz}
                    className="group p-6 bg-slate-900 rounded-lg border border-slate-600 hover:bg-slate-700/50 hover:border-blue-500 transition-all duration-300 cursor-pointer text-left transform hover:-translate-y-1"
                >
                    <PencilIcon className="h-8 w-8 text-blue-500 mb-3 group-hover:text-blue-400 transition-colors" />
                    <h3 className="text-xl font-bold text-slate-100 mb-2">Create a Quiz</h3>
                    <p className="text-slate-400">Provide your lesson content to generate a custom multiple-choice quiz for your students.</p>
                </div>

                {/* Guide Card */}
                <a
                    href={guideForSubject?.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group p-6 bg-slate-900 rounded-lg border border-slate-600 text-left transition-all duration-300 block ${guideForSubject ? 'hover:bg-slate-700/50 hover:border-blue-500 cursor-pointer transform hover:-translate-y-1' : 'opacity-50 cursor-not-allowed'}`}
                    onClick={(e) => !guideForSubject && e.preventDefault()}
                    aria-disabled={!guideForSubject}
                >
                    <BookOpenIcon className="h-8 w-8 text-blue-500 mb-3 group-hover:text-blue-400 transition-colors" />
                    <h3 className="text-xl font-bold text-slate-100 mb-2">Teacher's Guide</h3>
                    {guideForSubject ? (
                         <p className="text-slate-400">Access the curriculum guide for {subject} - {level}.</p>
                    ) : (
                         <p className="text-slate-400">The guide for this subject and level is not yet available.</p>
                    )}
                </a>
            </div>

            <button
                type="button"
                onClick={onBack}
                className="w-full sm:w-auto bg-slate-600 hover:bg-slate-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300"
            >
                Back to Selection
            </button>
        </div>
    );
};

export default ChoiceView;