import { CheckCircle2 } from "lucide-react";
import { methodologies } from "@/data/portfolio";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Reveal";

export function Methodology() {
  return (
    <section id="methodology" className="py-24 px-6 max-w-7xl mx-auto">
      <Reveal>
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-4 tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
          How I Build
        </h2>
        <p className="text-slate-400 text-center max-w-2xl mx-auto mb-16">
          Enterprise software gets planned before it gets coded. These are the two
          practices behind every project below.
        </p>
      </Reveal>

      <StaggerGroup className="grid lg:grid-cols-2 gap-6">
        {methodologies.map(({ title, icon: Icon, summary, points }) => (
          <StaggerItem key={title}>
            <div className="h-full bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl hover:border-sky-400/40 hover:shadow-[0_0_40px_rgba(56,189,248,0.1)] transition-all duration-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl bg-sky-900/30 flex items-center justify-center">
                  <Icon size={22} className="text-sky-400" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-white">{title}</h3>
              </div>

              <p className="text-slate-400 leading-relaxed mb-6">{summary}</p>

              <ul className="space-y-3">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-slate-300">
                    <CheckCircle2
                      size={18}
                      className="text-sky-500/70 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
