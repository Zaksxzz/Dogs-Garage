import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Wrench,
  Car,
  Shield,
  type LucideIcon,
  Cog,
  Sparkles,
  Wind,
  Droplets,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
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
    text: 'O pessoal da Dogs Garage é fera! Meu carro antigo estava com um problema no motor que ninguém resolvia. Eles não só acharam o defeito como deixaram o carro melhor que novo. Confiança total!',
  },
  {
    name: 'Giulia Michelan',
    avatar: 'GM',
    image: 'https://picsum.photos/seed/avatar2/100/100',
    text: 'Levei meu carro para uma revisão antes de viajar e o atendimento foi impecável. Transparentes, rápidos e com um preço justo. Virei cliente fiel.',
  },
  {
    name: 'Alessandra Arruda',
    avatar: 'AA',
    image: 'https://picsum.photos/seed/avatar3/100/100',
    text: 'Fiz a pintura e funilaria do meu carro na Dogs Garage e o resultado ficou espetacular. O carro parece que acabou de sair da concessionária. Trabalho de artista!',
  },
];

export default function Home() {
  const rafaelImage = placeholderImages.find((p) => p.id === 'rafael-michelan');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[70vh] md:h-[90vh] bg-background overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute bg-primary/10 rounded-full blur-3xl opacity-40 animate-pulse -top-24 -left-24 w-96 h-96"></div>
          <div 
            className="absolute bg-accent/10 rounded-full blur-3xl opacity-40 animate-pulse -bottom-24 -right-24 w-96 h-96"
            style={{ animationDelay: '2s' }}
          ></div>
          
          {/* Floating Automotive Icons */}
          <Wrench
            className="absolute top-1/4 left-[15%] h-16 w-16 text-primary/10 animate-float"
            style={{ animationDuration: '8s' }}
          />
          <Car
            className="absolute top-1/2 right-[15%] h-24 w-24 text-primary/5 animate-float"
            style={{ animationDuration: '12s', animationDelay: '2s' }}
          />
          <Cog
            className="absolute bottom-1/4 left-[20%] h-20 w-20 text-primary/10 animate-float"
            style={{ animationDuration: '10s' }}
          />
          <Wrench
            className="absolute bottom-[30%] right-[10%] h-12 w-12 text-primary/10 animate-float transform -scale-x-100"
            style={{ animationDuration: '9s', animationDelay: '1s' }}
          />
          <Car
            className="absolute top-[15%] right-[40%] h-16 w-16 text-primary/5 animate-float"
            style={{ animationDuration: '14s', animationDelay: '3s' }}
          />
          <Cog
            className="absolute top-[60%] left-[45%] h-12 w-12 text-primary/10 animate-float"
            style={{ animationDuration: '7s', animationDelay: '1s' }}
          />
        </div>
        
        <div className="relative h-full flex flex-col items-center justify-center text-center p-8 text-foreground">
          <div className="max-w-4xl mx-auto">
            <h1 className="font-headline text-5xl md:text-7xl font-black tracking-tight">
              Sua Oficina de Confiança para Todos os Modelos
            </h1>
            <p className="mt-6 text-lg md:text-xl max-w-2xl mx-auto text-muted-foreground">
              Na Dogs Garage, combinamos paixão e expertise para oferecer os
              melhores serviços para o seu carro.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <Button asChild size="lg" className="rounded-full font-bold bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/services">
                  Nossos Serviços <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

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
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Card key={service.title} className="text-left p-4 transition-colors hover:bg-secondary">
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
            <div className="order-2 md:order-1">
              <h2 className="font-headline text-4xl md:text-5xl font-black">
                Conheça o Especialista: Rafael Michelan
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">
                Com mais de 15 anos de experiência e uma paixão que transcende a profissão, Rafael Michelan é a alma da Dogs Garage. Sua abordagem combina técnica, transparência e um profundo conhecimento de mecânica para garantir que cada carro receba um tratamento de excelência.
              </p>
              <Button asChild variant="link" className="mt-6 p-0 text-primary text-lg font-bold">
                <Link href="/about">
                  Saiba mais sobre o Rafael <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="order-1 md:order-2 flex justify-center">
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
            </div>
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
                  <div className="p-1 h-full">
                    <Card className="flex flex-col justify-between h-full bg-secondary/30">
                      <CardContent className="pt-6">
                        <p className="italic text-muted-foreground">"{testimonial.text}"</p>
                      </CardContent>
                      <CardHeader className="flex-row items-center gap-4">
                        <Avatar>
                          <AvatarImage src={testimonial.image} alt={testimonial.name} />
                          <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-base font-bold">{testimonial.name}</CardTitle>
                        </div>
                      </CardHeader>
                    </Card>
                  </div>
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
