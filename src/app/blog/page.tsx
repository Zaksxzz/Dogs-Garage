'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Bot } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function BlogPage() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <motion.div
        className="max-w-3xl mx-auto text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}>
        <Bot className="w-16 h-16 mx-auto text-primary" />
        <h1 className="font-headline text-4xl md:text-5xl font-black mt-6">
          Blog Inteligente da Dogs Garage
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Bem-vindo ao nosso espaço de conteúdo, onde a inteligência artificial nos ajuda a criar posts, dicas e artigos sobre o universo automotivo. Explore tópicos sobre manutenção, performance, customização e as últimas novidades do mercado.
        </p>
        <p className="mt-4 text-lg text-muted-foreground">
          Use nossa ferramenta para gerar um post sobre o tópico de sua escolha!
        </p>
        <Button asChild size="lg" className="mt-8 rounded-full font-bold bg-accent hover:bg-accent/90 text-accent-foreground">
          <Link href="/blog/generate">
            Gerar Post com IA <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </motion.div>
    </div>
  );
}
