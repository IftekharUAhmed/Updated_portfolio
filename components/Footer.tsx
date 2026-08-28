import { Mail, MapPin } from "lucide-react";
import { siteConfig, socialLinks } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function Footer() {
  return (
    <footer
      id="contact"
      className="py-20 px-6 text-center max-w-4xl mx-auto border-t border-white/5 mt-10"
    >
      <Reveal>
        <h3 className="text-5xl font-extrabold mb-8 text-white">Let&apos;s Connect</h3>
        <p className="text-slate-400 mb-10 max-w-lg mx-auto text-lg leading-relaxed">
          Currently open to new opportunities, collaborations, or simply a quick chat.
          Feel free to reach out and I&apos;ll get back to you!
        </p>

        <a
          href={`mailto:${siteConfig.email}`}
          className="inline-flex items-center gap-3 px-10 py-5 rounded-xl bg-white text-black hover:bg-slate-200 transition-all font-bold mb-16 text-lg shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
        >
          <Mail size={20} aria-hidden="true" /> {siteConfig.email}
        </a>

        <div className="flex flex-col items-center gap-4 mt-8">
          <div className="flex gap-6">
            {socialLinks.map(({ label, href, icon: Icon, hoverClass }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={`text-slate-500 transition-colors text-2xl ${hoverClass}`}
              >
                <Icon size={26} aria-hidden="true" />
              </a>
            ))}
          </div>

          <p className="text-slate-500 text-sm font-mono mt-4 flex items-center justify-center gap-2">
            <MapPin size={16} className="text-sky-500/70" aria-hidden="true" />{" "}
            {siteConfig.location}
          </p>
        </div>
      </Reveal>
    </footer>
  );
}
