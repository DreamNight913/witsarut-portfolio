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
    <header className="editorial-header z-40 flex min-h-header items-center justify-between border-b px-page">
      <NavigationLink asChild variant="brand" className="editorial-brand">
        <Link href={homeHref}>WITSARUT PAWANNA</Link>
      </NavigationLink>

      <Navigation
        className="hidden items-center gap-group text-label font-normal md:flex"
        aria-label={locale === "th" ? "เมนูหลัก" : "Primary navigation"}
      >
        <NavigationLink asChild>
          <Link href={workHref}>{workLabel}</Link>
        </NavigationLink>
        <NavigationLink asChild>
          <Link href={aboutHref}>{aboutLabel}</Link>
        </NavigationLink>
        <NavigationLink asChild>
          <Link href="/#contact">{locale === "th" ? "ติดต่อ" : "Contact"}</Link>
        </NavigationLink>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onToggleLocale}
          aria-label={locale === "th" ? "Switch to English" : "เปลี่ยนเป็นภาษาไทย"}
          className="min-w-20 px-inline"
        >
          TH / EN
        </Button>
      </Navigation>

      <div className="flex items-center gap-control md:hidden">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onToggleLocale}
          aria-label={locale === "th" ? "Switch to English" : "เปลี่ยนเป็นภาษาไทย"}
          className="min-w-20 px-inline"
        >
          TH / EN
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
          <SheetContent>
            <SheetHeader>
              <SheetTitle>WITSARUT PAWANNA</SheetTitle>
            </SheetHeader>
            <Navigation
              className="mt-region flex flex-col border-t border-primary-foreground/15"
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
      <Link href="mailto:de.witsarut@gmail.com?subject=Portfolio%20conversation">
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
        <NavigationLink variant="footer" href="mailto:de.witsarut@gmail.com">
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
          <Link href="/#home">{locale === "th" ? "กลับด้านบน" : "Back to top"}</Link>
        </NavigationLink>
      </Navigation>
    </footer>
  );
}
