import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit items-center rounded-none px-inline py-micro text-caption font-semibold",
  {
    variants: {
      variant: {
        default: "bg-primary/90 text-primary-foreground",
        accent: "bg-primary text-primary-foreground",
        outline: "border border-current bg-transparent text-current",
        eyebrow: "border-0 bg-transparent p-0 font-bold text-current",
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
