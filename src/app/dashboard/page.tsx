import SymptomChecker from '@/components/dashboard/symptom-checker';

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Symptom Checker</h1>
      <p className="text-muted-foreground mt-2">
        Describe your symptoms or upload a medical image to get an AI-powered analysis.
      </p>
      <div className="mt-8">
        <SymptomChecker />
      </div>
    </div>
  );
}