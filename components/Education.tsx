import { CheckCircle2 } from "lucide-react";
import { activityGroups, education } from "@/data/portfolio";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Reveal";

export function Education() {
  return (
    <section
      id="education"
      className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5"
    >
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <Reveal>
            <h2 className="text-3xl font-bold text-white mb-10 border-b border-white/5 pb-4">
              Education
            </h2>
          </Reveal>

          <StaggerGroup className="space-y-10 border-l-2 border-sky-900 ml-3">
            {education.map((item) => (
              <StaggerItem key={item.title}>
                <div className={`relative pl-8 ${item.current ? "" : "opacity-70"}`}>
                  <div
                    className={`absolute w-4 h-4 rounded-full -left-[9px] top-1 ${
                      item.current
                        ? "bg-sky-400 shadow-[0_0_15px_#38bdf8]"
                        : "bg-slate-700"
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`font-mono text-sm mb-2 block font-bold tracking-wider ${
                      item.current ? "text-sky-400" : "text-slate-500"
                    }`}
                  >
                    {item.period}
                  </span>
                  <h3
                    className={`font-bold text-white mb-1 ${
                      item.current ? "text-2xl" : "text-xl"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <h4 className="text-slate-400 font-medium mb-4 text-sm">
                    {item.institution}
                  </h4>
                  {item.description && (
                    <p className="text-slate-500 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        <div>
          <Reveal>
            <h2 className="text-3xl font-bold text-white mb-10 border-b border-white/5 pb-4">
              Beyond the Code
            </h2>
          </Reveal>

          <StaggerGroup className="space-y-6">
            {activityGroups.map(({ title, icon: Icon, iconBg, iconColor, items }) => (
              <StaggerItem key={title}>
                <div className="bg-white/[0.03] backdrop-blur-xl p-8 rounded-2xl border border-white/10 hover:border-white/20 shadow-lg transition-colors duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${iconBg} ${iconColor}`}
                    >
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{title}</h3>
                  </div>
                  <ul className="text-slate-400 space-y-2 list-none">
                    {items.map((line) => (
                      <li key={line} className="flex items-start gap-3">
                        <CheckCircle2
                          size={16}
                          className="text-sky-500/50 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
