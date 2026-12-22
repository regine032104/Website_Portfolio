import { Reveal } from "./Reveal";

type Props = {
  index: string;
  label: string;
  title: React.ReactNode;
  aside?: React.ReactNode;
  id?: string;
  spacious?: boolean;
};

/** Section header pattern from the reference: mono index label, oversized uppercase title, aside note with a divider. */
export function SectionHeading({ index, label, title, aside, id, spacious }: Props) {
  return (
    <Reveal className={`grid md:grid-cols-[1fr_auto] md:items-end ${spacious ? "mb-12 gap-6 md:mb-16" : "mb-6 gap-3 md:mb-8"}`}>
      <div>
        <p className={`eyebrow ${spacious ? "mb-5" : "mb-3"}`}>
          <span className="text-signal">{index}</span> / {label}
        </p>
        <h2 id={id} className={`display font-light ${spacious ? "text-[clamp(2.25rem,6vw,4.75rem)]" : "section-title"}`}>
          {title}
        </h2>
      </div>
      {aside ? (
        <div className="max-w-xs border-l border-line pl-6 text-sm leading-relaxed text-muted md:mb-2">{aside}</div>
      ) : null}
    </Reveal>
  );
}
