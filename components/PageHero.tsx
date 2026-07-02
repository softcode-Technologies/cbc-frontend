import { Container } from "./Container";

export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="bg-navy-900 text-white">
      <Container className="py-14 sm:py-16">
        {eyebrow && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gold-400">
            {eyebrow}
          </p>
        )}
        <h1 className="text-3xl font-bold sm:text-4xl text-white">{title}</h1>
        {intro && (
          <p className="mt-4 max-w-2xl text-navy-100/85 leading-relaxed">{intro}</p>
        )}
      </Container>
    </section>
  );
}
