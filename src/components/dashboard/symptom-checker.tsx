'use client';

import { useEffect, useState, useRef, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { getDiagnosis, type DiagnosisState } from '@/lib/actions';
import { DiagnosisResult } from '@/components/dashboard/diagnosis-result';
import { X, Bot, Image as ImageIcon, Loader2 } from 'lucide-react';

const initialState: DiagnosisState = {
  result: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Diagnosing...
        </>
      ) : (
        <>
          <Bot className="mr-2 h-4 w-4" />
          Get Diagnosis
        </>
      )}
    </Button>
  );
}

export default function SymptomChecker() {
  const [state, formAction] = useActionState(getDiagnosis, initialState);
  const { toast } = useToast();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Diagnosis Failed',
        description: state.error,
      });
    }
  }, [state, toast]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  
  const resetForm = () => {
    formRef.current?.reset();
    clearImage();
    // This is a way to reset the useFormState
    formAction(new FormData());
  };

  return (
    <div>
      {!state.result && (
        <form ref={formRef} action={formAction} className="space-y-6">
          <div className="grid gap-2">
            <Label htmlFor="symptoms">Describe your symptoms (optional if uploading an image)</Label>
            <Textarea
              id="symptoms"
              name="symptoms"
              placeholder="e.g., I have a persistent cough, fever, and a rash on my arm..."
              rows={5}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="image">Upload a medical image (optional)</Label>
            <div className="flex items-center gap-4">
              <Input
                id="image"
                name="image"
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
              />
               <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
                <ImageIcon className="mr-2 h-4 w-4" />
                Choose Image
              </Button>
            </div>
          </div>
          
          {imagePreview && (
            <div className="relative w-48 h-48 rounded-md overflow-hidden border">
              <Image src={imagePreview} alt="Image preview" layout="fill" objectFit="cover" />
              <Button
                type="button"
                variant="destructive"
                size="icon"
                className="absolute top-1 right-1 h-6 w-6"
                onClick={clearImage}
              >
                <X className="h-4 w-4" />
                <span className="sr-only">Remove image</span>
              </Button>
            </div>
          )}

          <div className="flex justify-start">
            <SubmitButton />
          </div>
        </form>
      )}

      {state.result && (
         <DiagnosisResult result={state.result} onReset={resetForm} />
      )}
    </div>
  );
}
