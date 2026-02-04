'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  generateDogCareBlogContent,
  type GenerateDogCareBlogContentOutput,
} from '@/ai/flows/generate-dog-care-blog-content';
import { useToast } from '@/hooks/use-toast';
import { BlogPost } from './blog-post';
import { Card, CardContent } from './ui/card';

const formSchema = z.object({
  topic: z.string().min(5, 'O tópico deve ter pelo menos 5 caracteres.'),
  keywords: z.string().min(3, 'As palavras-chave devem ter pelo menos 3 caracteres.'),
  style: z.string(),
  length: z.string(),
});

export function BlogGenerator() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] =
    useState<GenerateDogCareBlogContentOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topic: '',
      keywords: '',
      style: 'informativo',
      length: 'médio',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsGenerating(true);
    setGeneratedContent(null);
    try {
      const result = await generateDogCareBlogContent(values);
      setGeneratedContent(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Erro ao gerar conteúdo',
        description: 'Houve um problema ao se comunicar com a IA. Tente novamente.',
      });
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
        <Card className="shadow-lg">
            <CardContent className="p-8">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                        control={form.control}
                        name="topic"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Tópico do Post</FormLabel>
                            <FormControl>
                            <Input placeholder="Ex: Como escolher a melhor ração para filhotes" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="keywords"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Palavras-chave</FormLabel>
                            <FormControl>
                            <Input placeholder="Ex: ração, filhote, nutrição" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <div className="grid md:grid-cols-2 gap-8">
                        <FormField
                        control={form.control}
                        name="style"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Estilo de Escrita</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione um estilo" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                <SelectItem value="informativo">Informativo</SelectItem>
                                <SelectItem value="amigável">Amigável</SelectItem>
                                <SelectItem value="bem-humorado">Bem-humorado</SelectItem>
                                <SelectItem value="profissional">Profissional</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={form.control}
                        name="length"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Comprimento do Post</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione um comprimento" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                <SelectItem value="curto">Curto (~200 palavras)</SelectItem>
                                <SelectItem value="médio">Médio (~500 palavras)</SelectItem>
                                <SelectItem value="longo">Longo (~1000 palavras)</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    </div>
                    <Button type="submit" size="lg" disabled={isGenerating} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                        {isGenerating ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Gerando...
                        </>
                        ) : (
                        'Gerar Post'
                        )}
                    </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>

        {isGenerating && (
            <div className="text-center mt-12">
                <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
                <p className="mt-4 text-muted-foreground">Aguarde, a mágica está acontecendo...</p>
            </div>
        )}

        {generatedContent && (
            <div className="mt-12">
                <BlogPost title={generatedContent.title} content={generatedContent.content} />
            </div>
        )}
    </div>
  );
}
