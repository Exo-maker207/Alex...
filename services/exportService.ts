import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from 'docx';
import { Question } from '../types';

export const exportQuestionsToDocx = (questions: Question[], lessonUnit: string) => {
    if (!questions || questions.length === 0) {
        console.error("No questions to export.");
        return;
    }

    const questionParagraphs = questions.flatMap((q, index) => [
        new Paragraph({
            children: [
                new TextRun({
                    text: `Question ${index + 1}: ${q.questionText}`,
                    bold: true,
                }),
            ],
            spacing: { after: 200 },
        }),
        ...q.options.map(option => new Paragraph({
            text: `- ${option}`,
            indent: { left: 400 },
        })),
        new Paragraph(""), // Spacer
    ]);

    const answerKeyParagraphs = [
        new Paragraph({
            text: "Answer Key",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 400, after: 200 },
        }),
        ...questions.map((q, index) => new Paragraph({
            text: `${index + 1}. ${q.correctAnswer}`,
        })),
    ];

    const doc = new Document({
        sections: [{
            properties: {},
            children: [
                new Paragraph({
                    text: lessonUnit,
                    heading: HeadingLevel.HEADING_1,
                    alignment: AlignmentType.CENTER,
                    spacing: { after: 400 },
                }),
                ...questionParagraphs,
                ...answerKeyParagraphs,
            ],
        }],
    });

    Packer.toBlob(doc).then(blob => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${lessonUnit.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_quiz.docx`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });
};
