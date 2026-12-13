import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

type ElementTag = 'div' | 'section' | 'article' | 'header' | 'p' | 'span' | 'h1' | 'h2';

const motionMap = {
  div: motion.create('div'),
  section: motion.create('section'),
  article: motion.create('article'),
  header: motion.create('header'),
  p: motion.create('p'),
  span: motion.create('span'),
  h1: motion.create('h1'),
  h2: motion.create('h2'),
};

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
  as?: ElementTag;
}

export function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className = '',
  as = 'div',
}: FadeInProps) {
  const Component = motionMap[as];

  return (
    <Component
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </Component>
  );
}
