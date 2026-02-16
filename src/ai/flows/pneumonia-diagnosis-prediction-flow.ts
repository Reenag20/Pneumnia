'use server';
/**
 * @fileOverview An AI-powered medical imaging system that detects pneumonia from chest X-ray images.
 *
 * - pneumoniaDiagnosisPrediction - A function that handles the pneumonia diagnosis prediction process.
 * - PneumoniaDiagnosisPredictionInput - The input type for the pneumoniaDiagnosisPrediction function.
 * - PneumoniaDiagnosisPredictionOutput - The return type for the pneumoniaDiagnosisPrediction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PneumoniaDiagnosisPredictionInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A chest X-ray image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type PneumoniaDiagnosisPredictionInput = z.infer<
  typeof PneumoniaDiagnosisPredictionInputSchema
>;

const PneumoniaDiagnosisPredictionOutputSchema = z.object({
  classification: z
    .enum(['Normal', 'Pneumonia'])
    .describe("The classification of the X-ray image: 'Normal' or 'Pneumonia'."),
  confidenceScore: z
    .number()
    .min(0)
    .max(1)
    .describe('The confidence score of the classification, a value between 0.0 and 1.0.'),
  confidenceExplanation: z
    .string()
    .describe('An explanation for the given confidence score and classification.'),
  ambiguous: z
    .boolean()
    .describe(
      'True if the result is ambiguous and requires medical professional review (e.g., confidence score below 0.7).'
    ),
  reviewRecommendation: z
    .string()
    .optional()
    .describe('A recommendation message if the result is ambiguous, suggesting further review.'),
});
export type PneumoniaDiagnosisPredictionOutput = z.infer<
  typeof PneumoniaDiagnosisPredictionOutputSchema
>;

export async function pneumoniaDiagnosisPrediction(
  input: PneumoniaDiagnosisPredictionInput
): Promise<PneumoniaDiagnosisPredictionOutput> {
  return pneumoniaDiagnosisPredictionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'pneumoniaDiagnosisPredictionPrompt',
  input: {schema: PneumoniaDiagnosisPredictionInputSchema},
  output: {schema: PneumoniaDiagnosisPredictionOutputSchema},
  prompt: `You are an AI-powered medical imaging system, specifically a deep learning model trained to detect pneumonia from chest X-ray images. Your task is to analyze the provided chest X-ray image and classify it as either 'Normal' or 'Pneumonia'. You must also provide a confidence score for your classification and an explanation for that score.

If your confidence score is below 0.7, or if there are any features that make the classification uncertain or borderline, you should mark the result as 'ambiguous' and provide a clear 'reviewRecommendation' message to a medical professional.

Input X-ray: {{media url=photoDataUri}}`,
});

const pneumoniaDiagnosisPredictionFlow = ai.defineFlow(
  {
    name: 'pneumoniaDiagnosisPredictionFlow',
    inputSchema: PneumoniaDiagnosisPredictionInputSchema,
    outputSchema: PneumoniaDiagnosisPredictionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
