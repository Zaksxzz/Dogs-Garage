import Link from 'next/link';
import { Logo } from './logo';

const navLinks = [
    { href: '/about', label: 'Sobre' },
    { href: '/services', label: 'Serviços' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contato' },
    { href: '/location', label: 'Localização' },
  ];

export function Footer() {
  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <Logo />
          </div>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-6 md:mb-0">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Dogs Garage. Todos os direitos reservados.</p>
          <p className="mt-2">Endereço: Tatuí - SP | CNPJ: 815815814858</p>
        </div>
      </div>
    </footer>
  );
}
