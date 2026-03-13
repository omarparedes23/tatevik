import Image from "next/image";
import { cn } from "@/lib/utils";

interface LionLogoProps {
  className?: string;
  size?:      number;
  color?:     string;
}

export default function LionLogo({
  className,
  size = 56,
}: LionLogoProps) {
  return (
    <Image
      src="/leon.jpg"
      alt="Tatevik lion logo"
      width={size}
      height={size}
      className={cn(
        "flex-shrink-0 object-contain transition-all duration-500",
        // Used darken to seamlessly blend white-background JPGs into the beige site
        "mix-blend-darken opacity-90",
        className
      )}
      priority
    />
  );
}
