import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";

export function LegalitySection() {
  return (
    <section id="legality" className="bg-secondary py-20 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-4xl">
          <Card className="shadow-lg border-l-4 border-accent">
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col sm:flex-row items-start gap-6">
                <ShieldCheck className="h-16 w-16 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h2 className="font-headline text-3xl font-bold text-accent mb-4">
                    Legalidad y Transparencia
                  </h2>
                  <p className="text-lg text-foreground/80 mb-6">
                    Terraclover S.A.S. es una empresa legalmente constituida en Ecuador, cumpliendo con todas las normativas vigentes. Nuestra estructura legal garantiza la máxima seguridad y protección para nuestros socios e inversionistas.
                  </p>
                  <p className="text-xl font-semibold text-foreground/90 italic">
                    "Creemos que la confianza se construye con hechos, no promesas."
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
