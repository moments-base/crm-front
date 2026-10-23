import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 rounded-md px-2 py-0.5 text-mini font-medium whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "bg-brand-deep text-white",
        secondary: "bg-brand-cyan/10 text-brand-teal",
        outline: "border border-brand-teal/15 bg-white text-brand-teal",
        warning: "bg-brand-amber/12 text-amber-800",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
