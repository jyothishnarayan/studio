import { HeartPulse } from 'lucide-react';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return <HeartPulse className={cn('text-primary', className)} />;
}
