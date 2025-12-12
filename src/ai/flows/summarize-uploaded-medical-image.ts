'use server';
/**
 * @fileOverview Summarizes key features of a medical image and relates them to potential conditions using a PDF database.
 *
 * - summarizeUploadedMedicalImage - A function that handles the summarization process.
 * - SummarizeUploadedMedicalImageInput - The input type for the summarizeUploadedMedicalImage function.
 * - SummarizeUploadedMedicalImageOutput - The return type for the summarizeUploadedMedicalImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeUploadedMedicalImageInputSchema = z.object({
  medicalImageDataUri: z
    .string()
    .describe(
      'A medical image (e.g., skin rash), as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
  symptomDescription: z.string().optional().describe('Optional description of the symptoms related to the image.'),
});
export type SummarizeUploadedMedicalImageInput = z.infer<typeof SummarizeUploadedMedicalImageInputSchema>;

const SummarizeUploadedMedicalImageOutputSchema = z.object({
  summary: z.string().describe('Summary of the key features of the medical image and potential related conditions.'),
});
export type SummarizeUploadedMedicalImageOutput = z.infer<typeof SummarizeUploadedMedicalImageOutputSchema>;

export async function summarizeUploadedMedicalImage(
  input: SummarizeUploadedMedicalImageInput
): Promise<SummarizeUploadedMedicalImageOutput> {
  return summarizeUploadedMedicalImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeUploadedMedicalImagePrompt',
  input: {schema: SummarizeUploadedMedicalImageInputSchema},
  output: {schema: SummarizeUploadedMedicalImageOutputSchema},
  prompt: `You are a medical expert. You will analyze the provided medical image and relate its key features to potential medical conditions, using your knowledge and any provided symptom description.

  Analyze the following medical image:
  {{media url=medicalImageDataUri}}

  {{~#if symptomDescription}}
  Symptoms description: {{{symptomDescription}}}
  {{~/if}}
  
  Provide a summary of the image's key features and potential related conditions.
  `,
});

const summarizeUploadedMedicalImageFlow = ai.defineFlow(
  {
    name: 'summarizeUploadedMedicalImageFlow',
    inputSchema: SummarizeUploadedMedicalImageInputSchema,
    outputSchema: SummarizeUploadedMedicalImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
