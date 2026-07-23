import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit items-center rounded-sm px-2.5 py-1 text-caption font-semibold tracking-eyebrow uppercase",
  {
    variants: {
      variant: {
        default: "bg-ink/90 text-white",
        accent: "bg-accent text-white",
        outline: "border border-current bg-transparent text-current",
        eyebrow: "border-0 bg-transparent p-0 font-bold text-accent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
