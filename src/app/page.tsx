'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  type LucideIcon,
  Sparkles,
  Wind,
  Shield,
  Droplets,
  Star,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { placeholderImages } from '@/lib/images';
import { BackgroundPaths } from '@/components/ui/background-paths';
import { motion } from 'framer-motion';

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const services: Service[] = [
  {
    icon: Sparkles,
    title: 'Polimento Técnico',
    description: 'Restaure o brilho e a intensidade da cor do seu veículo, removendo imperfeições e riscos.',
  },
  {
    icon: Wind,
    title: 'Higienização Interna',
    description: 'Limpeza detalhada de estofados, carpetes e painéis para um ambiente livre de odores e bactérias.',
  },
  {
    icon: Shield,
    title: 'Vitrificação de Pintura',
    description: 'Crie uma camada de proteção duradoura contra raios UV, arranhões e agentes externos.',
  },
  {
    icon: Droplets,
    title: 'Lavagem Técnica',
    description: 'Cuidado detalhado que limpa cada parte do seu carro sem agredir a pintura, usando produtos específicos.',
  },
];

const testimonials = [
  {
    name: 'Bruno Henrique',
    avatar: 'BH',
    image: 'https://picsum.photos/seed/avatar1/100/100',
    text: 'Fiz o polimento técnico na Dogs Garage e o resultado foi surreal. Meu carro, que estava com a pintura gasta, agora brilha como se fosse zero km. Serviço impecável!',
  },
  {
    name: 'Giulia Michelan',
    avatar: 'GM',
    image: 'https://picsum.photos/seed/avatar2/100/100',
    text: 'A higienização interna que fizeram no meu carro foi transformadora. Tiraram manchas que eu achava impossíveis e o cheiro de novo voltou. Atendimento nota 10!',
  },
  {
    name: 'Alessandra Arruda',
    avatar: 'AA',
    image: 'https://picsum.photos/seed/avatar3/100/100',
    text: 'Optei pela vitrificação da pintura e não me arrependo. A lataria está protegida e com um brilho incrível. A água bate e escorre, facilitando muito a limpeza. Recomendo demais!',
  },
];

export default function Home() {
  const rafaelImage = placeholderImages.find((p) => p.id === 'rafael-michelan');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <BackgroundPaths title="Sua oficina de Estética Automotiva Para Todos Os Modelos">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Button asChild size="lg" className="rounded-full font-bold bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/services">
                Nossos Serviços <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
      </BackgroundPaths>


      {/* Services Section */}
      <section id="services" className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl md:text-5xl font-black">
              Nossos Serviços
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Tudo o que seu carro precisa para rodar com segurança e performance, em um só lugar.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="text-left p-4 transition-colors hover:bg-secondary h-full">
                    <CardHeader>
                      <div className="mb-4">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      <CardTitle className="font-headline font-bold text-xl">{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{service.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
          <div className="text-center mt-12">
              <Button asChild size="lg" variant="link" className="text-primary text-lg font-bold">
                  <Link href="/services">
                      Ver detalhes dos serviços <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
              </Button>
          </div>
        </div>
      </section>
      
      {/* About Section */}
      <section id="about" className="py-16 lg:py-32 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              className="order-2 md:order-1"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-headline text-4xl md:text-5xl font-black">
                Conheça o Especialista: Rafael Michelan
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">
                Com mais de 15 anos de experiência e uma paixão que transcende a profissão, Rafael Michelan é a alma da Dogs Garage. Sua abordagem combina técnica, transparência e um profundo conhecimento em estética automotiva para garantir que cada carro receba um tratamento de excelência.
              </p>
              <Button asChild variant="link" className="mt-6 p-0 text-primary text-lg font-bold">
                <Link href="/about">
                  Saiba mais sobre o Rafael <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
            <motion.div
              className="order-1 md:order-2 flex justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {rafaelImage && (
                 <div className="w-80 h-80 relative">
                   <Image
                     src={rafaelImage.imageUrl}
                     alt={rafaelImage.description}
                     width={320}
                     height={320}
                     className="rounded-lg object-cover"
                     data-ai-hint={rafaelImage.imageHint}
                   />
                 </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl md:text-5xl font-black">
              O que Nossos Clientes Dizem
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              A confiança de quem acelera com a gente é nosso maior combustível.
            </p>
          </div>
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <motion.div
                    className="p-1 h-full"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="flex flex-col justify-between h-full bg-secondary/30">
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-0.5 mb-2">
                          {Array(5)
                            .fill(0)
                            .map((_, i) => (
                              <Star
                                key={i}
                                className="h-5 w-5 text-destructive fill-destructive"
                              />
                            ))}
                        </div>
                        <p className="italic text-muted-foreground">
                          "{testimonial.text}"
                        </p>
                      </CardContent>
                      <CardHeader className="flex-row items-center gap-4">
                        <Avatar>
                          <AvatarImage
                            src={testimonial.image}
                            alt={testimonial.name}
                          />
                          <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-base font-bold">
                            {testimonial.name}
                          </CardTitle>
                        </div>
                      </CardHeader>
                    </Card>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="border-0 hover:bg-secondary"/>
            <CarouselNext className="border-0 hover:bg-secondary"/>
          </Carousel>
        </div>
      </section>
    </div>
  );
}
