"use client";

import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Leaf, Handshake, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const commitments = [
  {
    icon: Leaf,
    title: "Sostenibilidad Real",
    description: "Integramos prácticas ecológicas que protegen la biodiversidad y promueven un futuro más verde en cada uno de nuestros desarrollos."
  },
  {
    icon: Handshake,
    title: "Confianza y Transparencia",
    description: "Operamos con total claridad, ofreciendo acceso a toda la documentación legal y financiera para garantizar la seguridad de tu inversión."
  },
  {
    icon: Users,
    title: "Desarrollo Humano y Comunitario",
    description: "Nuestros proyectos están diseñados para fomentar la comunidad, el bienestar y crear un impacto social positivo duradero."
  }
];

export function CommitmentSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section id="commitment" className="bg-secondary py-20 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-accent">
            Nuestro Compromiso
          </h2>
          <Separator className="my-6 mx-auto w-24 bg-primary h-1" />
        </div>
        <div ref={ref} className="grid md:grid-cols-3 gap-8">
          {commitments.map((item, index) => (
            <div
              key={index}
              className={cn(
                'transition-all duration-700 ease-out', 
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              )}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <Card className="text-center h-full p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300 border-t-4 border-primary bg-card">
                <CardHeader className="p-0">
                  <div className="flex justify-center mb-4">
                    <item.icon className="h-12 w-12 text-primary" />
                  </div>
                  <CardTitle className="font-headline text-2xl">{item.title}</CardTitle>
                </CardHeader>
                <CardDescription className="text-base text-foreground/80 mt-4">
                  {item.description}
                </CardDescription>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
