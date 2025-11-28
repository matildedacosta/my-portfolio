'use client';

import { TextCursor } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Props {
  text: string;
  loop?: boolean; // enables looping
  speed?: number; // typing speed (optional)
  deleteSpeed?: number; // deleting speed (optional)
  styles?: string;
}

export default function TypewriterText({
  text,
  loop = false,
  speed = 140,
  deleteSpeed = 100,
  styles,
}: Props) {
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [displayed, setDisplayed] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    if (!loop) {
      // No loop → simply type until complete
      if (index < text.length) {
        const timeout = setTimeout(() => {
          setDisplayed((prev) => prev + text[index]);
          setIndex(index + 1);
        }, speed);
        return () => clearTimeout(timeout);
      }
      return;
    }

    // Looping logic
    let timeout: NodeJS.Timeout;

    if (!isDeleting && index < text.length) {
      // Typing forward
      timeout = setTimeout(() => {
        setDisplayed(text.substring(0, index + 1));
        setIndex(index + 1);
      }, speed);
    } else if (isDeleting && index > 0) {
      // Deleting
      timeout = setTimeout(() => {
        setDisplayed(text.substring(0, index - 1));
        setIndex(index - 1);
      }, deleteSpeed);
    } else if (index === text.length) {
      // Pause at full text
      timeout = setTimeout(() => setIsDeleting(true), 1000);
    } else if (index === 0 && isDeleting) {
      // Start typing again
      setIsDeleting(false);
    }

    return () => clearTimeout(timeout);
  }, [index, isDeleting, loop, text, speed, deleteSpeed]);

  return (
    <span className={`inline-flex items-center ${styles}`}>
      {displayed}
      {showCursor && (
        <span className="inline-flex items-center animate-pulse ml-0.5">
          <TextCursor size={18} />
        </span>
      )}
    </span>
  );
}
