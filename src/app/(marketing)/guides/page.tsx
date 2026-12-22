import { Cards, Cta, PageHero } from "@/components/site/blocks";
import { GUIDES } from "@/content/pages";

export const metadata = { title: "Guides" };
export default function Guides() {
  return (<>
    <PageHero eyebrow="Guides" title="Practical guides for plaintiff teams" text="Short, usable advice on intake, records, discovery and growth." />
    <section className="sec bg-cream"><div className="wrap grid gap-10 md:grid-cols-2 lg:grid-cols-3">{GUIDES.map((g) => <Cards key={g.slug} items={[{ title: g.title, text: g.summary, href: `/guides/${g.slug}`, link: "Read guide", art: { green: "Practice Guide" } }]} />)}</div></section>
    <Cta title="Put the guides to work" text="Try the workflows in your own account." />
  </>);
}
