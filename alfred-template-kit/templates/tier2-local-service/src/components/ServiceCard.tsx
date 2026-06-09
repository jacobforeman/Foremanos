import Link from "next/link";

type ServiceCardProps = {
  slug: string;
  title: string;
  summary: string;
};

export function ServiceCard({ slug, title, summary }: ServiceCardProps) {
  return (
    <article className="flex flex-col rounded-2xl border border-sand bg-white p-6 shadow-sm transition hover:border-sage/30 hover:shadow-md">
      <h3 className="font-display text-xl font-semibold text-sage-dark">{title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{summary}</p>
      <Link
        href={`/services#${slug}`}
        className="mt-5 text-sm font-semibold text-terracotta hover:text-terracotta-dark"
      >
        Learn more →
      </Link>
    </article>
  );
}
