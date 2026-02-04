import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, Wrench, Sparkles, CheckCircle, PaintRoller, ClipboardCheck } from 'lucide-react';
import Link from 'next/link';
import { placeholderImages } from '@/lib/images';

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

                <div className="space-y-20">
                    {services.map((service, index) => {
                        const image = placeholderImages.find(p => p.id === service.imageId);
                        const isReversed = index % 2 !== 0;

                        return (
                            <div key={service.id} id={service.id} className={`grid md:grid-cols-2 items-center gap-12 p-8 rounded-lg ${isReversed ? 'md:order-2 bg-transparent' : 'bg-secondary/30'}`}>
                                <div className={`relative aspect-[4/3] rounded-lg overflow-hidden group ${isReversed ? 'md:order-2' : ''}`}>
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
                                <div className={`space-y-4 ${isReversed ? 'md:order-1' : ''}`}>
                                    <div className="flex items-center gap-4">
                                        {service.icon}
                                        <h2 className="font-headline text-3xl font-bold">{service.title}</h2>
                                    </div>
                                    <p className="text-muted-foreground text-lg">{service.longDescription}</p>
                                    <ul className="space-y-3 pt-4">
                                        {service.features.map(feature => (
                                            <li key={feature} className="flex items-start gap-3">
                                                <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-1" />
                                                <span className="text-muted-foreground">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <Button asChild className="!mt-8 rounded-full font-bold" size="lg">
                                        <Link href="/contact">
                                            Solicitar Orçamento <ArrowRight className="ml-2 h-5 w-5" />
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
