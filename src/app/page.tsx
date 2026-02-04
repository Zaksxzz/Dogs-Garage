import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Wrench,
  Gauge,
  Car,
  Shield,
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

const services = [
  {
    icon: <Wrench className="w-8 h-8 text-primary" />,
    title: 'Mecânica Geral',
    description:
      'Diagnóstico e reparo de motores, freios, suspensão e mais, com peças de alta qualidade.',
  },
  {
    icon: <Gauge className="w-8 h-8 text-primary" />,
    title: 'Performance',
    description:
      'Extraia o máximo do seu carro com nossos serviços de preparação e customização.',
  },
  {
    icon: <Car className="w-8 h-8 text-primary" />,
    title: 'Funilaria e Pintura',
    description:
      'Recuperação de lataria e pintura com acabamento impecável para seu carro parecer novo.',
  },
  {
    icon: <Shield className="w-8 h-8 text-primary" />,
    title: 'Revisão Preventiva',
    description:
      'Garanta a segurança e a durabilidade do seu veículo com nossos check-ups completos.',
  },
];

const testimonials = [
  {
    name: 'Carlos Almeida',
    avatar: 'CA',
    image: 'https://picsum.photos/seed/avatar1/100/100',
    text: 'O pessoal da Dogs Garage é fera! Meu carro antigo estava com um problema no motor que ninguém resolvia. Eles não só acharam o defeito como deixaram o carro melhor que novo. Confiança total!',
  },
  {
    name: 'Juliana Lima',
    avatar: 'JL',
    image: 'https://picsum.photos/seed/avatar2/100/100',
    text: 'Levei meu carro para uma revisão antes de viajar e o atendimento foi impecável. Transparentes, rápidos e com um preço justo. Virei cliente fiel.',
  },
  {
    name: 'Ricardo Souza',
    avatar: 'RS',
    image: 'https://picsum.photos/seed/avatar3/100/100',
    text: 'Fiz a pintura e funilaria do meu carro na Dogs Garage e o resultado ficou espetacular. O carro parece que acabou de sair da concessionária. Trabalho de artista!',
  },
];

export default function Home() {
  const heroImage = placeholderImages.find((p) => p.id === 'hero');
  const rafaelImage = placeholderImages.find((p) => p.id === 'rafael-michelan');
  const galleryImages = placeholderImages.filter((p) =>
    p.id.startsWith('gallery-')
  ).slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[70vh] md:h-[90vh]">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="relative h-full flex flex-col items-center justify-end text-center p-8 text-foreground">
          <div className="max-w-4xl mx-auto pb-12">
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
              <Button asChild size="lg" variant="outline" className="rounded-full font-bold border-primary text-primary hover:bg-primary/10 hover:text-primary">
                <Link href="/plans">
                  Conheça os Planos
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
            {services.map((service) => (
              <Card key={service.title} className="text-left p-4 transition-colors hover:bg-secondary">
                <CardHeader>
                  <div className="mb-4">{service.icon}</div>
                  <CardTitle className="font-headline font-bold text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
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
      <section id="about" className="py-16 lg:py-24 bg-secondary/30">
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
                     className="rounded-full object-cover"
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
      
      {/* Gallery Preview */}
      <section id="gallery-preview" className="py-16 lg:py-24 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-4xl md:text-5xl font-black">
            Nossos Projetos em Destaque
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Uma espiada em alguns dos carros que passaram por nossa garagem.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {galleryImages.map((image) => (
              <div key={image.id} className="relative aspect-square rounded-lg overflow-hidden">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  fill
                  className="object-cover"
                  data-ai-hint={image.imageHint}
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>
          <Button asChild size="lg" variant="outline" className="mt-12 rounded-full font-bold border-primary text-primary hover:bg-primary/10 hover:text-primary">
            <Link href="/gallery">Ver Galeria Completa</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
