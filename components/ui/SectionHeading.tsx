import { Reveal } from "./Reveal";

type Props = {
  index: string;
  label: string;
  title: React.ReactNode;
  aside?: React.ReactNode;
  id?: string;
};

/** Section header pattern from the reference: mono index label, oversized uppercase title, aside note with a divider. */
export function SectionHeading({ index, label, title, aside, id }: Props) {
  return (
    <Reveal className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[1fr_auto] md:items-end">
      <div>
        <p className="eyebrow mb-5">
          <span className="text-signal">{index}</span> / {label}
        </p>
        <h2 id={id} className="display text-[clamp(2.25rem,6vw,4.75rem)] font-light">
          {title}
        </h2>
      </div>
      {aside ? (
        <div className="max-w-xs border-l border-line pl-6 text-sm leading-relaxed text-muted md:mb-2">{aside}</div>
      ) : null}
    </Reveal>
  );
}
