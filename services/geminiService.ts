import { GoogleGenAI, Type } from "@google/genai";
import { Question } from '../types';

const MAX_QUESTIONS = 50;

// Helper to generate an image for a single prompt
const generateImage = async (prompt: string): Promise<string | undefined> => {
  if (!prompt) return undefined;
  
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `Create a simple, clear, educational diagram or illustration suitable for a primary school student for the following concept: ${prompt}. White background, clear lines. IMPORTANT: Do NOT include any text, numbers, words, or labels inside the image. The image must be purely visual and must NOT contain the answer.` }],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.warn(`Failed to generate image for prompt: "${prompt}"`, error);
    return undefined;
  }
  return undefined;
};

export const generateQuizQuestions = async (subject: string, level: string, lessonUnit: string, lessonContent: string): Promise<Question[]> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    let promptContext = "";
    if (lessonContent && lessonContent.trim().length > 0) {
        promptContext = `**Lesson Content:**
---
${lessonContent}
---`;
    } else {
        // Fallback for when no content is provided (e.g. Primary 1)
        promptContext = `Note: No specific lesson text was provided. Please generate questions based on your knowledge of the standard curriculum for ${subject} at ${level} level regarding the topic "${lessonUnit}". 
        
        For context, align with the Rwandan Competence Based Curriculum (CBC) or similar international standards for ${level} where applicable.`;
    }

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `You are an assistant creating a quiz for a ${level} ${subject} class.
Your task is to generate ${MAX_QUESTIONS} multiple-choice questions based on the provided lesson material or topic.

**Lesson Unit:** "${lessonUnit}"

${promptContext}

**Requirements for each question:**
1.  The question must be simple, clear, and suitable for a ${level} student.
2.  There must be exactly four multiple-choice options.
3.  One option must be clearly the correct answer.
4.  The correct answer must be one of the provided options.
5.  **IMAGES/DIAGRAMS:** If a question requires a visual aid (e.g., a shape for geometry, a group of items for counting, a clock, an animal), provide a brief, descriptive string in the 'imagePrompt' field. 
    *   **CRITICAL:** The description must NOT ask for text or the answer to be written in the image. 
    *   Example: "A triangle with a right angle" (Good). "A triangle with the word 'Right Angle' written on it" (Bad).
    *   If the question asks to count objects, describe the objects clearly (e.g., "5 red apples arranged in a row") but do NOT say "Write the number 5".
    *   If no image is strictly necessary, leave 'imagePrompt' empty.
6.  **FORMATTING:** Do NOT include trailing periods (dots) at the end of the options or the correct answer. Keep them clean (e.g., use "4" instead of "4.").

**Very Important Instruction:**
You must generate a **completely new and different set of questions** each time you receive this prompt, even if the lesson content is the same. Do not repeat questions from previous generations.`,
        config: {
            temperature: 0.7,
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    questions: {
                        type: Type.ARRAY,
                        description: `A list of ${MAX_QUESTIONS} quiz questions.`,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                questionText: {
                                    type: Type.STRING,
                                    description: 'The question being asked.',
                                },
                                options: {
                                    type: Type.ARRAY,
                                    description: 'A list of exactly 4 possible answers.',
                                    items: {
                                        type: Type.STRING
                                    }
                                },
                                correctAnswer: {
                                    type: Type.STRING,
                                    description: 'The correct answer, which must match one of the items in the options array.'
                                },
                                imagePrompt: {
                                    type: Type.STRING,
                                    description: 'Optional description for an image/diagram if needed for the question.',
                                    nullable: true
                                }
                            },
                            required: ["questionText", "options", "correctAnswer"]
                        }
                    }
                },
                required: ["questions"]
            }
        }
    });

    const jsonResponse = JSON.parse(response.text);
    
    if (jsonResponse.questions && Array.isArray(jsonResponse.questions)) {
      if (jsonResponse.questions.length === 0) {
        throw new Error("No questions were returned. Please try adjusting your lesson content.");
      }
      
      const questionsRaw = jsonResponse.questions as Question[];
      
      // Post-process to generate images where requested and clean text
      const questionsProcessed = await Promise.all(questionsRaw.map(async (q) => {
        let imageUrl = undefined;
        // Check for non-empty prompt to avoid wasted API calls
        if (q.imagePrompt && q.imagePrompt.trim() !== "") {
            imageUrl = await generateImage(q.imagePrompt);
        }

        // Clean trailing periods (and optional trailing whitespace) from options and correct answer
        const cleanText = (text: string) => text.replace(/\.\s*$/, '');

        return { 
            ...q, 
            imageUrl,
            options: q.options.map(cleanText),
            correctAnswer: cleanText(q.correctAnswer)
        };
      }));

      return questionsProcessed;
    } else {
      throw new Error("Invalid response format from the service.");
    }
  } catch (error) {
    console.error("Error generating quiz questions:", error);
    if (error instanceof Error && error.message.includes("Invalid response format")) {
        throw new Error("The application had trouble understanding the response. Please try again.");
    }
    // A more user-friendly error message
    throw new Error("The application couldn't create the quiz. This might be due to a connection issue or a problem with the provided lesson content. Please check your content and try again.");
  }
};