"use client";
import { useEffect, useRef } from "react";
import { Github, Instagram, Linkedin, Phone } from "lucide-react";

const socials = [
  {
    icon: Github,
    label: "GitHub",
    handle: "@christoverhendri",
    href: "https://github.com/christoverhendri",
  },
  {
    icon: Instagram,
    label: "Instagram",
    handle: "@christoverhendri",
    href: "https://instagram.com/christoverhendri",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    handle: "Christoper Hendri Wijaya",
    href: "https://linkedin.com/in/christoverhendri",
  },
  {
    icon: Phone,
    label: "WhatsApp",
    handle: "0878-6378-5797",
    href: "https://wa.me/6287863785797",
  },
];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll<HTMLElement>(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="contact" ref={ref} className="py-28 bg-[#0d0d0d] relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-[#D4AF37]/30 to-transparent" />

      <div className="max-w-3xl mx-auto px-6 text-center">
        <div className="mb-6 reveal">
          <p className="text-[#D4AF37] text-xs tracking-[4px] uppercase mb-3">Get In Touch</p>
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">Let&apos;s Connect</h2>
          <p className="text-white/40 leading-relaxed max-w-md mx-auto">
            Whether you&apos;re interested in collaboration, research, or just want to say hello — I&apos;m always open for a conversation.
          </p>
        </div>

        {/* Gold divider */}
        <div className="flex items-center justify-center gap-4 mb-12 reveal">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </div>

        {/* Social links */}
        <div className="grid sm:grid-cols-2 gap-4 reveal">
          {socials.map(({ icon: Icon, label, handle, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 bg-[#111] border border-[#2a2a2a] rounded-sm card-hover group text-left"
            >
              <div className="w-10 h-10 flex items-center justify-center border border-[#2a2a2a] group-hover:border-[#D4AF37]/40 rounded-sm bg-[#0A0A0A] transition-colors flex-shrink-0">
                <Icon size={16} className="text-white/40 group-hover:text-[#D4AF37] transition-colors" />
              </div>
              <div>
                <p className="text-white/30 text-[10px] tracking-widest uppercase mb-0.5">{label}</p>
                <p className="text-white text-sm group-hover:text-[#D4AF37] transition-colors">{handle}</p>
              </div>
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-[#2a2a2a] reveal">
          <p className="text-white/20 text-xs tracking-widest">
            © {new Date().getFullYear()} Christoper Hendri Wijaya · Built with Next.js · Deployed on Vercel
          </p>
        </div>
      </div>
    </section>
  );
}
