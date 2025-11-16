import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ministeriosHero from "@/assets/ministries-hero.jpg";
import { Users, Music, Baby, Heart, Book, Globe } from "lucide-react";

const Ministerios = () => {
  const ministries = [
    {
      icon: <Baby className="h-12 w-12" />,
      title: "Ministério Infantil",
      description: "Dedicado às crianças, ensinamos a Palavra de Deus de forma lúdica e criativa, plantando sementes de fé desde cedo.",
      color: "bg-blue-500",
    },
    {
      icon: <Music className="h-12 w-12" />,
      title: "Ministério de Louvor",
      description: "Pessoas que lideram a congregação em adoração através da música, criando um ambiente de louvor genuíno.",
      color: "bg-purple-500",
    },
    {
      icon: <Heart className="h-12 w-12" />,
      title: "Ministério de Mulheres",
      description: "Capacitamos e fortalecemos as mulheres através do estudo bíblico, comunhão e desenvolvimento espiritual.",
      color: "bg-pink-500",
    },
    {
      icon: <Users className="h-12 w-12" />,
      title: "Ministério de Jovens",
      description: "Focado em conectar os jovens com Deus através de encontros dinâmicos, retiros e atividades relevantes.",
      color: "bg-green-500",
    },
    {
      icon: <Book className="h-12 w-12" />,
      title: "Ministério de Ensino",
      description: "Aprofundamento na Palavra através de estudos bíblicos, cursos teológicos e grupos de discipulado.",
      color: "bg-orange-500",
    },
    {
      icon: <Globe className="h-12 w-12" />,
      title: "Ministério de Missões",
      description: "Levamos o evangelho além das quatro paredes da igreja através de projetos missionários e ação social.",
      color: "bg-teal-500",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden mt-20">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${ministeriosHero})` }}
        >
          <div className="absolute inset-0 hero-gradient"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Nossos Ministérios
          </h1>
          <p className="text-xl md:text-2xl text-white/90">
            Conheça os ministérios que fazem a nossa igreja acontecer! Cada um deles é uma parte vital do nosso corpo, trabalhando para servir a comunidade e espalhar o amor de Deus.
          </p>
        </div>
      </section>

      {/* Ministries Grid */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ministries.map((ministry, index) => (
              <Card key={index} className="card-hover border-border overflow-hidden">
                <div className={`${ministry.color} p-6 flex justify-center`}>
                  <div className="text-white">
                    {ministry.icon}
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-foreground">{ministry.title}</h3>
                  <p className="text-muted-foreground mb-4">{ministry.description}</p>
                  <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                    Saiba Mais
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-4">
          <Card className="bg-primary text-primary-foreground border-0">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Descubra Seu Chamado
              </h2>
              <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                Deus tem um propósito especial para você. Venha fazer parte de um de nossos ministérios e use seus dons para impactar vidas!
              </p>
              <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                Quero Participar
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Ministerios;
