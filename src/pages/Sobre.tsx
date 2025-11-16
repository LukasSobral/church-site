import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import churchInterior from "@/assets/church-interior.jpg";
import { Target, Heart, Eye, Users } from "lucide-react";

const Sobre = () => {
  const values = [
    {
      icon: <Heart className="h-10 w-10" />,
      title: "Amor",
      description: "Demonstramos o amor de Cristo em tudo o que fazemos",
    },
    {
      icon: <Users className="h-10 w-10" />,
      title: "Comunidade",
      description: "Valorizamos relacionamentos genuínos e acolhedores",
    },
    {
      icon: <Target className="h-10 w-10" />,
      title: "Propósito",
      description: "Vivemos com intencionalidade e direção divina",
    },
    {
      icon: <Eye className="h-10 w-10" />,
      title: "Visão",
      description: "Enxergamos além do presente com fé e esperança",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mt-20">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${churchInterior})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 animate-fade-in">
            Sobre Nós
          </h1>
          <p className="text-xl md:text-2xl text-white/90 animate-slide-up">
            Conheça nossa história, missão e valores
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center">
              Nossa História
            </h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="mb-4 leading-relaxed">
                A Igreja Batista Nova Vida nasceu do sonho de criar uma comunidade onde pessoas de todas as idades e backgrounds pudessem encontrar um lugar de pertencimento, crescimento espiritual e propósito.
              </p>
              <p className="mb-4 leading-relaxed">
                Fundada com o compromisso de ensinar a Palavra de Deus de forma relevante e aplicável à vida cotidiana, nos tornamos uma família que celebra juntos, serve juntos e cresce juntos na fé.
              </p>
              <p className="leading-relaxed">
                Hoje, continuamos firmes em nossa missão de fazer discípulos, alcançar a comunidade com o amor de Cristo e equipar cada pessoa para viver seu propósito divino.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-border">
              <CardContent className="p-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <Target className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Nossa Missão</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Ser uma igreja que transforma vidas através do evangelho de Jesus Cristo, formando discípulos maduros que impactam o mundo ao seu redor com amor, verdade e esperança.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <Eye className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Nossa Visão</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Ser uma comunidade de fé vibrante e acolhedora, conhecida por seu amor genuíno, adoração apaixonada e compromisso com o reino de Deus, alcançando nossa cidade e além com as boas novas.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            Nossos Valores
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="card-hover border-border text-center">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Liderança Pastoral
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Nossa liderança é comprometida em servir a igreja com humildade, sabedoria e dedicação, guiando o rebanho com amor pastoral e visão inspiradora.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Sobre;
