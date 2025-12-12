'use server';
/**
 * @fileOverview An AI agent that diagnoses symptoms using information from a PDF.
 *
 * - diagnoseSymptomsWithPdfContext - A function that handles the symptom diagnosis process.
 * - DiagnoseSymptomsWithPdfContextInput - The input type for the diagnoseSymptomsWithPdfContext function.
 * - DiagnoseSymptomsWithPdfContextOutput - The return type for the diagnoseSymptomsWithPdfContext function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DiagnoseSymptomsWithPdfContextInputSchema = z.object({
  symptoms: z.string().describe('The symptoms entered by the user.'),
  pdfContext: z.string().describe('The content of the internal PDF file.'),
});
export type DiagnoseSymptomsWithPdfContextInput = z.infer<
  typeof DiagnoseSymptomsWithPdfContextInputSchema
>;

const DiagnoseSymptomsWithPdfContextOutputSchema = z.object({
  inference: z.string().describe('The AI inference based on the symptoms and PDF context.'),
  suggestedTreatment: z.string().describe('The suggested treatment based on the inference.'),
});
export type DiagnoseSymptomsWithPdfContextOutput = z.infer<
  typeof DiagnoseSymptomsWithPdfContextOutputSchema
>;

export async function diagnoseSymptomsWithPdfContext(
  input: DiagnoseSymptomsWithPdfContextInput
): Promise<DiagnoseSymptomsWithPdfContextOutput> {
  return diagnoseSymptomsWithPdfContextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'diagnoseSymptomsWithPdfContextPrompt',
  input: {schema: DiagnoseSymptomsWithPdfContextInputSchema},
  output: {schema: DiagnoseSymptomsWithPdfContextOutputSchema},
  prompt: `You are a medical expert. Based on the symptoms provided by the user and the information in the internal PDF, provide an inference and suggested treatment.\n\nSymptoms: {{{symptoms}}}\n\nPDF Context: {{{pdfContext}}}\n\nInference: \nSuggested Treatment: `,
});

const diagnoseSymptomsWithPdfContextFlow = ai.defineFlow(
  {
    name: 'diagnoseSymptomsWithPdfContextFlow',
    inputSchema: DiagnoseSymptomsWithPdfContextInputSchema,
    outputSchema: DiagnoseSymptomsWithPdfContextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
