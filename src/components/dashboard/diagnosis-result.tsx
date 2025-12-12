'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Lightbulb, Stethoscope, ArrowLeft } from 'lucide-react';
import type { DiagnosisState } from '@/lib/actions';

interface DiagnosisResultProps {
  result: NonNullable<DiagnosisState['result']>;
  onReset: () => void;
}

export function DiagnosisResult({ result, onReset }: DiagnosisResultProps) {
  return (
    <div className="space-y-6 animate-fade-in-up">
      <h2 className="text-2xl font-bold">Diagnosis Result</h2>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inference</CardTitle>
            <Lightbulb className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{result.inference}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Suggested Treatment</CardTitle>
             <Stethoscope className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{result.suggestedTreatment}</p>
          </CardContent>
        </Card>
      </div>

      <div className="p-4 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-700 rounded-md">
        <p className="font-bold">Disclaimer</p>
        <p className="text-sm">
          DiagnoBuddy provides AI-generated insights for informational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
        </p>
      </div>

      <Separator />

      <div className="flex flex-col sm:flex-row gap-4">
        <Button onClick={onReset} variant="outline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          New Diagnosis
        </Button>
        <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
          <Link href="/specialists">
            Suggest a Specialist
            <Stethoscope className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
