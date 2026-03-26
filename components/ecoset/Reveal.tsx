'use client';

import { ElementType, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'section' | 'article' | 'p' | 'h1' | 'h2' | 'h3' | 'span';
};

export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const Tag = as as ElementType;

  return (
    <Tag
      ref={ref as never}
      style={{ transitionDelay: `${delay}ms` }}
      className={clsx('reveal-init', visible && 'reveal-show', className)}
    >
      {children}
    </Tag>
  );
}
