import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Wrench, Sparkles, CheckCircle, PaintRoller, ClipboardCheck } from 'lucide-react';
import Link from 'next/link';

const services = [
  {
    id: 'funilaria-pintura',
    icon: PaintRoller,
    title: 'Funilaria & Pintura',
    description: 'Devolvemos a aparência de novo ao seu carro. Nossos serviços de funilaria e pintura utilizam materiais de ponta e técnicas avançadas para reparar desde pequenos arranhões até grandes amassados, com um acabamento perfeito e duradouro.',
    features: ['Reparos em lataria e para-choques', 'Pintura automotiva completa ou parcial', 'Polimento e cristalização', 'Correspondência de cor computadorizada'],
  },
  {
    id: 'manutencao-motor',
    icon: Wrench,
    title: 'Manutenção de Motor',
    description: 'O coração do seu carro merece atenção especial. Somos especialistas em diagnóstico e reparo de todos os tipos de motores, garantindo performance, eficiência e longevidade. Do diagnóstico eletrônico à retífica completa.',
    features: ['Diagnóstico avançado de motor', 'Reparo de sistemas de injeção', 'Troca de correias e correntes', 'Retífica de motores'],
  },
  {
    id: 'revisao-completa',
    icon: ClipboardCheck,
    title: 'Revisão Completa',
    description: 'A prevenção é o melhor caminho para evitar surpresas desagradáveis. Nossas revisões completas inspecionam todos os sistemas vitais do seu veículo, como freios, suspensão, pneus, fluidos e parte elétrica, seguindo as recomendações do fabricante.',
    features: ['Check-up de mais de 50 itens', 'Troca de óleo e filtros', 'Inspeção de freios e suspensão', 'Diagnóstico eletrônico preventivo'],
  },
  {
    id: 'customizacao',
    icon: Sparkles,
    title: 'Customização',
    description: 'Quer um carro com a sua cara? Oferecemos projetos de customização para transformar seu veículo. Desde a instalação de rodas esportivas e suspensões especiais até upgrades de performance no motor, nós tornamos seu sonho realidade.',
    features: ['Instalação de rodas e pneus especiais', 'Upgrades de suspensão e freios', 'Projetos de aumento de potência', 'Customização de interior e exterior'],
  },
];

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-black">
          Serviços para sua Máquina
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Escolha o serviço perfeito para as necessidades do seu carro.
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
