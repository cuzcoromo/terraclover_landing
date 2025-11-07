import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Header() {
  return (
    // <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm shadow-sm">
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/5 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/">
          <Logo className="text-accent" />
        </Link>
        <Button asChild>
          <a href="https://monteluna.terraclover.com" target="_blank" rel="noopener noreferrer">
            Conoce Monte Luna
          </a>
        </Button>
      </div>
    </header>
  );
}
