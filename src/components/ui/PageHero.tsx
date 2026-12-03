interface PageHeroProps {
  label: string;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
}

export function PageHero({
  label,
  title,
  description,
  image = "/images/campaigns/brand-statement-library.webp",
  imageAlt = "Aurent Legal architectural interior",
}: PageHeroProps) {
  return (
    <section className="relative bg-onyx text-white py-20 lg:py-28 overflow-hidden">
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-onyx/95 via-onyx/80 to-onyx/60"
        aria-hidden="true"
      />
      <div className="relative z-10 container-aurent max-w-4xl">
        <p className="editorial-label text-champagne mb-4">{label}</p>
        <h1 className="font-serif text-[clamp(2.5rem,4.5vw,4rem)] leading-[1.08] text-white mb-5">
          {title}
        </h1>
        {description && (
          <p className="text-base md:text-lg text-ivory/85 max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
