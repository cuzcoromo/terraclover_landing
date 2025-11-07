import { cn } from '@/lib/utils';
type LogoVariant = 'header' | 'footer';

export function Logo({ className, variant = 'header', ...props }: React.HTMLAttributes<HTMLDivElement> & {variant?:LogoVariant}) {
  const logoSrc = variant === 'footer' ? '/logos/svgLogo.svg' : '/logos/logo.png';
  return (
    <div className={cn("flex items-center gap-2", className)} {...props}>
        <img 
        // src="/logos/logo.png" 
        src={logoSrc}
        alt="Terraclover S.A.S." 
        className='h-8 w-8'
        />
        <span className="font-headline text-xl font-bold">
            Terraclover
        </span>
    </div>
  );
}
