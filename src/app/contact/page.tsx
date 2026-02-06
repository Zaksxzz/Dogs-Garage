'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'O nome deve ter pelo menos 2 caracteres.',
  }),
  email: z.string().email({
    message: 'Por favor, insira um email válido.',
  }),
  subject: z.string().min(5, {
    message: 'O assunto deve ter pelo menos 5 caracteres.',
  }),
  message: z.string().min(10, {
    message: 'A mensagem deve ter pelo menos 10 caracteres.',
  }),
});

export default function ContactPage() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: 'Mensagem Enviada!',
      description: 'Obrigado por entrar em contato. Responderemos em breve.',
    });
    form.reset();
  }

  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
       <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-black">
          Entre em Contato
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Tem alguma dúvida ou quer agendar um serviço? Fale conosco!
        </p>
      </div>

      <div className="grid md:grid-cols-5 gap-12">
        <motion.div
          className="md:col-span-2 space-y-8"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
            <Card className="bg-secondary/30">
                <CardHeader className="flex-row items-center gap-4">
                    <Mail className="w-8 h-8 text-primary"/>
                    <div>
                        <CardTitle className="font-bold">Email</CardTitle>
                        <CardDescription>Para dúvidas e orçamentos</CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <a href="mailto:RafaelMichelanDG@gmail.com" className="text-primary hover:underline font-bold">
                        RafaelMichelanDG@gmail.com
                    </a>
                </CardContent>
            </Card>
            <Card className="bg-secondary/30">
                <CardHeader className="flex-row items-center gap-4">
                    <Phone className="w-8 h-8 text-primary"/>
                    <div>
                        <CardTitle className="font-bold">Telefone</CardTitle>
                        <CardDescription>Atendimento de seg. a sex.</CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <a href="tel:+5515997469523" className="text-primary hover:underline font-bold">
                        +55 (15) 99746-9523
                    </a>
                </CardContent>
            </Card>
        </motion.div>

        <motion.div
          className="md:col-span-3"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="font-bold">Envie sua mensagem</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Seu Nome</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Seu Email</FormLabel>
                        <FormControl>
                          <Input placeholder="seu@email.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Assunto</FormLabel>
                        <FormControl>
                          <Input placeholder="Orçamento para revisão..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Sua Mensagem</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Escreva sua mensagem aqui..."
                            className="min-h-[150px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" size="lg" className="w-full rounded-full font-bold bg-accent hover:bg-accent/90 text-accent-foreground">
                    Enviar Mensagem
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
