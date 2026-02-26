/*
Design: Optimismo Mediterráneo Orgánico
- Página para publicar oportunidades de escapadas
- Diseño dinámico y aventurero
- Cards para futuras oportunidades
*/

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users, Sparkles } from "lucide-react";
import { Link } from "wouter";
import WaveDivider from "@/components/WaveDivider";

export default function CrazyWeekends() {
  // Datos de ejemplo - en el futuro se pueden cargar dinámicamente
  const upcomingWeekends = [
    {
      id: 1,
      title: "Escapada a Lisboa",
      location: "Lisboa, Portugal",
      dates: "15-17 Marzo 2026",
      participants: "12-20 jóvenes",
      description: "Descubre la capital portuguesa, su cultura vibrante, gastronomía única y vistas impresionantes del Atlántico.",
      status: "Próximamente",
    },
    {
      id: 2,
      title: "Aventura en los Alpes",
      location: "Innsbruck, Austria",
      dates: "22-24 Marzo 2026",
      participants: "10-16 jóvenes",
      description: "Experiencia de montaña con senderismo, cultura alpina y conexión con la naturaleza en el corazón de los Alpes.",
      status: "Próximamente",
    },
    {
      id: 3,
      title: "Cultura en Praga",
      location: "Praga, República Checa",
      dates: "5-7 Abril 2026",
      participants: "15-25 jóvenes",
      description: "Sumérgete en la historia medieval, arquitectura gótica y la vida bohemia de una de las ciudades más bellas de Europa.",
      status: "Próximamente",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[500px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/VZWWoyZphRdc0EdC2QaTe9/sandbox/3KgANsUpw2oY4201cLJDjV-img-3_1771453907000_na1fn_Y3Jhenktd2Vla2VuZHMtYWR2ZW50dXJl.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvVlpXV295WnBoUmRjMEVkQzJRYVRlOS9zYW5kYm94LzNLZ0FOc1VwdzJvWTQyMDFjTEpEalYtaW1nLTNfMTc3MTQ1MzkwNzAwMF9uYTFmbl9ZM0poZW5rdGQyVmxhMlZ1WkhNdFlXUjJaVzUwZFhKbC5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=MdMc2J67FLbfm3hGGLth4Aeh72ZTCaxUAj38XwkwNnN-a48mmSs7P8GCBiiFDLFQbk-S1-9l4y0SRHYs5WfqYvuioSP0yGruPCPkNG1qcF0XlBfjIirpcHpQdMHHOJ0qvhRfaRg6fBG~QCaPhl79MqqAluSpw6uMkJkS8mGEXaOEzmlLBBSLaxcBE1KfRhKclCo07WIACkHuCMvHhgMIdIh9fEQLPzQhLhzl1y081cNuCsX2THu-Tq7boIvWIWAep3k~W4KHljQIDBtgVvWfLXhYC~IaSdlOX3xZeDJRhS3VP7PTcdMcndo9CB5t2XYKtpCRewk9lEcvYofDG6i8NQ__')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-accent/70 via-accent/50 to-background" />
        </div>

        {/* Hero Content */}
        <div className="container relative z-10 text-center py-20 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-white/90 px-4 py-2 rounded-full mb-6 shadow-lg">
            <Sparkles className="w-5 h-5 text-accent" />
            <span className="text-sm font-semibold text-accent">Nuevas Aventuras</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            Crazy Weekends
          </h1>
          <p className="text-xl md:text-2xl text-white/95 mb-8 max-w-3xl mx-auto drop-shadow-md font-medium">
            Escapadas cortas por Europa para jóvenes aventureros. Descubre nuevos destinos, culturas y amistades.
          </p>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0 h-24 text-background">
          <WaveDivider color="currentColor" />
        </div>
      </section>

      {/* ¿Qué son Crazy Weekends? */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              ¿Qué son los Crazy Weekends?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Los Crazy Weekends son escapadas de fin de semana diseñadas para jóvenes que quieren explorar Europa de forma accesible y divertida. Cada viaje combina turismo, actividades culturales y la oportunidad de conocer a otros jóvenes viajeros de diferentes países. Son experiencias cortas pero intensas que te dejarán recuerdos inolvidables.
            </p>
          </div>

          {/* Características */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="border-2 border-border hover:border-primary transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <Calendar className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">Fin de Semana</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Viajes de 2-3 días perfectos para desconectar sin perder mucho tiempo
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-border hover:border-accent transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-accent/10 rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">Grupos Pequeños</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Entre 10-25 participantes para crear conexiones auténticas
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-border hover:border-primary transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">Destinos Únicos</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Ciudades europeas seleccionadas por su cultura y accesibilidad
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Próximas Oportunidades */}
      <section className="relative py-20">
        {/* Wave Divider Top */}
        <div className="absolute top-0 left-0 right-0 h-24 text-secondary -mt-1">
          <WaveDivider color="currentColor" flip />
        </div>

        <div className="bg-secondary py-20">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-secondary-foreground mb-4">
                Próximas Escapadas
              </h2>
              <p className="text-lg text-secondary-foreground/80 max-w-2xl mx-auto">
                Estamos preparando nuevas aventuras. ¡Mantente atento a nuestras redes sociales y contacta con nosotros para más información!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {upcomingWeekends.map((weekend) => (
                <Card key={weekend.id} className="border-2 border-border hover:border-primary transition-all duration-300 hover:shadow-xl bg-background">
                  <CardHeader>
                    <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium mb-3 w-fit">
                      {weekend.status}
                    </div>
                    <CardTitle className="text-2xl text-foreground">{weekend.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-2 text-muted-foreground">
                      <MapPin size={18} className="mt-0.5 flex-shrink-0 text-primary" />
                      <span className="text-sm">{weekend.location}</span>
                    </div>
                    <div className="flex items-start gap-2 text-muted-foreground">
                      <Calendar size={18} className="mt-0.5 flex-shrink-0 text-primary" />
                      <span className="text-sm">{weekend.dates}</span>
                    </div>
                    <div className="flex items-start gap-2 text-muted-foreground">
                      <Users size={18} className="mt-0.5 flex-shrink-0 text-primary" />
                      <span className="text-sm">{weekend.participants}</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed pt-2 border-t border-border">
                      {weekend.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/contacto">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg">
                  Solicita Más Información
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Wave Divider Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-24 text-secondary -mb-1">
          <WaveDivider color="currentColor" />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              ¿Tienes preguntas sobre los Crazy Weekends?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Nuestro equipo está aquí para ayudarte a planificar tu próxima aventura europea.
            </p>
            <Link href="/contacto">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg text-lg px-10">
                Contáctanos
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
