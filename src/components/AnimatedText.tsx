import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

interface CharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedChar({ char, progress, range }: CharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block whitespace-pre">
      <span className="opacity-20">{char}</span>
      <motion.span style={{ opacity }} className="absolute left-0 top-0">
        {char}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export function AnimatedText({ text, className = '' }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  const totalChars = text.length;
  let runningIndex = 0;

  return (
    <p ref={ref} className={className}>
      {words.map((word, wi) => {
        const wordChars = word.split('').map((char) => {
          const start = runningIndex / totalChars;
          const end = (runningIndex + 1) / totalChars;
          runningIndex += 1;
          return <AnimatedChar key={runningIndex} char={char} progress={scrollYProgress} range={[start, end]} />;
        });

        // Account for space between words cleanly without splitting words across lines
        if (wi < words.length - 1) {
          runningIndex += 1;
        }

        return (
          <span key={`${word}-${wi}`} className="inline-block whitespace-nowrap">
            {wordChars}
            {wi < words.length - 1 ? '\u00A0' : ''}
          </span>
        );
      })}
    </p>
  );
}
