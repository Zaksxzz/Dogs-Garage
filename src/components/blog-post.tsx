'use client';

import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { motion } from 'framer-motion';

interface BlogPostProps {
  title: string;
  content: string;
}

export function BlogPost({ title, content }: BlogPostProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="shadow-xl">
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
    </motion.div>
  );
}
