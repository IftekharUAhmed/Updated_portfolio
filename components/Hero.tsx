import { ArrowRight, Download, Mail } from "lucide-react";
import { siteConfig, socialLinks } from "@/data/portfolio";
import { StaggerGroup, StaggerItem } from "@/components/Reveal";
import { Magnetic } from "@/components/Magnetic";

export function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center px-6 pt-32 pb-20"
    >
      <div className="w-full max-w-4xl mx-auto">
        <StaggerGroup>
          <StaggerItem>
            <h1 className="text-6xl md:text-8xl font-extrabold mb-2 tracking-tight leading-[0.95]">
              <span className="bg-gradient-to-br from-white via-white to-slate-400 bg-clip-text text-transparent">
                IFTEKHAR
                <br />
                UDDIN
              </span>
              <br />
              <span className="bg-gradient-to-r from-sky-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(56,189,248,0.35)]">
                AHMED
              </span>
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="text-xl text-slate-300 font-mono mb-8 border-l-2 border-sky-400 pl-4">
              {siteConfig.role} · AI-DLC Master
            </p>
          </StaggerItem>

          <StaggerItem>
            <p className="text-slate-300 mb-10 max-w-xl leading-relaxed text-lg">
              I build enterprise-grade backend and full-stack systems with ASP.NET
              Core, Entity Framework Core, and React — from RBAC and audit trails to
              production-hardened REST APIs. I plan and deliver every build through the
              AI-DLC methodology, backed by PostgreSQL/SQL Server, Docker, and Agile
              practice.
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="flex flex-wrap gap-4 items-center">
              <Magnetic>
                <a
                  href="#projects"
                  className="px-6 py-4 rounded-xl bg-white text-black hover:bg-slate-100 transition-colors font-bold flex items-center gap-2 shadow-[0_0_25px_rgba(255,255,255,0.25)] hover:shadow-[0_0_40px_rgba(255,255,255,0.45)]"
                >
                  View Projects{" "}
                  <ArrowRight size={18} className="-rotate-45" aria-hidden="true" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="/resume.pdf"
                  download={siteConfig.resumeFileName}
                  className="px-6 py-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 hover:border-sky-400/50 hover:bg-white/15 transition-all font-medium text-white flex items-center gap-3"
                >
                  <Download size={18} className="text-sky-400" aria-hidden="true" />{" "}
                  Download Resume
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="px-6 py-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 hover:border-sky-400/50 hover:bg-white/15 transition-all font-medium text-white flex items-center gap-3"
                >
                  <Mail size={18} className="text-slate-300" aria-hidden="true" /> Get In
                  Touch
                </a>
              </Magnetic>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="flex gap-6 mt-10">
              {socialLinks.map(({ label, href, icon: Icon, hoverClass }) => (
                <Magnetic key={label} strength={0.5}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`text-slate-400 transition-colors text-xl ${hoverClass}`}
                  >
                    <Icon size={22} aria-hidden="true" />
                  </a>
                </Magnetic>
              ))}
            </div>
          </StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
}
