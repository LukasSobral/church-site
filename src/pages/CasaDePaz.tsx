import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Home, Users, Heart, Coffee, MapPin, Calendar } from "lucide-react";

const CasaDePaz = () => {
  const benefits = [
    {
      icon: <Users className="h-8 w-8" />,
      title: "Comunhão Íntima",
      description: "Relacionamentos mais profundos e autênticos em grupos pequenos",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Cuidado Mútuo",
      description: "Apoio emocional e espiritual em um ambiente acolhedor",
    },
    {
      icon: <Coffee className="h-8 w-8" />,
      title: "Ambiente Acolhedor",
      description: "Atmosfera descontraída e familiar nas casas dos membros",
    },
    {
      icon: <Home className="h-8 w-8" />,
      title: "Crescimento Espiritual",
      description: "Estudo bíblico aplicado e crescimento na fé junto aos irmãos",
    },
  ];

  const cells = [
    {
      region: "Região Central",
      address: "Rua das Flores, 456 - Centro",
      day: "Quartas-feiras",
      time: "19:30h",
      leader: "Casal João e Maria Silva",
    },
    {
      region: "Região Norte",
      address: "Av. Principal, 789 - Bairro Norte",
      day: "Quintas-feiras",
      time: "20:00h",
      leader: "Casal Pedro e Ana Santos",
    },
    {
      region: "Região Sul",
      address: "Rua do Sol, 321 - Bairro Sul",
      day: "Terças-feiras",
      time: "19:30h",
      leader: "Casal Paulo e Julia Oliveira",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-church-primary to-church-primary-dark text-white section-padding mt-20">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 mb-6">
            <Home className="h-10 w-10" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in">
            Casa de Paz
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto animate-slide-up">
            Células: onde a igreja acontece nos lares, criando conexões verdadeiras e crescimento espiritual
          </p>
        </div>
      </section>

      {/* What is Casa de Paz */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              O Que São as Casas de Paz?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Casas de Paz, também conhecidas como células, são pequenos grupos que se reúnem em lares 
              para compartilhar a vida, estudar a Bíblia, orar juntos e edificar uns aos outros na fé.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              É neste ambiente íntimo e acolhedor que os relacionamentos verdadeiros florescem e 
              o crescimento espiritual se torna mais profundo e real.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="card-hover border-border text-center">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    {benefit.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Available Cells */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            Encontre uma Casa de Paz Perto de Você
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cells.map((cell, index) => (
              <Card key={index} className="card-hover border-border overflow-hidden">
                <div className="bg-primary text-primary-foreground p-4">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    {cell.region}
                  </h3>
                </div>
                <CardContent className="p-6">
                  <div className="space-y-3 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Endereço:</p>
                      <p className="font-medium text-foreground">{cell.address}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span className="text-sm">
                        <span className="font-medium text-foreground">{cell.day}</span>
                        <span className="text-muted-foreground"> às {cell.time}</span>
                      </span>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Líderes:</p>
                      <p className="font-medium text-foreground">{cell.leader}</p>
                    </div>
                  </div>
                  <Button className="w-full">
                    Quero Participar
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">
              Como Funciona um Encontro
            </h2>
            <Card className="border-border">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                      1
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">Acolhida (15 min)</h4>
                      <p className="text-muted-foreground">
                        Momento de boas-vindas, café e conversa informal para quebrar o gelo
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                      2
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">Louvor (20 min)</h4>
                      <p className="text-muted-foreground">
                        Adoração a Deus através de músicas e cânticos
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                      3
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">Palavra (30 min)</h4>
                      <p className="text-muted-foreground">
                        Estudo bíblico interativo com discussão e aplicação prática
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                      4
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">Oração (15 min)</h4>
                      <p className="text-muted-foreground">
                        Compartilhamento de pedidos e momento de intercessão mútua
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                      5
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">Comunhão (20 min)</h4>
                      <p className="text-muted-foreground">
                        Lanche e conversa, fortalecendo os laços de amizade
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Faça Parte de uma Casa de Paz
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Experimente a alegria de pertencer a uma família espiritual que se importa com você
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
              Encontrar uma Célula
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary">
              Quero Liderar uma Célula
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CasaDePaz;
