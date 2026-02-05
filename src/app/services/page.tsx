import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Wind, Shield, Droplets, CheckCircle, type LucideIcon } from 'lucide-react';
import Link from 'next/link';

type Service = {
    id: string;
    icon: LucideIcon;
    title: string;
    description: string;
    features: string[];
}

const services: Service[] = [
  {
    id: 'polimento',
    icon: Sparkles,
    title: 'Polimento Técnico',
    description: 'Restaure o brilho e a intensidade da cor do seu veículo. Removemos imperfeições, riscos superficiais e hologramas, resultando em um acabamento espelhado e profundo.',
    features: ['Remoção de arranhões e redemoinhos', 'Restauração do brilho original', 'Aplicação de selantes e ceras', 'Acabamento de alto nível'],
  },
  {
    id: 'higienizacao',
    icon: Wind,
    title: 'Higienização Interna',
    description: 'Um ambiente interno limpo e livre de odores. Realizamos uma limpeza detalhada de estofados, carpetes, painéis e dutos de ar, eliminando ácaros, fungos e bactérias.',
    features: ['Limpeza profunda de bancos e carpetes', 'Eliminação de odores e manchas', 'Higienização do ar-condicionado', 'Proteção de plásticos e couro'],
  },
  {
    id: 'vitrificacao',
    icon: Shield,
    title: 'Vitrificação de Pintura',
    description: 'Proteção de longa duração para a pintura. A vitrificação cria uma camada que protege contra raios UV, seiva de árvores, fezes de pássaros e pequenos arranhões.',
    features: ['Proteção cerâmica de até 3 anos', 'Brilho intenso e efeito hidrofóbico', 'Resistência a riscos e químicos', 'Facilidade na limpeza diária'],
  },
  {
    id: 'lavagem-tecnica',
    icon: Droplets,
    title: 'Lavagem Técnica',
    description: 'Mais que uma simples lavagem, um cuidado detalhado. Utilizamos técnicas e produtos específicos para limpar cada parte do seu carro sem agredir a pintura.',
    features: ['Lavagem detalhada da carroceria', 'Limpeza de rodas e caixas de roda', 'Aspiração interna completa', 'Acabamento com cera rápida'],
  },
];

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-black">
          Nossos Serviços de Estética
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Oferecemos o que há de melhor para cuidar da aparência do seu carro.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <Card key={service.id} className={'flex flex-col h-full bg-card'}>
              <CardHeader className="text-center">
                  <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                      <Icon className="w-10 h-10 text-primary" />
                  </div>
                <CardTitle className="font-headline text-2xl font-bold pt-4">{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-4 text-muted-foreground">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button asChild className={'w-full rounded-full font-bold bg-accent text-accent-foreground hover:bg-accent/90'} size="lg">
                  <Link href="/contact">Contratar Serviço</Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
