import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface CharacterSpanProps {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

const CharacterSpan: React.FC<CharacterSpanProps> = ({ char, index, total, progress }) => {
  // Compute start/end ranges with a small overlap (index + 2) to ensure a smooth scrolling fade
  const start = index / total;
  const end = Math.min(1, (index + 2.5) / total);
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="opacity-0 pointer-events-none select-none">{char}</span>
      <motion.span style={{ opacity }} className="absolute left-0 top-0 select-none">
        {char}
      </motion.span>
    </span>
  );
};

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = "" }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(" ");
  
  // Map words to character indices to keep scroll mapping linear across the sentence
  let charCounter = 0;
  const wordsWithCharIndex = words.map(word => {
    const chars = word.split("");
    const result = {
      word,
      chars: chars.map((char) => ({
        char,
        globalIndex: charCounter++,
      }))
    };
    charCounter++; // Increment for space
    return result;
  });

  const totalChars = charCounter;

  return (
    <span ref={containerRef} className={`${className} inline-flex flex-wrap justify-center`}>
      {wordsWithCharIndex.map((wordData, wordIndex) => (
        <span key={wordIndex} className="inline-block whitespace-nowrap mr-[0.22em] select-none">
          {wordData.chars.map((charData) => (
            <CharacterSpan
              key={charData.globalIndex}
              char={charData.char}
              index={charData.globalIndex}
              total={totalChars}
              progress={scrollYProgress}
            />
          ))}
        </span>
      ))}
    </span>
  );
};
