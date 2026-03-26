import { BlurText } from '@/components/ecoset/BlurText';

type SectionHeadingProps = {
  label: string;
  title: string;
  subtitle: string;
  centered?: boolean;
  inverted?: boolean;
};

export function SectionHeading({
  label,
  title,
  subtitle,
  centered = false,
  inverted = false
}: SectionHeadingProps) {
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <BlurText
        delay={200}
        className={`mb-4 text-xs uppercase tracking-[0.3em] ${
          inverted ? 'text-[rgba(255,255,255,0.75)]' : 'text-[color:rgba(26,26,26,0.7)]'
        }`}
        as="p"
      >
        {label}
      </BlurText>
      <BlurText
        delay={400}
        className={`font-serif text-4xl md:text-5xl text-balance ${
          inverted ? 'text-white' : 'text-brand-primary'
        }`}
        as="h2"
      >
        {title}
      </BlurText>
      <BlurText
        delay={600}
        className={`mt-4 text-lg ${
          inverted ? 'text-[rgba(255,255,255,0.86)]' : 'text-[color:rgba(26,26,26,0.8)]'
        }`}
        as="p"
      >
        {subtitle}
      </BlurText>
    </div>
  );
}
