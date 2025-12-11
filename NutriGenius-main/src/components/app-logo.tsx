import { Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AppLogo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2 font-headline text-xl font-bold text-primary-foreground', className)}>
      <div className="rounded-lg bg-primary-foreground/10 p-2">
        <Leaf className="h-5 w-5 text-primary-foreground" />
      </div>
      <span className="text-foreground">NutriGenius</span>
    </div>
  );
}
