import { Separator } from "@/components/ui/separator";
import { Target } from "lucide-react";

export function AboutUsSection() {
  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex justify-center mb-6">
            <Target className="h-12 w-12 text-primary" />
          </div>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-accent">
            Quiénes Somos
          </h2>
          <Separator className="my-6 mx-auto w-24 bg-primary h-1" />
          <div className="space-y-6 text-lg text-foreground/80">
            <p>
              En Terraclover S.A.S. creemos en el desarrollo con propósito. No solo construimos estructuras, sino que creamos comunidades y promovemos un estilo de vida que valora y respeta el entorno.
            </p>
            <p>
              Nos diferenciamos por nuestra absoluta transparencia en cada etapa de nuestros proyectos. Contamos con un equipo de profesionales en arquitectura, diseño y finanzas comprometidos con la excelencia y la sostenibilidad, asegurando que cada inversión sea segura, rentable y, sobre todo, responsable.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
