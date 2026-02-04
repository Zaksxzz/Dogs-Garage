import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, Bone, HeartHandshake, Home as HomeIcon, Sparkles, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { placeholderImages } from '@/lib/images';

const services = [
  {
    id: 'banho-tosa',
    icon: <Sparkles className="w-10 h-10 text-primary" />,
    title: 'Banho & Tosa',
    longDescription: 'Oferecemos um serviço completo de banho e tosa que vai além da estética. Utilizamos produtos hipoalergênicos e adequados para cada tipo de pelagem, garantindo a saúde da pele e do pelo do seu cão. Nossos profissionais são treinados para lidar com cães de todos os portes e temperamentos, proporcionando uma experiência tranquila e positiva.',
    features: ['Banhos com produtos premium', 'Tosa higiênica e da raça', 'Hidratação de pelos', 'Corte de unhas e limpeza de ouvidos'],
    imageId: 'service-grooming',
  },
  {
    id: 'adestramento',
    icon: <Bone className="w-10 h-10 text-primary" />,
    title: 'Adestramento',
    longDescription: 'Nosso programa de adestramento, liderado por Rafael Michelan, utiliza métodos baseados em reforço positivo para ensinar comandos básicos e avançados, resolver problemas de comportamento e fortalecer a comunicação entre você e seu cão. As aulas podem ser individuais ou em grupo.',
    features: ['Adestramento básico e avançado', 'Socialização e resolução de problemas', 'Aulas em grupo ou particulares', 'Foco em reforço positivo'],
    imageId: 'service-training',
  },
  {
    id: 'cuidado-diario',
    icon: <HeartHandshake className="w-10 h-10 text-primary" />,
    title: 'Cuidado Diário (Creche)',
    longDescription: 'Nossa creche é o lugar ideal para o seu cão passar o dia enquanto você trabalha. Com um ambiente seguro, espaçoso e cheio de atividades, garantimos que seu pet terá muita diversão, exercícios e socialização com outros cães, sempre sob a supervisão de nossa equipe experiente.',
    features: ['Ampla área interna e externa', 'Atividades recreativas e de socialização', 'Supervisão constante por especialistas', 'Brinquedos interativos e ambiente climatizado'],
    imageId: 'service-daycare',
  },
  {
    id: 'hospedagem',
    icon: <HomeIcon className="w-10 h-10 text-primary" />,
    title: 'Hospedagem',
    longDescription: 'Quando você precisar viajar, pode contar com nosso hotel para cães. Oferecemos acomodações confortáveis e seguras, com rotina de passeios, alimentação nos horários corretos e muito carinho. Seu cão se sentirá em casa.',
    features: ['Acomodações individuais e confortáveis', 'Rotina de passeios e atividades', 'Alimentação personalizada e monitoramento 24h', 'Contato constante com o dono via fotos e vídeos'],
    imageId: 'service-hotel',
  },
];

export default function ServicesPage() {
    return (
        <div className="bg-background">
            <div className="container mx-auto px-4 py-16 lg:py-24">
                <div className="text-center mb-16">
                    <h1 className="font-headline text-4xl md:text-5xl font-bold">
                        Serviços para uma Vida Plena
                    </h1>
                    <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                        Na Dogs Garage, cada serviço é pensado para o bem-estar, saúde e felicidade do seu melhor amigo. Conheça em detalhes o que oferecemos.
                    </p>
                </div>

                <div className="space-y-20">
                    {services.map((service, index) => {
                        const image = placeholderImages.find(p => p.id === service.imageId);
                        const isReversed = index % 2 !== 0;

                        return (
                            <div key={service.id} id={service.id} className="grid md:grid-cols-2 items-center gap-12">
                                <div className={`relative aspect-[4/3] rounded-lg overflow-hidden shadow-xl group ${isReversed ? 'md:order-2' : ''}`}>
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
                                    <Button asChild className="!mt-8" size="lg">
                                        <Link href="/contact">
                                            Entre em Contato <ArrowRight className="ml-2 h-5 w-5" />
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
