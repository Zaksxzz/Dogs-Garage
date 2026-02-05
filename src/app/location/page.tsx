import { MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function LocationPage() {
  const address = "R. Caridade Terceira, 261 - Colina Verde, Tatuí - SP";
  const mapEmbedUrl = `https://maps.google.com/maps?q=Rua%20Caridade%20Terceira%20261,%20Tatu%C3%AD,%20SP&t=&z=17&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-black">
          Nossa Localização
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Venha nos visitar! Estamos prontos para receber você e seu veículo.
        </p>
      </div>

      <div className="grid md:grid-cols-5 gap-12 items-start">
        <div className="md:col-span-2">
            <Card className="bg-secondary/30">
                <CardHeader className="flex-row items-center gap-4">
                    <MapPin className="w-8 h-8 text-primary"/>
                    <div>
                        <CardTitle className="font-bold">Nosso Endereço</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{address}</p>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary font-bold hover:underline mt-4 inline-block"
                    >
                      Obter direções
                    </a>
                </CardContent>
            </Card>
        </div>

        <div className="md:col-span-3">
          <Card className="overflow-hidden">
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização da Dogs Garage no Google Maps"
              className="w-full"
            ></iframe>
          </Card>
        </div>
      </div>
    </div>
  );
}
