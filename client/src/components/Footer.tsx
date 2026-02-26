/*
Design: Optimismo Mediterráneo Orgánico
- Footer cálido con información de contacto
- Diseño limpio y accesible
*/

import { Mail, MapPin, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo y descripción */}
          <div className="space-y-4">
            <img
              src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663366851382/oxULVOTlbaqrYgjE.png"
              alt="Paloma Europea"
              className="h-16 w-auto brightness-0 invert"
            />
            <p className="text-sm text-primary-foreground/90 leading-relaxed">
              Asociación sin ánimo de lucro dedicada a proyectos Erasmus+ juveniles, fomentando la participación y movilidad de jóvenes en Europa.
            </p>
          </div>

          {/* Contacto */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contacto</h3>
            <div className="space-y-3 text-sm text-primary-foreground/90">
              <div className="flex items-start gap-2">
                <MapPin size={18} className="mt-0.5 flex-shrink-0" />
                <span>Alicante, España</span>
              </div>
              <div className="flex items-start gap-2">
                <Mail size={18} className="mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:info@palomaeuropea.org"
                  className="hover:text-accent transition-colors"
                >
                  info@palomaeuropea.org
                </a>
              </div>
            </div>
          </div>

          {/* Sobre nosotros */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Sobre Nosotros</h3>
            <p className="text-sm text-primary-foreground/90 leading-relaxed">
              Creemos en el poder transformador de la movilidad juvenil y el intercambio cultural para construir una Europa más unida y solidaria.
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center">
          <p className="text-sm text-primary-foreground/80 flex items-center justify-center gap-2">
            Hecho con <Heart size={16} className="text-accent fill-accent" /> por Paloma Europea © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
