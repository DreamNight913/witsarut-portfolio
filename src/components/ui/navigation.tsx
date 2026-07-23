import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const navigationLinkVariants = cva("outline-none focus-visible:ring-3 focus-visible:ring-accent/45", {
  variants: {
    variant: {
      brand: "text-caption font-semibold tracking-brand sm:text-label",
      primary: "text-label font-normal transition-colors hover:text-accent",
      mobile:
        "border-b border-white/15 py-5 text-title-sm font-medium transition-colors hover:text-accent",
      footer: "text-label transition-colors hover:text-white",
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

function Navigation({ className, ...props }: React.ComponentProps<"nav">) {
  return <nav data-slot="navigation" className={cn(className)} {...props} />;
}

function NavigationLink({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"a"> &
  VariantProps<typeof navigationLinkVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "a";

  return (
    <Comp
      data-slot="navigation-link"
      className={cn(navigationLinkVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Navigation, NavigationLink, navigationLinkVariants };
