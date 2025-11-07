"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Set mounted to true after a short delay to ensure animation triggers
    const timer = setTimeout(() => setIsMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white px-4 pt-20">
        <div 
          className={cn(
            "flex flex-col items-center gap-6 transition-all duration-1000",
            isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
            Construyendo futuro en armonía con la naturaleza.
          </h1>
          <p className="max-w-3xl text-lg md:text-xl text-neutral-200">
            Somos una empresa ecuatoriana dedicada a desarrollar proyectos sostenibles y transparentes que conectan a las personas con la tierra, la comunidad y las oportunidades de inversión responsable.
          </p>
          <Button asChild size="lg" className="mt-4 transition-transform duration-300 hover:scale-105">
            <a href="https://monteluna.terraclover.com" target="_blank" rel="noopener noreferrer">
              Conoce Monte Luna
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
