import { Logo } from "@/components/logo";
import { Separator } from "@/components/ui/separator";
import { Mail, Phone, Linkedin, Facebook, Instagram } from "lucide-react";
import Link from "next/link";

export function FooterSection() {
  return (
    <footer className="bg-accent text-accent-foreground">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <Logo className="mb-4 text-accent-foreground" />
            <p className="text-sm max-w-xs text-accent-foreground/80">
              Construyendo futuro en armonía con la naturaleza.
            </p>
          </div>
          <div className="space-y-2 flex flex-col items-center md:items-start">
            <h4 className="font-headline text-lg font-semibold">Contacto</h4>
            <a href="mailto:contacto@terraclover.com" className="flex items-center gap-2 hover:underline w-fit">
              <Mail className="h-4 w-4" />
              <span>contacto@terraclover.com</span>
            </a>
            <a href="tel:+593987654321" className="flex items-center gap-2 hover:underline w-fit">
              <Phone className="h-4 w-4" />
              <span>+593 987 654 321</span>
            </a>
          </div>
          <div>
            <h4 className="font-headline text-lg font-semibold mb-2">Síguenos</h4>
            <div className="flex justify-center md:justify-start gap-4">
              <Link href="#" className="hover:opacity-80 transition-opacity"><Linkedin className="h-6 w-6" /></Link>
              <Link href="#" className="hover:opacity-80 transition-opacity"><Facebook className="h-6 w-6" /></Link>
              <Link href="#" className="hover:opacity-80 transition-opacity"><Instagram className="h-6 w-6" /></Link>
            </div>
          </div>
        </div>
        <Separator className="my-8 bg-accent-foreground/20" />
        <div className="text-center text-sm text-accent-foreground/70">
          <p>&copy; {new Date().getFullYear()} Terraclover S.A.S. Todos los derechos reservados.</p>
          <p className="mt-1">
            <Link href="#" className="hover:underline">Aviso Legal</Link> | <Link href="#" className="hover:underline">Política de Privacidad</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
