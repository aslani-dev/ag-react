import * as React from "react";
import { cn } from "@/lib/utils";

interface TextareaProps {
  error?: string;
}

function Textarea({
  className,
  error,
  ...props
}: React.ComponentProps<"textarea"> & TextareaProps) {
  return (
    <div className="flex flex-col w-full gap-[1px] items-start">
      <textarea
        data-slot="textarea"
        className={cn(
          `flex w-full min-h-[4rem] rounded-md border-2 border-blue-300 bg-white px-3 py-2 text-sm
        placeholder:text-blue-400 focus:outline-none focus:border-blue-500
        disabled:cursor-not-allowed disabled:opacity-50         `,
          className
        )}
        {...props}
      />
      {error && <h6 className="text-red-700">{error}</h6>}
    </div>
  );
}

export { Textarea };
