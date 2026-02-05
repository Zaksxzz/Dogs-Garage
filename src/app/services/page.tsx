import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Wrench, Sparkles, CheckCircle, PaintRoller, ClipboardCheck } from 'lucide-react';
import Link from 'next/link';
import { placeholderImages } from '@/lib/images';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

const services = [
  {
    id: 'funilaria-pintura',
    icon: <PaintRoller className="w-10 h-10 text-primary" />,
    title: 'Funilaria & Pintura',
    longDescription: 'Devolvemos a aparência de novo ao seu carro. Nossos serviços de funilaria e pintura utilizam materiais de ponta e técnicas avançadas para reparar desde pequenos arranhões até grandes amassados, com um acabamento perfeito e duradouro.',
    features: ['Reparos em lataria e para-choques', 'Pintura automotiva completa ou parcial', 'Polimento e cristalização', 'Correspondência de cor computadorizada'],
    imageId: 'service-painting',
  },
  {
    id: 'manutencao-motor',
    icon: <Wrench className="w-10 h-10 text-primary" />,
    title: 'Manutenção de Motor',
    longDescription: 'O coração do seu carro merece atenção especial. Somos especialistas em diagnóstico e reparo de todos os tipos de motores, garantindo performance, eficiência e longevidade. Do diagnóstico eletrônico à retífica completa.',
    features: ['Diagnóstico avançado de motor', 'Reparo de sistemas de injeção', 'Troca de correias e correntes', 'Retífica de motores'],
    imageId: 'service-engine',
  },
  {
    id: 'revisao-completa',
    icon: <ClipboardCheck className="w-10 h-10 text-primary" />,
    title: 'Revisão Completa',
    longDescription: 'A prevenção é o melhor caminho para evitar surpresas desagradáveis. Nossas revisões completas inspecionam todos os sistemas vitais do seu veículo, como freios, suspensão, pneus, fluidos e parte elétrica, seguindo as recomendações do fabricante.',
    features: ['Check-up de mais de 50 itens', 'Troca de óleo e filtros', 'Inspeção de freios e suspensão', 'Diagnóstico eletrônico preventivo'],
    imageId: 'service-checkup',
  },
  {
    id: 'customizacao',
    icon: <Sparkles className="w-10 h-10 text-primary" />,
    title: 'Customização',
    longDescription: 'Quer um carro com a sua cara? Oferecemos projetos de customização para transformar seu veículo. Desde a instalação de rodas esportivas e suspensões especiais até upgrades de performance no motor, nós tornamos seu sonho realidade.',
    features: ['Instalação de rodas e pneus especiais', 'Upgrades de suspensão e freios', 'Projetos de aumento de potência', 'Customização de interior e exterior'],
    imageId: 'service-custom',
  },
];

export default function ServicesPage() {
    return (
        <div className="bg-background">
            <div className="container mx-auto px-4 py-16 lg:py-24">
                <div className="text-center mb-16">
                    <h1 className="font-headline text-4xl md:text-5xl font-black">
                        Serviços para sua Máquina
                    </h1>
                    <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                        Na Dogs Garage, cada serviço é executado com precisão e paixão para garantir a máxima performance e segurança do seu veículo.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                    {services.map((service) => {
                        const image = placeholderImages.find(p => p.id === service.imageId);

                        return (
                            <Card key={service.id} id={service.id} className="flex flex-col h-full bg-secondary/30">
                                <div className="relative aspect-video rounded-t-lg overflow-hidden group">
                                    {image && (
                                        <Image
                                            src={image.imageUrl}
                                            alt={service.title}
                                            fill
                                            className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            data-ai-hint={image.imageHint}
                                        />
                                    )}
                                </div>
                                <CardHeader>
                                    <div className="flex items-center gap-4">
                                        {service.icon}
                                        <CardTitle className="font-headline text-2xl font-bold">{service.title}</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent className="flex-grow space-y-4">
                                    <p className="text-muted-foreground">{service.longDescription}</p>
                                    <ul className="space-y-3 pt-4">
                                        {service.features.map(feature => (
                                            <li key={feature} className="flex items-start gap-3">
                                                <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-1" />
                                                <span className="text-muted-foreground">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                                <CardFooter>
                                    <Button asChild className="w-full rounded-full font-bold bg-accent hover:bg-accent/90 text-accent-foreground" size="lg">
                                        <Link href="/contact">
                                            Solicitar Orçamento
                                        </Link>
                                    </Button>
                                </CardFooter>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
