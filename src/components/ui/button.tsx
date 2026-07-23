import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-control rounded-sm text-label font-medium transition-all outline-none focus-visible:ring-3 focus-visible:ring-accent/45 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border border-accent bg-accent text-white shadow-sm hover:-translate-y-0.5 hover:border-accent-dark hover:bg-accent-dark",
        outline:
          "border border-current bg-transparent text-current hover:-translate-y-0.5 hover:border-accent hover:text-accent",
        ghost: "bg-transparent hover:bg-white/10 hover:text-white",
        link: "h-auto rounded-none border-b border-current p-0 text-accent hover:text-accent-dark",
      },
      size: {
        default: "h-14 px-6",
        sm: "h-11 px-4",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
