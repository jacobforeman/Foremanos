import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

type LogoProps = {
  variant?: "header" | "footer";
  linked?: boolean;
};

const sizes = {
  header: { width: 232, height: 233, className: "h-10 w-auto sm:h-11" },
  footer: {
    width: 232,
    height: 233,
    className: "h-9 w-auto",
  },
} as const;

export function Logo({ variant = "header", linked = true }: LogoProps) {
  const { width, height, className } = sizes[variant];

  const image = (
    <Image
      src={site.images.logo}
      alt={`${site.name} logo`}
      width={width}
      height={height}
      className={className}
      priority={variant === "header"}
    />
  );

  if (!linked) return image;

  return (
    <Link href="/" className="inline-flex shrink-0 items-center">
      {image}
      <span className="sr-only">{site.name}</span>
    </Link>
  );
}
