import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Calendar, Clock, MapPin, Heart } from "lucide-react";

const Pascoa = () => {
  const events = [
    {
      title: "Vigília da Páscoa",
      date: "Sexta-feira Santa",
      time: "19:00h",
      description: "Uma noite especial de oração, adoração e reflexão sobre o sacrifício de Cristo.",
    },
    {
      title: "Culto de Ressurreição",
      date: "Domingo de Páscoa",
      time: "08:00h e 18:00h",
      description: "Celebração da vitória de Cristo sobre a morte com louvor, mensagem e Santa Ceia.",
    },
    {
      title: "Café da Páscoa",
      date: "Domingo de Páscoa",
      time: "10:00h",
      description: "Momento de confraternização e comunhão após o culto matinal.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-accent to-accent/70 text-accent-foreground section-padding mt-20">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 mb-6">
            <Heart className="h-10 w-10" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in">
            Páscoa 2024
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto animate-slide-up">
            Celebre conosco a maior demonstração de amor: Cristo ressuscitou!
          </p>
        </div>
      </section>

      {/* Meaning Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              O Significado da Páscoa
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              A Páscoa é o momento mais importante do calendário cristão. É quando celebramos a ressurreição de Jesus Cristo, o evento que mudou a história da humanidade para sempre.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Através de Sua morte na cruz, Jesus pagou o preço pelos nossos pecados. E através de Sua ressurreição, Ele nos deu a garantia da vida eterna e esperança inabalável.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Este é um tempo de gratidão, celebração e renovação de nossa fé.
            </p>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            Programação Especial de Páscoa
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {events.map((event, index) => (
              <Card key={index} className="card-hover border-border">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent mb-4">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{event.title}</h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm">{event.time}</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground">{event.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto border-border overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="bg-accent/10 p-8 md:p-12 flex flex-col justify-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent text-accent-foreground mb-6">
                  <MapPin className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Localização</h3>
                <p className="text-muted-foreground mb-4">
                  Rua da Igreja, 123<br />
                  Bairro Centro<br />
                  CEP 00000-000
                </p>
                <Button variant="outline" className="w-full md:w-auto">
                  Ver no Mapa
                </Button>
              </div>
              <CardContent className="p-8 md:p-12">
                <h3 className="text-2xl font-bold text-foreground mb-4">Informações Importantes</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Haverá estacionamento disponível</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Ministério infantil funcionando normalmente</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Traga sua família e amigos</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    <span>Vista-se confortavelmente</span>
                  </li>
                </ul>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Venha Celebrar Conosco
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Você e sua família são muito bem-vindos para participar desta celebração especial
          </p>
          <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
            Confirmar Presença
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pascoa;
