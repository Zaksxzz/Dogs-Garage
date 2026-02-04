import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';

const plans = [
  {
    name: 'Plano Básico',
    price: 'R$180',
    period: 'revisão',
    description: 'O essencial para manter seu carro seguro e em dia.',
    features: [
      'Troca de óleo e filtro',
      'Verificação de fluidos',
      'Inspeção de freios',
      'Check-up de segurança com 20 itens',
    ],
    isPopular: false,
  },
  {
    name: 'Plano Performance',
    price: 'R$350',
    period: 'revisão',
    description: 'O pacote mais popular, com o equilíbrio perfeito de serviços.',
    features: [
      'Todos os itens do Plano Básico',
      'Alinhamento e balanceamento',
      'Limpeza do sistema de injeção',
      'Diagnóstico eletrônico completo',
    ],
    isPopular: true,
  },
  {
    name: 'Plano Premium',
    price: 'R$550',
    period: 'revisão',
    description: 'O tratamento VIP completo para o seu veículo.',
    features: [
      'Todos os itens do Plano Performance',
      'Troca do filtro de ar-condicionado',
      'Higienização do ar-condicionado',
      'Check-up premium com 50 itens',
    ],
    isPopular: false,
  },
];

export default function PlansPage() {
  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-black">
          Planos e Preços
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Escolha o plano de manutenção perfeito para as necessidades do seu carro.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
        {plans.map((plan) => (
          <Card key={plan.name} className={`flex flex-col h-full ${plan.isPopular ? 'border-primary border-2 bg-secondary/30' : 'bg-card'}`}>
            {plan.isPopular && (
              <div className="bg-primary text-primary-foreground text-center py-1.5 text-sm font-bold rounded-t-lg">
                Mais Popular
              </div>
            )}
            <CardHeader className="text-center">
              <CardTitle className="font-headline text-2xl font-bold">{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="text-center mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">/{plan.period}</span>
              </div>
              <ul className="space-y-4 text-muted-foreground">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button asChild className={`w-full rounded-full font-bold ${plan.isPopular ? 'bg-primary' : 'bg-accent text-accent-foreground hover:bg-accent/90'}`} size="lg">
                <Link href="/contact">Contratar Plano</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
