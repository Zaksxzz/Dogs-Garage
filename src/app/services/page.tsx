'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Wind, Shield, Droplets, CheckCircle, Cog, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { motion } from 'framer-motion';

type Service = {
    id: string;
    icon: LucideIcon;
    title: string;
    description: string;
    features: string[];
    price: number;
}

const services: Service[] = [
  {
    id: 'polimento',
    icon: Sparkles,
    title: 'Polimento Técnico',
    description: 'Restaure o brilho e a intensidade da cor do seu veículo. Removemos imperfeições, riscos superficiais e hologramas, resultando em um acabamento espelhado e profundo.',
    features: ['Remoção de arranhões e redemoinhos', 'Restauração do brilho original', 'Aplicação de selantes e ceras', 'Acabamento de alto nível'],
    price: 670.00,
  },
  {
    id: 'higienizacao',
    icon: Wind,
    title: 'Higienização Interna',
    description: 'Um ambiente interno limpo e livre de odores. Realizamos uma limpeza detalhada de estofados, carpetes, painéis e dutos de ar, eliminando ácaros, fungos e bactérias.',
    features: ['Limpeza profunda de bancos e carpetes', 'Eliminação de odores e manchas', 'Higienização do ar-condicionado', 'Proteção de plásticos e couro'],
    price: 429.00,
  },
  {
    id: 'vitrificacao',
    icon: Shield,
    title: 'Vitrificação de Pintura',
    description: 'Proteção de longa duração para a pintura. A vitrificação cria uma camada que protege contra raios UV, seiva de árvores, fezes de pássaros e pequenos arranhões.',
    features: ['Proteção cerâmica de até 3 anos', 'Brilho intenso e efeito hidrofóbico', 'Resistência a riscos e químicos', 'Facilidade na limpeza diária'],
    price: 899.00,
  },
  {
    id: 'lavagem-tecnica',
    icon: Droplets,
    title: 'Lavagem Técnica',
    description: 'Mais que uma simples lavagem, um cuidado detalhado. Utilizamos técnicas e produtos específicos para limpar cada parte do seu carro sem agredir a pintura.',
    features: ['Lavagem detalhada da carroceria', 'Limpeza de rodas e caixas de roda', 'Aspiração interna completa', 'Acabamento com cera rápida'],
    price: 339.00,
  },
];

export default function ServicesPage() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const handleServiceToggle = (serviceId: string) => {
    setSelectedServices(prev =>
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const total = selectedServices.reduce((acc, serviceId) => {
    const service = services.find(s => s.id === serviceId);
    return acc + (service?.price || 0);
  }, 0);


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
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.id}
              className="h-full"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className={'flex flex-col h-full bg-card'}>
                <CardHeader className="text-center">
                    <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                        <Icon className="w-10 h-10 text-primary" />
                    </div>
                  <CardTitle className="font-headline text-2xl font-bold pt-4">{service.title}</CardTitle>
                  <p className="text-2xl font-bold text-primary">
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(service.price)}
                  </p>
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
            </motion.div>
          );
        })}
      </div>

      <motion.div className="mt-16"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <Card className="bg-card border-primary border-2 shadow-lg">
            <CardHeader className="text-center">
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                    <Cog className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="font-headline text-3xl font-bold pt-4">Plano Personalizado</CardTitle>
                <CardDescription>Monte o pacote de serviços ideal para o seu carro. Selecione as opções abaixo.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                    {services.map(service => (
                        <div key={service.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors">
                            <Checkbox
                                id={`custom-${service.id}`}
                                onCheckedChange={() => handleServiceToggle(service.id)}
                                checked={selectedServices.includes(service.id)}
                                className="h-5 w-5"
                            />
                             <Label htmlFor={`custom-${service.id}`} className="text-base font-medium cursor-pointer flex-1">
                                <span>{service.title}</span>
                            </Label>
                        </div>
                    ))}
                </div>
            </CardContent>
            <CardFooter className="flex-col gap-4 pt-6">
                <div className="text-lg font-bold">
                    Total: <span className="text-primary">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(total)}</span>
                </div>
                <Button asChild className={'w-full max-w-md rounded-full font-bold bg-primary'} size="lg" disabled={selectedServices.length === 0}>
                    <Link href="/contact">Contratar Serviços Selecionados</Link>
                </Button>
                {selectedServices.length === 0 && <p className="text-sm text-muted-foreground">Selecione pelo menos um serviço.</p>}
            </CardFooter>
        </Card>
      </motion.div>

    </div>
  );
}
