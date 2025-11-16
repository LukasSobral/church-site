import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Play, Calendar, User } from "lucide-react";

const Sermoes = () => {
  const sermons = [
    {
      title: "Fé Que Move Montanhas",
      preacher: "Pastor João Silva",
      date: "15 de Março, 2024",
      description: "Uma mensagem sobre como a fé genuína pode transformar circunstâncias impossíveis.",
      series: "Série: Fundamentos da Fé",
    },
    {
      title: "O Poder da Oração",
      preacher: "Pastora Maria Santos",
      date: "08 de Março, 2024",
      description: "Descobrindo o impacto transformador de uma vida de oração constante.",
      series: "Série: Vida Espiritual",
    },
    {
      title: "Vivendo em Comunidade",
      preacher: "Pastor Pedro Oliveira",
      date: "01 de Março, 2024",
      description: "O propósito de Deus para relacionamentos autênticos na igreja.",
      series: "Série: Igreja Viva",
    },
    {
      title: "Propósito e Chamado",
      preacher: "Pastor João Silva",
      date: "23 de Fevereiro, 2024",
      description: "Entendendo o plano único que Deus tem para cada um de nós.",
      series: "Série: Descobrindo Seu Propósito",
    },
    {
      title: "Gratidão em Todas as Circunstâncias",
      preacher: "Pastora Maria Santos",
      date: "16 de Fevereiro, 2024",
      description: "Cultivando um coração grato mesmo nos momentos difíceis.",
      series: "Série: Vida Abundante",
    },
    {
      title: "O Evangelho que Transforma",
      preacher: "Pastor Pedro Oliveira",
      date: "09 de Fevereiro, 2024",
      description: "O poder transformador da mensagem de Jesus Cristo.",
      series: "Série: Evangelho Eterno",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-primary/80 text-primary-foreground section-padding mt-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in">
            Sermões
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto animate-slide-up">
            Ouça as mensagens que têm transformado vidas e fortalecido a fé de nossa comunidade
          </p>
        </div>
      </section>

      {/* Latest Sermon */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Último Sermão</h2>
          <Card className="overflow-hidden border-border bg-card">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="bg-primary/10 flex items-center justify-center p-12">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary text-primary-foreground mb-4 cursor-pointer hover:scale-110 transition-transform">
                    <Play className="h-12 w-12" />
                  </div>
                  <p className="text-muted-foreground">Clique para assistir</p>
                </div>
              </div>
              <CardContent className="p-8 flex flex-col justify-center">
                <div className="text-sm text-primary font-semibold mb-2">{sermons[0].series}</div>
                <h3 className="text-3xl font-bold text-foreground mb-4">{sermons[0].title}</h3>
                <p className="text-muted-foreground mb-6">{sermons[0].description}</p>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>{sermons[0].preacher}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{sermons[0].date}</span>
                  </div>
                </div>
                <Button className="w-full md:w-auto">
                  <Play className="mr-2 h-4 w-4" />
                  Assistir Agora
                </Button>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>

      {/* Sermon Archive */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Sermões Anteriores</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sermons.slice(1).map((sermon, index) => (
              <Card key={index} className="card-hover border-border overflow-hidden">
                <div className="bg-primary/10 p-6 flex items-center justify-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground cursor-pointer hover:scale-110 transition-transform">
                    <Play className="h-8 w-8" />
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="text-xs text-primary font-semibold mb-2">{sermon.series}</div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{sermon.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{sermon.description}</p>
                  <div className="flex flex-col gap-2 text-xs text-muted-foreground mb-4">
                    <div className="flex items-center gap-2">
                      <User className="h-3 w-3" />
                      <span>{sermon.preacher}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3 w-3" />
                      <span>{sermon.date}</span>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                    Assistir
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Não Perca Nenhuma Mensagem
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Inscreva-se para receber notificações sobre novos sermões e conteúdos especiais
          </p>
          <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
            Inscrever-se
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Sermoes;
