interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  titleId?: string;
  titleAs?: "h1" | "h2";
  className?: string;
}

/**
 * Header section yang konsisten: eyebrow → judul → deskripsi singkat.
 * Deskripsi diletakkan tepat di bawah judul agar hierarki terbaca berurutan
 * (tidak terpisah ke pojok kanan) di desktop maupun mobile.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  titleId,
  titleAs: Title = "h2",
  className = "mb-8 lg:mb-10",
}: SectionHeaderProps) {
  return (
    <header className={className}>
      <p className="mb-2.5 text-[10px] font-bold tracking-[0.18em] text-accent uppercase">
        {eyebrow}
      </p>
      <Title
        id={titleId}
        className="text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl"
      >
        {title}
      </Title>
      {description && (
        <p className="mt-3 max-w-xl font-body text-sm leading-relaxed text-neutral-500">
          {description}
        </p>
      )}
    </header>
  );
}

export default SectionHeader;
