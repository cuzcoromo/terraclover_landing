import { cn } from '@/lib/utils';
import { Leaf } from 'lucide-react';

export function Logo({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex items-center gap-2", className)} {...props}>
        <Leaf className="h-7 w-7" />
        <span className="font-headline text-xl font-bold">
            Terraclover
        </span>
    </div>
  );
}
