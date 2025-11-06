import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card } from "@/components/ui/card";

export function ProjectSection() {
  const projectImage = PlaceHolderImages.find(img => img.id === 'monte-luna-project');

  return (
    <section id="project" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="overflow-hidden shadow-xl border-none">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12 flex flex-col justify-center order-2 md:order-1">
              <h3 className="text-primary font-semibold uppercase tracking-wider">Proyecto en Marcha</h3>
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-accent mt-2 mb-4">
                Monte Luna
              </h2>
              <p className="text-lg text-foreground/80 mb-8">
                Monte Luna es un desarrollo ecológico y turístico ubicado en el corazón de la Amazonía ecuatoriana, que combina lujo, confort y sostenibilidad. Ofrecemos una oportunidad única para invertir en un paraíso natural y ser parte de una comunidad que valora el futuro del planeta.
              </p>
              <Button asChild size="lg" className="self-start group">
                <a href="https://monteluna.terraclover.com" target="_blank" rel="noopener noreferrer">
                  Visitar Monte Luna
                  <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
              </Button>
            </div>
            <div className="relative min-h-[300px] md:min-h-[400px] order-1 md:order-2">
              {projectImage && (
                <Image
                  src={projectImage.imageUrl}
                  alt={projectImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={projectImage.imageHint}
                />
              )}
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
