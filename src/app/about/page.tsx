import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { placeholderImages } from '@/lib/images';

export default function AboutPage() {
  const rafaelImage = placeholderImages.find(p => p.id === 'rafael-michelan-full');

  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">
            Sobre Rafael Michelan
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            A paixão e a expertise por trás da Dogs Garage.
          </p>
        </div>

        <Card className="overflow-hidden shadow-lg">
          <div className="grid md:grid-cols-3">
            <div className="md:col-span-1 relative min-h-[400px] md:min-h-0">
              {rafaelImage && (
                <Image
                  src={rafaelImage.imageUrl}
                  alt={rafaelImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={rafaelImage.imageHint}
                />
              )}
            </div>
            <div className="md:col-span-2">
              <CardHeader>
                <CardTitle className="font-headline text-3xl">Uma Vida Dedicada aos Cães</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  Rafael Michelan não é apenas um adestrador e cuidador de cães; ele é um verdadeiro entusiasta e estudioso do comportamento canino. Com mais de 15 anos de experiência, Rafael transformou seu amor por animais em uma carreira de sucesso, ajudando centenas de cães e seus donos a construírem uma relação de harmonia, respeito e felicidade.
                </p>
                
                <h3 className="font-headline text-xl text-foreground pt-4">Nossa Filosofia</h3>
                <p>
                  "Acredito que cada cão é um indivíduo com uma personalidade única. Meu método de trabalho se baseia no reforço positivo, na paciência e na compreensão das necessidades específicas de cada animal. O objetivo não é apenas ensinar comandos, mas construir uma comunicação clara e um vínculo de confiança inabalável entre o cão e sua família."
                </p>

                <h3 className="font-headline text-xl text-foreground pt-4">Experiência e Qualificações</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>Certificado em Comportamento Animal Avançado.</li>
                  <li>Especialista em Adestramento com Reforço Positivo.</li>
                  <li>Mais de 15 anos de experiência prática em creches e hotéis para cães.</li>
                  <li>Participante ativo de seminários e workshops internacionais sobre bem-estar canino.</li>
                </ul>
                <p className="pt-4">
                  Na Dogs Garage, seu melhor amigo está em mãos experientes e, acima de tudo, carinhosas.
                </p>
              </CardContent>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
