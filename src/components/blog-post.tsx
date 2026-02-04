import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface BlogPostProps {
  title: string;
  content: string;
}

export function BlogPost({ title, content }: BlogPostProps) {
  return (
    <Card className="shadow-xl animate-in fade-in-50 duration-500">
      <CardHeader>
        <CardTitle className="font-headline text-3xl md:text-4xl">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="prose max-w-none text-foreground prose-headings:font-headline prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground">
           {content.split('\n').map((paragraph, index) => (
             <p key={index}>{paragraph}</p>
           ))}
        </div>
      </CardContent>
    </Card>
  );
}
