'use client';

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { placeholderImages } from '@/lib/images';
import { motion } from 'framer-motion';

export default function AboutPage() {
  const rafaelImage = placeholderImages.find(p => p.id === 'rafael-michelan-full');
  const certificates = placeholderImages.filter(p => p.id.startsWith('certificate-'));

  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-black">
            Sobre Rafael Michelan
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            A paixão e a expertise por trás da Dogs Garage.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Card className="overflow-hidden bg-secondary/30">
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
                  <CardTitle className="font-headline text-3xl font-bold">Uma Vida Dedicada aos Detalhes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground">
                  <p>
                    Rafael Michelan é mais que um entusiasta de carros; ele é um especialista em estética automotiva, dedicado a realçar a beleza de cada veículo. Com mais de 15 anos de experiência, Rafael transformou sua paixão em uma arte, ajudando motoristas a terem carros com aparência impecável, valorizando cada detalhe.
                  </p>
                  
                  <h3 className="font-headline text-xl text-foreground pt-4 font-bold">Nossa Filosofia</h3>
                  <p>
                    "Acredito que cuidar da estética de um carro é uma forma de arte. Meu método de trabalho se baseia na transparência, na precisão e no uso de produtos e tecnologia de ponta. O objetivo é ir além do esperado, construindo uma relação de confiança e garantindo que seu carro receba o melhor tratamento estético possível."
                  </p>

                  <h3 className="font-headline text-xl text-foreground pt-4 font-bold">Experiência e Qualificações</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Especialista em Polimento Técnico e Estética Automotiva Avançada.</li>
                    <li>Certificado em Aplicação de Vitrificadores e Proteção de Pintura.</li>
                    <li>Mais de 15 anos de experiência prática em detalhamento e customização.</li>
                    <li>Participante ativo de feiras sobre as últimas tendências em cuidados automotivos.</li>
                  </ul>
                  <p className="pt-4">
                    Na Dogs Garage, seu carro está em mãos experientes que tratam cada detalhe com a paixão que ele merece.
                  </p>
                </CardContent>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      <motion.div 
        className="mt-16 lg:mt-24"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            Certificados Oficiais
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprovação da nossa busca constante por excelência e conhecimento técnico.
          </p>
        </div>

        <div className="flex justify-center">
          {certificates.slice(0, 1).map((cert) => (
            <Card key={cert.id} className="overflow-hidden group w-full max-w-sm">
              <div className="relative aspect-[210/297] bg-muted">
                <Image
                  src={cert.imageUrl}
                  alt={cert.description}
                  fill
                  className="object-contain transition-transform duration-300 ease-in-out group-hover:scale-105"
                  sizes="(max-width: 384px) 100vw, 384px"
                  data-ai-hint={cert.imageHint}
                />
              </div>
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground">{cert.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
