import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';

const plans = [
  {
    name: 'Plano Patas Básicas',
    price: 'R$150',
    period: 'mês',
    description: 'O essencial para manter seu cão feliz e bem cuidado.',
    features: [
      '1 banho por mês',
      'Acesso à creche 1x por semana',
      'Socialização supervisionada',
      'Relatórios diários básicos',
    ],
    isPopular: false,
  },
  {
    name: 'Plano Golden Leash',
    price: 'R$280',
    period: 'mês',
    description: 'O pacote mais popular, com o equilíbrio perfeito de serviços.',
    features: [
      '2 banhos e 1 tosa higiênica por mês',
      'Acesso à creche 3x por semana',
      '1 aula de adestramento em grupo por mês',
      'Relatórios diários com fotos',
    ],
    isPopular: true,
  },
  {
    name: 'Plano Coleira de Diamante',
    price: 'R$450',
    period: 'mês',
    description: 'O tratamento VIP completo para o seu melhor amigo.',
    features: [
      '4 banhos e 2 tosas por mês',
      'Acesso ilimitado à creche',
      '2 aulas de adestramento particulares por mês',
      'Acompanhamento veterinário preventivo',
    ],
    isPopular: false,
  },
];

export default function PlansPage() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">
          Planos e Preços
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Escolha o plano perfeito para as necessidades do seu cão e do seu bolso.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
        {plans.map((plan) => (
          <Card key={plan.name} className={`flex flex-col h-full shadow-lg ${plan.isPopular ? 'border-primary border-2 shadow-primary/20' : ''}`}>
            {plan.isPopular && (
              <div className="bg-primary text-primary-foreground text-center py-1.5 text-sm font-bold rounded-t-lg">
                Mais Popular
              </div>
            )}
            <CardHeader className="text-center">
              <CardTitle className="font-headline text-2xl">{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="text-center mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">/{plan.period}</span>
              </div>
              <ul className="space-y-4">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button asChild className={`w-full ${plan.isPopular ? 'bg-primary' : 'bg-accent text-accent-foreground hover:bg-accent/90'}`} size="lg">
                <Link href="/contact">Contratar Plano</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
