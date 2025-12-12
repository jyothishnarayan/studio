'use server';

import { z } from 'zod';
import { diagnoseSymptomsWithPdfContext } from '@/ai/flows/diagnose-symptoms-with-pdf-context';
import { summarizeUploadedMedicalImage } from '@/ai/flows/summarize-uploaded-medical-image';
import { pdfContext } from '@/lib/pdf-context';

export interface DiagnosisState {
  result: {
    inference: string;
    suggestedTreatment: string;
  } | null;
  error: string | null;
}

const diagnosisSchema = z.object({
  symptoms: z.string().optional(),
  image: z
    .instanceof(File)
    .refine(file => file.size === 0 || file.type.startsWith('image/'), {
      message: 'Only images are allowed',
    })
    .optional(),
});

export async function getDiagnosis(
  prevState: DiagnosisState,
  formData: FormData
): Promise<DiagnosisState> {
  const validatedFields = diagnosisSchema.safeParse({
    symptoms: formData.get('symptoms') || undefined,
    image: formData.get('image') || undefined,
  });

  if (!validatedFields.success) {
    return {
      result: null,
      error: validatedFields.error.flatten().fieldErrors.image?.[0] || 'Invalid input.',
    };
  }

  const { symptoms, image } = validatedFields.data;

  if (!symptoms && (!image || image.size === 0)) {
     return { result: null, error: 'Please enter symptoms or upload an image.' };
  }

  try {
    if (image && image.size > 0) {
      const buffer = Buffer.from(await image.arrayBuffer());
      const dataUri = `data:${image.type};base64,${buffer.toString('base64')}`;

      const result = await summarizeUploadedMedicalImage({
        medicalImageDataUri: dataUri,
        symptomDescription: symptoms,
      });

      return {
        result: {
          inference: result.summary,
          suggestedTreatment:
            'Please consult a specialist for treatment options based on the image analysis. Our AI provides preliminary insights and is not a substitute for professional medical advice.',
        },
        error: null,
      };
    } else if (symptoms) {
      const result = await diagnoseSymptomsWithPdfContext({
        symptoms: symptoms,
        pdfContext: pdfContext,
      });

      return { result, error: null };
    }
  } catch (error) {
    console.error(error);
    return { result: null, error: 'An unexpected error occurred. Please try again.' };
  }
  
  return { result: null, error: 'Could not process the request.' };
}
