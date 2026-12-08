import Reveal from "./Reveal.jsx";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col ${alignment} ${className}`}>
      {eyebrow ? (
        <Reveal>
          <p className="eyebrow">
            <span className="h-px w-6 bg-linear-to-r from-accent-cyan/80 to-transparent" aria-hidden="true" />
            {eyebrow}
          </p>
        </Reveal>
      ) : null}

      <Reveal delay={0.06}>
        <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.1] text-gradient sm:text-4xl lg:text-5xl">
          {title}
        </h2>
      </Reveal>

      {description ? (
        <Reveal delay={0.12}>
          <p className={`mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base ${align === "center" ? "mx-auto" : ""}`}>
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
