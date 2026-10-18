import { ArrowDown, BriefcaseBusiness, CircleDollarSign, ShieldCheck } from "lucide-react";

type ProjectVisualProps = {
  motif: "fraud" | "opportunity" | "price";
  number: string;
};

export function ProjectVisual({ motif, number }: ProjectVisualProps) {
  return (
    <div
      className={`project-visual project-${motif} relative aspect-[4/3] overflow-hidden rounded-md border border-foreground/10`}
      aria-hidden="true"
    >
      <div className="absolute inset-5 rounded-sm border border-current/20 sm:inset-8" />
      <span className="absolute left-8 top-7 font-mono text-xs uppercase tracking-[0.18em] sm:left-12 sm:top-11">
        Sahil / Lab
      </span>
      {motif === "price" && (
        <>
          <div className="chart-line" />
          <CircleDollarSign className="absolute bottom-11 left-10 h-16 w-16 sm:bottom-14 sm:left-14 sm:h-20 sm:w-20" />
          <span className="absolute right-10 top-1/2 -translate-y-1/2 font-mono text-xs uppercase">Price model</span>
        </>
      )}
      {motif === "fraud" && (
        <>
          <div className="radar" />
          <span className="absolute bottom-10 left-10 flex items-center gap-2 rounded-full border border-current/30 px-4 py-2 font-mono text-xs">
            <ShieldCheck className="h-4 w-4" /> Risk signals
          </span>
        </>
      )}
      {motif === "opportunity" && (
        <>
          <div className="opportunity-grid">
            <span><BriefcaseBusiness /></span>
            <span><ArrowDown /></span>
            <span><BriefcaseBusiness /></span>
          </div>
          <span className="absolute bottom-10 left-10 rounded-full border border-current/30 px-4 py-2 font-mono text-xs">Find your next move</span>
        </>
      )}
      <span className="absolute bottom-7 right-8 font-display text-8xl font-black opacity-15 sm:bottom-8 sm:right-12 sm:text-9xl">
        {number}
      </span>
    </div>
  );
}