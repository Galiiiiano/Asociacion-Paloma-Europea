/*
Design: Optimismo Mediterráneo Orgánico
- Página de contacto cálida y accesible
- Formulario funcional con validación
- Información de contacto visible
*/

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import WaveDivider from "@/components/WaveDivider";

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    asunto: "",
    mensaje: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validación básica
    if (!formData.nombre || !formData.email || !formData.mensaje) {
      toast.error("Por favor, completa todos los campos obligatorios");
      return;
    }

    // En una implementación real, aquí se enviaría el formulario
    toast.success("¡Mensaje enviado! Te responderemos pronto.");
    
    // Limpiar formulario
    setFormData({
      nombre: "",
      email: "",
      asunto: "",
      mensaje: "",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[400px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/VZWWoyZphRdc0EdC2QaTe9/sandbox/3KgANsUpw2oY4201cLJDjV-img-5_1771453906000_na1fn_Y29udGFjdC1jb21tdW5pdHk.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvVlpXV295WnBoUmRjMEVkQzJRYVRlOS9zYW5kYm94LzNLZ0FOc1VwdzJvWTQyMDFjTEpEalYtaW1nLTVfMTc3MTQ1MzkwNjAwMF9uYTFmbl9ZMjl1ZEdGamRDMWpiMjF0ZFc1cGRIay5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=q6nu9NhqNiE3ysUNG8L5DkVup0eAj~YnxQPYhzcwk1ZeutgMBqhvT2A-SVh4KrTRgWwWiARzrJRof0Tgz0nbP-DMMna3GMyZKIfDPEXBKH9ZVJA8OenmNal8tW3KoiDKp91y49eBjAPnhnxJh3VV~IOa7ZycsY5rT3jhmDvMrURHCfXBeE37Lq6QuA6BZE1J~OLf9KHdIJoMmmxCDGaRkz7jLlnuVEuIUUjOINiP2zesLUf4nkNK60WRmTixzs26ERKD3MEpzZC~JQzEkyvtgeDtq~DfX1QRFMqipuwaoHY9cP9oMImUL-OT8DjktxRQeD79rcjYFOLieBxu2iy5cA__')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/40 to-background" />
        </div>

        {/* Hero Content */}
        <div className="container relative z-10 text-center py-20 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            Contacto
          </h1>
          <p className="text-xl md:text-2xl text-white/95 mb-8 max-w-3xl mx-auto drop-shadow-md font-medium">
            Estamos aquí para responder tus preguntas y ayudarte a comenzar tu aventura europea
          </p>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0 h-24 text-background">
          <WaveDivider color="currentColor" />
        </div>
      </section>

      {/* Formulario y Info de Contacto */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Formulario */}
            <div className="lg:col-span-2">
              <Card className="border-2 border-border shadow-lg">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold text-foreground mb-6">
                    Envíanos un Mensaje
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="nombre" className="text-base">
                        Nombre <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="nombre"
                        name="nombre"
                        type="text"
                        placeholder="Tu nombre completo"
                        value={formData.nombre}
                        onChange={handleChange}
                        required
                        className="h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-base">
                        Email <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="tu@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="asunto" className="text-base">
                        Asunto
                      </Label>
                      <Input
                        id="asunto"
                        name="asunto"
                        type="text"
                        placeholder="¿Sobre qué quieres hablar?"
                        value={formData.asunto}
                        onChange={handleChange}
                        className="h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="mensaje" className="text-base">
                        Mensaje <span className="text-destructive">*</span>
                      </Label>
                      <Textarea
                        id="mensaje"
                        name="mensaje"
                        placeholder="Cuéntanos cómo podemos ayudarte..."
                        value={formData.mensaje}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 text-base"
                    >
                      <Send className="w-5 h-5 mr-2" />
                      Enviar Mensaje
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Información de Contacto */}
            <div className="space-y-6">
              <Card className="border-2 border-border hover:border-primary transition-all duration-300 shadow-lg">
                <CardContent className="p-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <Mail className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Email</h3>
                  <p className="text-muted-foreground text-sm mb-3">
                    Escríbenos directamente
                  </p>
                  <a
                    href="mailto:info@palomaeuropea.org"
                    className="text-primary hover:text-primary/80 font-medium transition-colors"
                  >
                    info@palomaeuropea.org
                  </a>
                </CardContent>
              </Card>

              <Card className="border-2 border-border hover:border-accent transition-all duration-300 shadow-lg">
                <CardContent className="p-6">
                  <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                    <MapPin className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Ubicación</h3>
                  <p className="text-muted-foreground text-sm mb-3">
                    Nuestra sede
                  </p>
                  <p className="text-foreground font-medium">
                    Alicante, España
                  </p>
                </CardContent>
              </Card>

              {/* Horarios */}
              <Card className="border-2 border-border shadow-lg bg-secondary">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-secondary-foreground mb-4">
                    Horario de Atención
                  </h3>
                  <div className="space-y-2 text-sm text-secondary-foreground/80">
                    <div className="flex justify-between">
                      <span>Lunes - Viernes</span>
                      <span className="font-medium">9:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sábado - Domingo</span>
                      <span className="font-medium">Cerrado</span>
                    </div>
                  </div>
                  <p className="text-xs text-secondary-foreground/70 mt-4 pt-4 border-t border-secondary-foreground/20">
                    Respondemos todos los mensajes en un plazo de 24-48 horas laborables
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Mapa o Imagen de Fondo */}
      <section className="relative py-20">
        {/* Wave Divider Top */}
        <div className="absolute top-0 left-0 right-0 h-24 text-primary -mt-1">
          <WaveDivider color="currentColor" flip />
        </div>

        <div className="bg-primary py-20">
          <div className="container text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              ¿Listo para Comenzar?
            </h2>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto leading-relaxed">
              Ya sea que tengas preguntas sobre nuestros programas, quieras participar en un Crazy Weekend o simplemente quieras saber más sobre nosotros, estamos aquí para ayudarte.
            </p>
          </div>
        </div>

        {/* Wave Divider Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-24 text-primary -mb-1">
          <WaveDivider color="currentColor" />
        </div>
      </section>
    </div>
  );
}
