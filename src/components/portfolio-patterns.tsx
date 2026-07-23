"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Mail, Menu } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Navigation, NavigationLink } from "@/components/ui/navigation";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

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
  const workLabel = locale === "th" ? "ผลงาน" : "Work";
  const aboutLabel = locale === "th" ? "เกี่ยวกับ" : "About";

  return (
    <header className="relative z-40 flex min-h-header items-center justify-between border-b border-line-dark px-page text-portfolio-white">
      <NavigationLink asChild variant="brand">
        <Link href={homeHref}>WITSARUT PAWANNA</Link>
      </NavigationLink>

      <Navigation
        className="hidden items-center gap-8 text-label font-normal md:flex"
        aria-label="Primary navigation"
      >
        <NavigationLink asChild>
          <Link href={workHref}>{workLabel}</Link>
        </NavigationLink>
        <NavigationLink asChild>
          <Link href={aboutHref}>{aboutLabel}</Link>
        </NavigationLink>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onToggleLocale}
          aria-label={locale === "th" ? "Switch to English" : "เปลี่ยนเป็นภาษาไทย"}
          className="min-w-12 border-white/35 px-3 hover:border-paper hover:bg-paper hover:text-ink"
        >
          {locale === "th" ? "EN" : "TH"}
        </Button>
      </Navigation>

      <div className="flex items-center gap-2 md:hidden">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onToggleLocale}
          aria-label={locale === "th" ? "Switch to English" : "เปลี่ยนเป็นภาษาไทย"}
          className="min-w-12 border-white/35 px-3 hover:border-paper hover:bg-paper hover:text-ink"
        >
          {locale === "th" ? "EN" : "TH"}
        </Button>
        <Sheet>
          <SheetTrigger asChild>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="border-white/35 hover:border-paper hover:bg-paper hover:text-ink"
              aria-label={locale === "th" ? "เปิดเมนู" : "Open menu"}
            >
              <Menu className="size-5" aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>WITSARUT PAWANNA</SheetTitle>
            </SheetHeader>
            <Navigation
              className="mt-16 flex flex-col border-t border-white/15"
              aria-label="Mobile navigation"
            >
              <SheetClose asChild>
                <NavigationLink asChild variant="mobile">
                  <Link href={workHref}>{workLabel}</Link>
                </NavigationLink>
              </SheetClose>
              <SheetClose asChild>
                <NavigationLink asChild variant="mobile">
                  <Link href={aboutHref}>{aboutLabel}</Link>
                </NavigationLink>
              </SheetClose>
              <SheetClose asChild>
                <NavigationLink asChild variant="mobile">
                  <Link href="/#contact">{locale === "th" ? "ติดต่อ" : "Contact"}</Link>
                </NavigationLink>
              </SheetClose>
            </Navigation>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

type ProjectMediaProps = {
  src: string;
  alt: string;
  label?: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
};

export function ProjectMedia({
  src,
  alt,
  label,
  priority = false,
  className,
  imageClassName,
}: ProjectMediaProps) {
  return (
    <Card className={cn("group relative min-h-72 overflow-hidden border-0 bg-media-neutral", className)}>
      <figure className="absolute inset-0">
        {label ? (
          <Badge className="absolute left-4 top-4 z-10" variant="default">
            {label}
          </Badge>
        ) : null}
        <Image
          className={cn(
            "h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.012]",
            imageClassName,
          )}
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 90vw, 60vw"
        />
      </figure>
    </Card>
  );
}

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "text";
  className?: string;
};

export function ArrowLink({
  href,
  children,
  variant = "primary",
  className,
}: ArrowLinkProps) {
  return (
    <Button
      asChild
      variant={variant === "primary" ? "default" : variant === "secondary" ? "outline" : "link"}
      className={cn(variant === "text" && "justify-start", className)}
    >
      <Link href={href}>
        <span>{children}</span>
        <ArrowRight aria-hidden="true" className="size-5" strokeWidth={1.8} />
      </Link>
    </Button>
  );
}

export function ContactLink({
  children,
  variant = "primary",
  className,
}: {
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  return (
    <Button
      asChild
      variant={variant === "primary" ? "default" : "outline"}
      className={className}
    >
      <Link href="mailto:de.witsarut@gmail.com?subject=Portfolio%20conversation">
        <Mail aria-hidden="true" className="size-5" strokeWidth={1.8} />
        <span>{children}</span>
      </Link>
    </Button>
  );
}

export function EditorialFooter({ locale }: { locale: Locale }) {
  return (
    <footer className="flex min-h-28 flex-col justify-center gap-content border-t border-line-dark bg-ink px-page py-component text-label text-muted-dark sm:flex-row sm:items-center sm:justify-between">
      <p>© {new Date().getFullYear()} Witsarut Pawanna</p>
      <Navigation className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer navigation">
        <NavigationLink variant="footer" href="mailto:de.witsarut@gmail.com">
          Email
        </NavigationLink>
        <NavigationLink
          variant="footer"
          href="https://www.linkedin.com/in/witsarut-pawanna-92153031a/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </NavigationLink>
        <NavigationLink asChild variant="footer">
          <Link href="/#home">{locale === "th" ? "กลับด้านบน" : "Back to top"}</Link>
        </NavigationLink>
      </Navigation>
    </footer>
  );
}
