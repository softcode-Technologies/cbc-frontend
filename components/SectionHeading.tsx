export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
}) {
  const alignment = align === "center" ? "text-center mx-auto" : "";
  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-gold-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl sm:text-3xl font-bold">{title}</h2>
      {intro && <p className="mt-3 text-navy-700 leading-relaxed">{intro}</p>}
    </div>
  );
}
