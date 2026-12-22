import { notFound } from "next/navigation";
import { DocPage } from "@/components/site/sections";
import { GUIDES } from "@/content/pages";

export default async function Guide({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) notFound();
  return <DocPage d={{ eyebrow: "Guide", title: g.title, intro: g.summary, sections: g.sections }} />;
}
