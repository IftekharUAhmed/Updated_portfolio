import { skillCategories } from "@/data/portfolio";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Reveal";

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-7xl mx-auto">
      <Reveal>
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
          Technical Skills
        </h2>
      </Reveal>

      <StaggerGroup className="grid lg:grid-cols-2 xl:grid-cols-4 gap-6">
        {skillCategories.map(({ title, accent, skills }) => (
          <StaggerItem key={title}>
            <div className="h-full bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl hover:border-white/20 transition-colors duration-300">
              <div className="flex items-center gap-3 mb-8">
                <div className={`w-1.5 h-6 rounded-full ${accent}`} aria-hidden="true" />
                <h3 className="text-xl font-bold text-white">{title}</h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {skills.map(({ name, icon: Icon }) => (
                  <div
                    key={name}
                    className="bg-white/[0.04] hover:bg-white/[0.08] border border-white/5 hover:border-sky-400/30 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all text-center hover:-translate-y-1"
                  >
                    <Icon size={28} className="text-sky-400" aria-hidden="true" />
                    <span className="text-xs font-bold text-slate-300 tracking-wider">
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
