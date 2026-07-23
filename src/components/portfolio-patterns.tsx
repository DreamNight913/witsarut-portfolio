"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Mail } from "lucide-react";

export type Locale = "th" | "en";

type HeaderProps = {
  locale: Locale;
  onToggleLocale: () => void;
  homeHref?: string;
  workHref?: string;
  aboutHref?: string;
};

export function EditorialHeader({
  locale,
  onToggleLocale,
  homeHref = "/",
  workHref = "/#work",
  aboutHref = "/#about",
}: HeaderProps) {
  return (
    <header className="editorial-header">
      <Link className="editorial-header__brand" href={homeHref}>
        WITSARUT PAWANNA
      </Link>
      <nav className="editorial-header__nav" aria-label="Primary navigation">
        <Link href={workHref}>{locale === "th" ? "ผลงาน" : "Work"}</Link>
        <Link href={aboutHref}>{locale === "th" ? "เกี่ยวกับ" : "About"}</Link>
        <button
          className="language-button"
          type="button"
          onClick={onToggleLocale}
          aria-label={locale === "th" ? "Switch to English" : "เปลี่ยนเป็นภาษาไทย"}
        >
          {locale === "th" ? "EN" : "TH"}
        </button>
      </nav>
    </header>
  );
}

type ProjectMediaProps = {
  src: string;
  alt: string;
  label?: string;
  priority?: boolean;
};

export function ProjectMedia({ src, alt, label, priority = false }: ProjectMediaProps) {
  return (
    <figure className="project-media">
      {label ? <figcaption>{label}</figcaption> : null}
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={1000}
        priority={priority}
        sizes="(max-width: 760px) 100vw, 60vw"
      />
    </figure>
  );
}

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "text";
};

export function ArrowLink({ href, children, variant = "primary" }: ArrowLinkProps) {
  const className =
    variant === "text"
      ? "editorial-link"
      : `editorial-button editorial-button--${variant}`;

  return (
    <Link className={className} href={href}>
      <span>{children}</span>
      <ArrowRight aria-hidden="true" size={20} strokeWidth={1.8} />
    </Link>
  );
}

export function ContactLink({
  children,
  variant = "primary",
}: {
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  return (
    <a
      className={`editorial-button editorial-button--${variant}`}
      href="mailto:de.witsarut@gmail.com?subject=Portfolio%20conversation"
    >
      <Mail aria-hidden="true" size={20} strokeWidth={1.8} />
      <span>{children}</span>
    </a>
  );
}

export function EditorialFooter({ locale }: { locale: Locale }) {
  return (
    <footer className="editorial-footer">
      <p>© {new Date().getFullYear()} Witsarut Pawanna</p>
      <div>
        <a href="mailto:de.witsarut@gmail.com">Email</a>
        <a
          href="https://www.linkedin.com/in/witsarut-pawanna-92153031a/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
        <Link href="/#home">{locale === "th" ? "กลับด้านบน" : "Back to top"}</Link>
      </div>
    </footer>
  );
}
