'use client';

import { ElementType, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

type BlurTextProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'section' | 'article' | 'p' | 'h1' | 'h2' | 'h3' | 'span';
};

export function BlurText({ children, className, delay = 0, as = 'div' }: BlurTextProps) {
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
      style={{ animationDelay: `${delay}ms` }}
      className={clsx('blur-init', visible && 'blur-show', className)}
    >
      {children}
    </Tag>
  );
}
