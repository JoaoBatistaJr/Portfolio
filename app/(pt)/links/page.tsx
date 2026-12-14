import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CurrentYear } from "@/components/current-year";
import "../../links.css";

export const metadata: Metadata = {
  title: "Links",
  description:
    "Projetos, redes sociais e contatos de João Batista Júnior.",
};

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jbjunior03/",
    icon: "/img/svg/linkedin-icon-light.svg",
  },
  {
    label: "GitHub",
    href: "https://github.com/JoaoBatistaJr",
    icon: "/img/svg/github-icon-light.svg",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/joaob.dev/",
    icon: "/img/svg/intagram-icon-light.svg",
  },
];

export default function LinksPage() {
  return (
    <main className="personal-links-page">
      <header className="link-page-header">
        <div className="link-page-header-inner">
          <Link className="link-page-brand" href="/">
            João Batista Júnior<span>.</span>
          </Link>
        </div>
      </header>

      <div className="personal-links-shell">
        <section className="link-hero" aria-label="João Batista Júnior">
          <div className="link-hero-profile">
            <div className="link-profile-frame">
              <Image
                src="/img/foto-perfil-cor.png"
                alt="João Batista Júnior"
                width={160}
                height={240}
                priority
              />
            </div>
            <div className="link-hero-copy">
              <h1>João Batista Júnior<span>.</span></h1>
              <p>Desenvolvedor de software</p>
            </div>
          </div>

          <nav className="link-socials" aria-label="Links">
            <Link className="link-page-home" href="/#projects">
              Portfólio <span aria-hidden="true">↗</span>
            </Link>
            {socials.map((social) => (
              <a
                className="link-page-home"
                href={social.href}
                key={social.label}
                target="_blank"
                rel="noreferrer"
              >
                {social.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>

          <div className="link-contact-section">
            <a href="mailto:joaob.dev@gmail.com">
              joaob.dev@gmail.com
            </a>
          </div>
        </section>

        <footer className="link-page-footer">
          João Batista Júnior · Desenvolvedor de software © <CurrentYear />
        </footer>
      </div>
    </main>
  );
}
