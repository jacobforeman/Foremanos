import Image from "next/image";

type ContentImageProps = {
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
  aspect?: "video" | "square" | "auto";
};

const aspectClass = {
  video: "aspect-video",
  square: "aspect-square",
  auto: "",
};

export function ContentImage({
  src,
  alt,
  caption,
  priority = false,
  aspect = "video",
}: ContentImageProps) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-sand shadow-md">
      <div className={`relative ${aspectClass[aspect]}`}>
        <Image
          src={src}
          alt={alt}
          fill={aspect !== "auto"}
          width={aspect === "auto" ? 1200 : undefined}
          height={aspect === "auto" ? 800 : undefined}
          className={
            aspect === "auto"
              ? "h-auto w-full object-cover"
              : "object-cover"
          }
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority={priority}
        />
      </div>
      {caption && (
        <figcaption className="bg-cream/80 px-4 py-2 text-center text-sm text-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
