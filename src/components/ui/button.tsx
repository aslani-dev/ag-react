import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { Loader2Icon } from "lucide-react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--color-primary)] text-white shadow-xs hover:bg-[var(--color-primary-dark)]",
        destructive:
          "bg-[var(--color-danger)] text-white shadow-xs hover:bg-[var(--color-danger-dark)] focus-visible:ring-[var(--color-danger-light)]",
        outline:
          "border border-[var(--color-neutral)] bg-transparent shadow-xs hover:bg-[var(--color-neutral-light)] hover:text-[var(--color-neutral-dark)]",
        secondary:
          "bg-[var(--color-secondary)] text-white shadow-xs hover:bg-[var(--color-secondary-dark)]",
        ghost:
          "bg-transparent hover:bg-[var(--color-neutral-light)] hover:text-[var(--color-neutral-dark)]",
        link: "text-[var(--color-primary)] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

interface ButtonProps {
  isLoading?: boolean;
  asChild?: boolean;
  children: React.ReactNode;
}

function Button({
  className,
  variant,
  size,
  asChild = false,
  children,
  isLoading = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> &
  ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      disabled={isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2Icon className="animate-spin" /> {children}
        </>
      ) : (
        children
      )}
    </Comp>
  );
}

export { Button, buttonVariants };
