'use client';

import { BlogGenerator } from "@/components/blog-generator";
import { motion } from "framer-motion";

export default function GenerateBlogPage() {
    return (
        <div className="container mx-auto px-4 py-16 lg:py-24">
             <div className="text-center mb-12">
                <h1 className="font-headline text-4xl md:text-5xl font-black">
                    Gerador de Conteúdo com IA
                </h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                    Preencha os campos abaixo para que nossa inteligência artificial crie um post exclusivo para você sobre cuidados com carros.
                </p>
            </div>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
            >
                <BlogGenerator />
            </motion.div>
        </div>
    )
}
