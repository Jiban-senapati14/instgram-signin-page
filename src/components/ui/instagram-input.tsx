import * as React from "react";
import { cn } from "@/lib/utils";

export interface InstagramInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const InstagramInput = React.forwardRef<HTMLInputElement, InstagramInputProps>(
  ({ className, type, label, value, ...props }, ref) => {
    const [isFocused, setIsFocused] = React.useState(false);
    const hasValue = value && String(value).length > 0;

    return (
      <div className="relative">
        <input
          type={type}
          className={cn(
            "flex h-[38px] w-full rounded-[3px] border border-input bg-secondary/50 px-2 pt-[14px] pb-[2px] text-xs text-foreground transition-colors",
            "placeholder:text-transparent",
            "focus:border-muted-foreground focus:outline-none",
            "disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          ref={ref}
          value={value}
          onFocus={(e) => {
            setIsFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            props.onBlur?.(e);
          }}
          {...props}
        />
        <label
          className={cn(
            "absolute left-2 transition-all duration-100 ease-linear pointer-events-none text-muted-foreground",
            isFocused || hasValue
              ? "top-[6px] text-[10px]"
              : "top-1/2 -translate-y-1/2 text-xs"
          )}
        >
          {label}
        </label>
      </div>
    );
  }
);

InstagramInput.displayName = "InstagramInput";

export { InstagramInput };
