import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const instagramButtonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-instagram-blue text-primary-foreground hover:bg-instagram-blue-hover",
        facebook:
          "text-instagram-facebook hover:opacity-80",
        link:
          "text-instagram-link hover:underline font-normal text-xs",
        ghost:
          "text-foreground hover:opacity-70",
      },
      size: {
        default: "h-8 px-4 py-2",
        sm: "h-7 px-3 text-xs",
        lg: "h-[32px] w-full px-4",
        icon: "h-8 w-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface InstagramButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof instagramButtonVariants> {
  asChild?: boolean;
}

const InstagramButton = React.forwardRef<HTMLButtonElement, InstagramButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(instagramButtonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);

InstagramButton.displayName = "InstagramButton";

export { InstagramButton, instagramButtonVariants };
