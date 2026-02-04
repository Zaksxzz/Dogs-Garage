import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Bone,
  HeartHandshake,
  Home as HomeIcon,
  Sparkles,
  ClipboardList,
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
    icon: <Sparkles className="w-8 h-8 text-primary" />,
    title: 'Banho & Tosa',
    description:
      'Estilo e higiene para o seu pet, com produtos de alta qualidade e profissionais carinhosos.',
  },
  {
    icon: <Bone className="w-8 h-8 text-primary" />,
    title: 'Adestramento',
    description:
      'Técnicas de reforço positivo para ensinar bons comportamentos e fortalecer seu vínculo.',
  },
  {
    icon: <HeartHandshake className="w-8 h-8 text-primary" />,
    title: 'Cuidado Diário',
    description:
      'Um dia divertido e seguro para seu cão em nossa creche, com muitas atividades e socialização.',
  },
  {
    icon: <HomeIcon className="w-8 h-8 text-primary" />,
    title: 'Hospedagem',
    description:
      'Seu melhor amigo em um lar longe de casa, com conforto, segurança e muito carinho.',
  },
];

const testimonials = [
  {
    name: 'Carla Silva',
    avatar: 'CS',
    image: 'https://picsum.photos/seed/avatar1/100/100',
    text: 'O Rafael é incrível! Meu cachorro, Tobby, nunca esteve tão feliz e bem-comportado. O serviço de adestramento transformou nossa rotina. Recomendo de olhos fechados!',
  },
  {
    name: 'João Pereira',
    avatar: 'JP',
    image: 'https://picsum.photos/seed/avatar2/100/100',
    text: 'Deixo minha labradora, a Luna, na creche da Dogs Garage sempre que viajo. Tenho total confiança na equipe. Eles cuidam dela como se fosse da família.',
  },
  {
    name: 'Mariana Costa',
    avatar: 'MC',
    image: 'https://picsum.photos/seed/avatar3/100/100',
    text: 'O serviço de banho e tosa é impecável. O pelo do meu spitz alemão fica perfeito e ele volta super cheiroso e tranquilo. A melhor da cidade!',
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
      <section className="relative w-full h-[60vh] md:h-[80vh]">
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
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="relative h-full flex flex-col items-center justify-end text-center p-8 text-foreground">
          <div className="max-w-4xl mx-auto pb-12">
            <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight">
              Cuidado Premium para o Seu Melhor Amigo
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
              Na Dogs Garage, combinamos paixão e expertise para oferecer os
              melhores serviços para o seu cão.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/services">
                  Nossos Serviços <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10 hover:text-primary">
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
            <h2 className="font-headline text-3xl md:text-4xl font-bold">
              Nossos Serviços
            </h2>
            <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
              Tudo o que seu cão precisa para uma vida feliz e saudável, em um
              só lugar.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <Card key={service.title} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="flex justify-center mb-4">{service.icon}</div>
                  <CardTitle className="font-headline">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
              <Button asChild size="lg" variant="link" className="text-primary text-lg">
                  <Link href="/services">
                      Ver detalhes dos serviços <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
              </Button>
          </div>
        </div>
      </section>
      
      {/* About Section */}
      <section id="about" className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">
                Conheça o Especialista: Rafael Michelan
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Com mais de 15 anos de experiência e uma paixão que transcende a profissão, Rafael Michelan é a alma da Dogs Garage. Sua abordagem combina técnica, paciência e um profundo amor pelos animais, garantindo que cada cão receba um tratamento individualizado e eficaz.
              </p>
              <Button asChild variant="link" className="mt-4 p-0 text-primary text-lg">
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
                     className="rounded-full object-cover shadow-2xl"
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
            <h2 className="font-headline text-3xl md:text-4xl font-bold">
              O que Nossos Clientes Dizem
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              A confiança de quem nos conhece é nossa maior recompensa.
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
                    <Card className="flex flex-col justify-between h-full">
                      <CardContent className="pt-6">
                        <p className="italic">"{testimonial.text}"</p>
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
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>
      
      {/* Gallery Preview */}
      <section id="gallery-preview" className="py-16 lg:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            Momentos Felizes na Dogs Garage
          </h2>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
            Uma espiada nos nossos clientes de quatro patas aproveitando o dia.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {galleryImages.map((image) => (
              <div key={image.id} className="relative aspect-square rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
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
          <Button asChild size="lg" variant="outline" className="mt-12 border-primary text-primary hover:bg-primary/10 hover:text-primary">
            <Link href="/gallery">Ver Galeria Completa</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
