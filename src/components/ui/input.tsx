import React from "react";
import { cn } from "../../lib/utils";
import { MapPin, Search } from "lucide-react";

export function Input({ className, icon: Icon, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { icon?: React.ElementType }) {
  return (
    <div className="relative flex items-center">
      {Icon && <Icon className="absolute left-3.5 h-5 w-5 text-gray-400" />}
      <input
        className={cn(
          "flex h-12 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50",
          Icon && "pl-11",
          className
        )}
        {...props}
      />
    </div>
  );
}
