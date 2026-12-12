import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DotDigits } from "@/components/ui/DotDigits";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[80vh] place-items-center overflow-hidden pt-24">
      <div className="hairline-grid absolute inset-0 -z-10 opacity-50 [mask-image:radial-gradient(60%_60%_at_50%_50%,black,transparent)]" aria-hidden />
      <div className="container-x flex flex-col items-center text-center">
        <DotDigits value="404" label="Error 404" className="h-24 text-fg sm:h-32" />
        <p className="eyebrow mt-10">Signal lost</p>
        <h1 className="display mt-4 text-[clamp(2.25rem,6vw,4rem)] font-light">This page doesn&apos;t exist<span className="text-accent">.</span></h1>
        <p className="mt-4 max-w-md text-muted">The link may be broken or the page may have moved. Let&apos;s get you back on track.</p>
        <Link href="/" className="group mt-10 inline-flex items-center gap-3 rounded-full border border-signal px-5 py-2.5 font-mono text-[0.7rem] uppercase tracking-[0.16em] transition-colors hover:bg-signal hover:text-bg">
          <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden /> Back to home
        </Link>
      </div>
    </section>
  );
}
