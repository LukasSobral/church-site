import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Heart, Users, BookOpen, ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-worship.jpg";

const Index = () => {
  const features = [
    {
      icon: <Calendar className="h-8 w-8" />,
      title: "Cultos Semanais",
      description: "Encontros de adoração e celebração toda semana",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Comunidade",
      description: "Um lugar de acolhimento e conexão genuína",
    },
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: "Ensino Bíblico",
      description: "Aprofunde-se na Palavra de Deus conosco",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Ação Social",
      description: "Fazendo diferença na vida das pessoas",
    },
  ];

  const schedule = [
    {
      day: "Domingo",
      time: "08:00h e 18:00h",
      title: "Culto de Celebração",
      description: "Venha adorar e celebrar a Deus conosco. Uma mensagem inspiradora e um tempo de louvor.",
    },
    {
      day: "Segunda-Feira",
      time: "19:30h",
      title: "Ensaio Teatral",
      description: "A arte que evangeliza. Junte-se a nós enquanto preparamos o próximo espetáculo da nossa igreja.",
    },
    {
      day: "Terça-Feira",
      time: "20:00h",
      title: "Celúla",
      description: "Um momento para aprofundar na Palavra e fortalecer a fé através da oração.",
    },
    {
      day: "Quinta-feira",
      time: "19:30h",
      title: "Culto de Liderança",
      description: "O poder do serviço está na nossa união. Vamos fortalecer nossa fé e nossa liderança.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 hero-gradient"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Bem-vindo à Igreja<br />Batista Nova Vida
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
            Um lugar para encontrar fé, esperança e comunidade.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 text-lg px-8">
              Assista ao Último Culto
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary text-lg px-8">
              Próximos Eventos
            </Button>
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 border-2 border-accent">
              💬 Converse Conosco
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="card-hover border-border bg-card">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Nossa Programação Semanal
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Venha participar dos nossos encontros e fazer parte desta família
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {schedule.map((item, index) => (
              <Card key={index} className="card-hover overflow-hidden bg-card border-border">
                <div className="bg-primary text-primary-foreground p-4">
                  <h3 className="text-xl font-bold">{item.day}</h3>
                  <p className="text-sm opacity-90">{item.time}</p>
                </div>
                <CardContent className="p-6">
                  <h4 className="text-lg font-semibold mb-3 text-foreground">{item.title}</h4>
                  <p className="text-muted-foreground mb-4">{item.description}</p>
                  <Button variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10 p-0">
                    Saiba mais <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Seja Parte da Nossa Comunidade
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Junte-se a nós e descubra um lugar onde você pode crescer na fé e fazer conexões verdadeiras
          </p>
          <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 text-lg px-8">
            Quero Visitar a Igreja
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
