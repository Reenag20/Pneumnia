
'use server';

import { pneumoniaDiagnosisPrediction, type PneumoniaDiagnosisPredictionOutput } from '@/ai/flows/pneumonia-diagnosis-prediction-flow';

export async function analyzePneumonia(photoDataUri: string): Promise<PneumoniaDiagnosisPredictionOutput> {
  if (!photoDataUri || !photoDataUri.startsWith('data:image/')) {
    throw new Error('Invalid image data provided. Please upload a valid image file.');
  }

  try {
    const result = await pneumoniaDiagnosisPrediction({ photoDataUri });
    return result;
  } catch (error) {
    console.error("Error during pneumonia analysis:", error);
    // Potentially map to more user-friendly errors
    throw new Error("The AI model failed to process the image. Please try again or use a different image.");
  }
}
