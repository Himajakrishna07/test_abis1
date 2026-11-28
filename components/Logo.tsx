import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  variant?: "blue" | "white";
  width?: number;
  height?: number;
}

export default function Logo({ variant = "blue", width = 160, height = 42 }: LogoProps) {
  const src = variant === "white" ? "/brand/Akshaya_white.png" : "/brand/Akshaya_blue-1.svg";
  return (
    <Link href="/" aria-label="Akshaya Business IT Solutions — Home">
      <Image
        src={src}
        alt="Akshaya Business IT Solutions (ABIS) logo"
        width={width}
        height={height}
        className="h-auto object-contain"
        priority
      />
    </Link>
  );
}
