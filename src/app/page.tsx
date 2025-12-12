import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-8 text-center bg-background">
      <div className="flex-grow flex flex-col items-center justify-center animate-fade-in-up">
        <Logo className="h-24 w-24 text-primary animate-pulse" />
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-primary mt-6">
          DiagnoBuddy
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-md">
          Your AI-powered health companion for instant symptom analysis.
        </p>
        <Button asChild size="lg" className="mt-8 bg-accent hover:bg-accent/90 text-accent-foreground">
          <Link href="/login">Get Started</Link>
        </Button>
      </div>
      <footer className="text-sm text-muted-foreground pb-4">
        Powered by NexaMind Labs
      </footer>
    </main>
  );
}
