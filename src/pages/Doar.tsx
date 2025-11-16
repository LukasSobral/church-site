import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Heart, CreditCard, Building, Smartphone, Users } from "lucide-react";

const Doar = () => {
  const impactAreas = [
    {
      icon: <Users className="h-8 w-8" />,
      title: "Ação Social",
      description: "Apoio a famílias carentes, distribuição de alimentos e assistência comunitária",
    },
    {
      icon: <Building className="h-8 w-8" />,
      title: "Estrutura",
      description: "Manutenção e melhorias das instalações para melhor servir a comunidade",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Missões",
      description: "Envio e apoio a missionários levando o evangelho a outras regiões",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-primary/80 text-primary-foreground section-padding mt-20">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 mb-6">
            <Heart className="h-10 w-10" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in">
            Contribua com a Obra
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto animate-slide-up">
            Sua generosidade permite que continuemos impactando vidas e expandindo o Reino de Deus
          </p>
        </div>
      </section>

      {/* Why Give Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Por Que Doar?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              "Cada um dê conforme determinou em seu coração, não com pesar ou por obrigação, pois Deus ama quem dá com alegria." - 2 Coríntios 9:7
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Suas contribuições são fundamentais para que possamos continuar realizando a obra que Deus nos confiou. 
              Cada doação, independentemente do valor, faz diferença e é recebida com gratidão.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {impactAreas.map((area, index) => (
              <Card key={index} className="card-hover border-border">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    {area.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{area.title}</h3>
                  <p className="text-muted-foreground">{area.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How to Give Section */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            Como Contribuir
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* PIX */}
            <Card className="border-border overflow-hidden">
              <div className="bg-primary text-primary-foreground p-6 flex items-center gap-4">
                <Smartphone className="h-8 w-8" />
                <h3 className="text-2xl font-bold">PIX</h3>
              </div>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4">
                  Forma mais rápida e prática de contribuir
                </p>
                <div className="bg-secondary p-4 rounded-lg mb-4">
                  <p className="text-sm text-muted-foreground mb-2">Chave PIX (CNPJ):</p>
                  <p className="text-lg font-mono font-bold text-foreground">00.000.000/0001-00</p>
                </div>
                <Button className="w-full">
                  Copiar Chave PIX
                </Button>
              </CardContent>
            </Card>

            {/* Transferência */}
            <Card className="border-border overflow-hidden">
              <div className="bg-accent text-accent-foreground p-6 flex items-center gap-4">
                <Building className="h-8 w-8" />
                <h3 className="text-2xl font-bold">Transferência Bancária</h3>
              </div>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4">
                  Transferência ou depósito direto
                </p>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Banco:</p>
                    <p className="font-semibold text-foreground">Banco do Brasil</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Agência:</p>
                    <p className="font-semibold text-foreground">0000-0</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Conta Corrente:</p>
                    <p className="font-semibold text-foreground">00000-0</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">CNPJ:</p>
                    <p className="font-semibold text-foreground">00.000.000/0001-00</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Oferta Presencial */}
            <Card className="border-border overflow-hidden md:col-span-2">
              <div className="bg-church-primary text-white p-6 flex items-center gap-4">
                <CreditCard className="h-8 w-8" />
                <h3 className="text-2xl font-bold">Durante os Cultos</h3>
              </div>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4">
                  Você também pode contribuir presencialmente durante nossos cultos. Aceitamos dinheiro, cheque e cartões de crédito/débito.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button variant="outline">
                    Ver Horários dos Cultos
                  </Button>
                  <Button variant="outline">
                    Como Chegar
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Transparency Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
            <CardContent className="p-8 md:p-12 text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Transparência e Gratidão
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Valorizamos a confiança que você deposita em nós. Por isso, mantemos total transparência 
                na gestão dos recursos e compartilhamos regularmente relatórios de prestação de contas 
                com nossa comunidade.
              </p>
              <p className="text-primary font-semibold">
                Que Deus abençoe sua generosidade!
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Juntos Fazemos Mais
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Sua contribuição transforma vidas e expande o Reino de Deus
          </p>
          <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
            Fazer uma Doação Agora
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Doar;
