import { cn } from "@/lib/utils";
import { MapPin, Layers } from "lucide-react";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3 group cursor-pointer", className)}>
      {/* Icon Container with Modern Design */}
      <div className="relative flex items-center justify-center shrink-0">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-primary/10 rounded-lg blur-md group-hover:blur-lg transition-all duration-300 opacity-0 group-hover:opacity-100"></div>
        
        {/* Icon background */}
        <div className="relative bg-gradient-to-br from-primary/15 via-primary/10 to-primary/5 rounded-lg p-2.5 border border-primary/20 group-hover:border-primary/40 transition-all duration-300 shadow-sm group-hover:shadow-md">
          <div className="relative flex items-center justify-center">
            <MapPin className="w-5 h-5 text-primary relative z-10 transition-transform group-hover:scale-110 duration-300" strokeWidth={2.5} />
            <Layers className="w-3.5 h-3.5 text-primary/70 absolute -bottom-0.5 -right-0.5 rotate-12 transition-transform group-hover:rotate-0 duration-300" strokeWidth={2.5} />
          </div>
        </div>
      </div>
      
      {/* Text with Professional Typography */}
      <div className="flex flex-col justify-center min-w-0">
        <div className="flex items-baseline gap-1.5 leading-tight">
          <span className="font-headline text-lg sm:text-xl font-bold text-foreground tracking-tight whitespace-nowrap">
            Gombe
          </span>
          <span className="font-headline text-lg sm:text-xl font-bold text-primary tracking-tight whitespace-nowrap">
            Planner
          </span>
          <span className="font-headline text-lg sm:text-xl font-bold text-foreground tracking-tight whitespace-nowrap">
            Assist
          </span>
        </div>
        {/* Underline accent */}
        <div className="mt-1 h-0.5 w-full bg-gradient-to-r from-primary via-primary/60 to-transparent rounded-full"></div>
      </div>
    </div>
  );
}
