import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const Marquee = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn("relative flex overflow-hidden", className)}>
    <div className="flex shrink-0 animate-marquee items-center gap-16 pr-16">{children}</div>
    <div className="flex shrink-0 animate-marquee items-center gap-16 pr-16" aria-hidden="true">
      {children}
    </div>
  </div>
);

export default Marquee;
