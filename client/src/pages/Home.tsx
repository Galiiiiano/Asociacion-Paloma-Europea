/*
Design: Optimismo Mediterráneo Orgánico
- Hero con imagen generada de jóvenes europeos
- Secciones con divisores ondulados
- Paleta mediterránea cálida
- Animaciones fluidas
*/

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Plane, Users, Globe, Sparkles } from "lucide-react";
import WaveDivider from "@/components/WaveDivider";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/VZWWoyZphRdc0EdC2QaTe9/sandbox/3KgANsUpw2oY4201cLJDjV-img-1_1771453904000_na1fn_aGVyby15b3V0aC1ldXJvcGU.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvVlpXV295WnBoUmRjMEVkQzJRYVRlOS9zYW5kYm94LzNLZ0FOc1VwdzJvWTQyMDFjTEpEalYtaW1nLTFfMTc3MTQ1MzkwNDAwMF9uYTFmbl9hR1Z5YnkxNWIzVjBhQzFsZFhKdmNHVS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=XnK8T0hcGWhk72OOQpmofPl0rt51bOM-pnGxCh--gVA9H6O4c~-lfUIEbyKTMlqjYC48BcvZRbi1zRQG9K4ve5TLI-RQlRtgHgUkplN9Kzgx5TQ-48OlDnOksxgcYbraY7mIT9qLFL6IbueaKsagmeK07HjTCAJiDkxxyumxIUtQOxYiPDCdZG6rsOO7GjGUrxu0ZwfomfDjEWw8-9mz-CVa0negS1eOWCsA19BDC2PGPjWvG4~T9TSDDiUHUzLRsBwWzV~Ou4BbTWf5lRQjgzn5trVWnh0N1eO~0Od9ZjdVdNljCo4i5H2-FQxDacMx-4s92KyQ6LcTAxqpPAH91g__')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/40 to-background" />
        </div>

        {/* Hero Content */}
        <div className="container relative z-10 text-center py-20 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            Paloma Europea
          </h1>
          <p className="text-xl md:text-2xl text-white/95 mb-8 max-w-3xl mx-auto drop-shadow-md font-medium">
            Fomentando la participación juvenil a través de proyectos Erasmus+ en toda Europa
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/crazy-weekends">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg text-lg px-8">
                Descubre Crazy Weekends
              </Button>
            </Link>
            <Link href="/contacto">
              <Button size="lg" variant="outline" className="bg-white/95 hover:bg-white text-primary border-0 shadow-lg text-lg px-8">
                Contáctanos
              </Button>
            </Link>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0 h-24 text-background">
          <WaveDivider color="currentColor" />
        </div>
      </section>

      {/* Quiénes Somos Section */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              ¿Quiénes Somos?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Paloma Europea es una asociación sin ánimo de lucro con sede en Alicante, dedicada a impulsar la movilidad juvenil y la participación activa de jóvenes en proyectos europeos. A través del programa Erasmus+, creamos oportunidades para que los jóvenes descubran nuevas culturas, desarrollen habilidades y construyan redes internacionales que transforman vidas.
            </p>
          </div>

          {/* Valores Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-2 border-border hover:border-primary transition-all duration-300 hover:shadow-lg group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Globe className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">Movilidad Europea</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Facilitamos experiencias de intercambio cultural en toda Europa
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-border hover:border-accent transition-all duration-300 hover:shadow-lg group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-accent/10 rounded-full flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <Users className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">Participación Juvenil</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Empoderamos a jóvenes para que sean agentes de cambio social
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-border hover:border-primary transition-all duration-300 hover:shadow-lg group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Plane className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">Erasmus+ Juvenil</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Proyectos financiados que abren puertas a nuevas oportunidades
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-border hover:border-accent transition-all duration-300 hover:shadow-lg group">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-accent/10 rounded-full flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <Sparkles className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">Crecimiento Personal</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Desarrollamos competencias interculturales y habilidades para la vida
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Oportunidades Section */}
      <section className="relative py-20">
        {/* Wave Divider Top */}
        <div className="absolute top-0 left-0 right-0 h-24 text-secondary -mt-1">
          <WaveDivider color="currentColor" flip />
        </div>

        <div className="bg-secondary py-20">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <img
                  src="https://private-us-east-1.manuscdn.com/sessionFile/VZWWoyZphRdc0EdC2QaTe9/sandbox/3KgANsUpw2oY4201cLJDjV-img-2_1771453904000_na1fn_ZXJhc211cy1vcHBvcnR1bml0aWVz.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvVlpXV295WnBoUmRjMEVkQzJRYVRlOS9zYW5kYm94LzNLZ0FOc1VwdzJvWTQyMDFjTEpEalYtaW1nLTJfMTc3MTQ1MzkwNDAwMF9uYTFmbl9aWEpoYzIxMWN5MXZjSEJ2Y25SMWJtbDBhV1Z6LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=TN2Y-qjTsiCFzFKrk8fXT-LzWga-FJfo3IOnXUWy9alZpOnz5VtIYJPpoYUTzaPkbOBk-GBcE6ZummOXiqqKMezKyFvHLifTnO8VOQ0tZ01ITCmpimWmSkqW3ISF0ALdEKqR1e~6JgKNzS4pG5W5QrLqlKVLsutMWWs4e542z0VWdxEyYD-PPUiaFakq2MboeP7V1nn3eY2sspFJ8-8S~~RgayV1iyJ4hpDWReQ7r0f-B9xcRE7esVyZ6E7MQyiHTHK2hmLjT1Te-z02lhX0E8n7Ah79xrKLtjqZ3smFWZgCzg9~i1oSSxE6ljjYrpbGQ1Q5lcnZWNijrmc54iuAKQ__"
                  alt="Oportunidades Erasmus+"
                  className="w-full h-auto rounded-2xl shadow-xl"
                />
              </div>
              <div className="order-1 lg:order-2 space-y-6">
                <h2 className="text-4xl md:text-5xl font-bold text-secondary-foreground">
                  Nuestras Oportunidades
                </h2>
                <p className="text-lg text-secondary-foreground/80 leading-relaxed">
                  Desde intercambios juveniles hasta proyectos de voluntariado europeo, ofrecemos una amplia gama de programas diseñados para jóvenes de 18 a 30 años que quieren vivir experiencias transformadoras.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span className="text-secondary-foreground/80">
                      <strong className="text-secondary-foreground">Intercambios Juveniles:</strong> Proyectos de 5-21 días en diferentes países europeos
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span className="text-secondary-foreground/80">
                      <strong className="text-secondary-foreground">Formaciones:</strong> Cursos especializados para desarrollar competencias específicas
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span className="text-secondary-foreground/80">
                      <strong className="text-secondary-foreground">Crazy Weekends:</strong> Escapadas cortas para descubrir nuevos destinos europeos
                    </span>
                  </li>
                </ul>
                <Link href="/crazy-weekends">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground mt-4">
                    Ver Crazy Weekends
                  </Button>
                </Link>
              </div>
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
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-12 shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              ¿Listo para tu próxima aventura?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed">
              Únete a nuestra comunidad de jóvenes viajeros y descubre Europa de una manera única y transformadora.
            </p>
            <Link href="/contacto">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg text-lg px-10">
                Ponte en Contacto
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
