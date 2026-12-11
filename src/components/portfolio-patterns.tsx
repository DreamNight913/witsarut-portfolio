"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
import { alternateLocalePath, localizedPath, type Locale } from "@/lib/portfolio-locale";

export type { Locale } from "@/lib/portfolio-locale";
export const PORTFOLIO_EMAIL = "de.witsarut@gmail.com";

export function EditorialHeader({ locale, section }: { locale: Locale; section?: "work" }) {
  const pathname = usePathname();
  const homeHref = localizedPath(locale, "/");
  const aboutHref = localizedPath(locale, "/#about");
  const workHref = localizedPath(locale, "/work");
  const alternate = alternateLocalePath(locale, pathname);
  const targetLanguage = locale === "th" ? "en" : "th";
  const workCurrent = pathname === workHref ? "page" : undefined;
  const workSection = pathname === workHref || section === "work";
  const workLabel = locale === "th" ? "ผลงานทั้งหมด" : "All projects";
  const aboutLabel = locale === "th" ? "เกี่ยวกับ" : "About";

  return (
    <header data-work-section={workSection || undefined} className="editorial-header z-40 flex min-h-header items-center justify-between border-b px-page">
      <NavigationLink asChild variant="brand" className="editorial-brand">
        <Link href={homeHref} aria-current={pathname === homeHref ? "page" : undefined}>WITSARUT PAWANNA</Link>
      </NavigationLink>

      <Navigation
        className="hidden items-center gap-group text-label font-normal md:flex"
        aria-label={locale === "th" ? "เมนูหลัก" : "Primary navigation"}
      >
        <NavigationLink asChild>
          <Link href={workHref} aria-current={workCurrent}>{workLabel}</Link>
        </NavigationLink>
        <NavigationLink asChild>
          <Link href={aboutHref}>{aboutLabel}</Link>
        </NavigationLink>
        <NavigationLink asChild>
          <Link href={localizedPath(locale, "/#contact")}>{locale === "th" ? "ติดต่อ" : "Contact"}</Link>
        </NavigationLink>
        <Button asChild variant="outline" size="sm" className="min-w-20 px-inline">
          <Link href={alternate} hrefLang={targetLanguage} aria-label={locale === "th" ? "Switch to English" : "เปลี่ยนเป็นภาษาไทย"}>
            TH / EN
          </Link>
        </Button>
      </Navigation>

      <div className="flex items-center gap-control md:hidden">
        <Button asChild variant="outline" size="sm" className="min-w-20 px-inline">
          <Link href={alternate} hrefLang={targetLanguage} aria-label={locale === "th" ? "Switch to English" : "เปลี่ยนเป็นภาษาไทย"}>
            TH / EN
          </Link>
        </Button>
        <Sheet>
          <SheetTrigger asChild>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="border-primary hover:bg-primary hover:text-primary-foreground"
              aria-label={locale === "th" ? "เปิดเมนู" : "Open menu"}
            >
              <Menu className="size-icon" aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent className="orvante-mobile-sheet">
            <SheetHeader>
              <SheetTitle>WITSARUT PAWANNA</SheetTitle>
            </SheetHeader>
            <Navigation
              className="mt-region flex flex-col border-t border-primary-foreground/15"
              aria-label="Mobile navigation"
            >
              <SheetClose asChild>
                <NavigationLink asChild variant="mobile">
                  <Link href={workHref} aria-current={workCurrent}>{workLabel}</Link>
                </NavigationLink>
              </SheetClose>
              <SheetClose asChild>
                <NavigationLink asChild variant="mobile">
                  <Link href={aboutHref}>{aboutLabel}</Link>
                </NavigationLink>
              </SheetClose>
              <SheetClose asChild>
                <NavigationLink asChild variant="mobile">
                  <Link href={localizedPath(locale, "/#contact")}>{locale === "th" ? "ติดต่อ" : "Contact"}</Link>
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
    <Card className={cn("group relative overflow-hidden bg-media-neutral sm:min-h-72", className)}>
      <figure className="absolute inset-0">
        {label ? (
          <Badge className="absolute left-content top-content z-10" variant="default">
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
        <ArrowRight aria-hidden="true" className="size-icon" strokeWidth={1.8} />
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
      <Link href={`mailto:${PORTFOLIO_EMAIL}?subject=Portfolio%20conversation`}>
        <Mail aria-hidden="true" className="size-icon" strokeWidth={1.8} />
        <span>{children}</span>
      </Link>
    </Button>
  );
}

export function EditorialFooter({ locale }: { locale: Locale }) {
  return (
    <footer className="flex min-h-28 flex-col justify-center gap-content border-t border-border-inverse bg-primary px-page py-component text-label text-primary-muted sm:flex-row sm:items-center sm:justify-between">
      <p>© {new Date().getFullYear()} Witsarut Pawanna</p>
      <Navigation className="flex flex-wrap gap-x-component gap-y-control" aria-label={locale === "th" ? "เมนูส่วนท้าย" : "Footer navigation"}>
        <NavigationLink variant="footer" href={`mailto:${PORTFOLIO_EMAIL}`}>
          {locale === "th" ? "อีเมล" : "Email"}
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
          <Link href="#home">{locale === "th" ? "กลับด้านบน" : "Back to top"}</Link>
        </NavigationLink>
      </Navigation>
    </footer>
  );
}
