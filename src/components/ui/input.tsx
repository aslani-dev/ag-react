import * as React from "react";
import { cn } from "@/lib/utils";

interface InputProps {
  error?: string;
}

function Input({
  error,
  className,
  type,
  ...props
}: React.ComponentProps<"input"> & InputProps) {
  return (
    <div className="w-full flex flex-col gap-[1px]">
      <input
        type={type}
        className={cn(
          `flex h-10 w-full rounded-md border-2 border-blue-300 bg-white px-3 py-2 text-sm
        placeholder:text-blue-400 focus:outline-none  focus:border-blue-500
        disabled:cursor-not-allowed disabled:opacity-50`,
          className
        )}
        {...props}
      />
      {error && <h6 className="text-red-700">{error}</h6>}
    </div>
  );
}

export { Input };
