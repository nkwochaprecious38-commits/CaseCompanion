import { Cards, Cta, PageHero } from "@/components/site/blocks";

export const metadata = { title: "Resource Library" };
export default function Resources() {
  return (<>
    <PageHero eyebrow="Resources" title="Resource library" text="Everything we have published about running a plaintiff practice with CaseCompanion." />
    <section className="sec bg-cream"><div className="wrap"><Cards items={[
      { title: "Practice guides", href: "/guides", link: "Guides", art: { green: "Practice Guides" } },
      { title: "Security and data handling", href: "/security", link: "Security", art: "documents" },
      { title: "How to get started", href: "/working-with-casecompanion", link: "Setup", art: "tasks" },
    ]} /></div></section>
    <Cta title="Start building" text="Create your account in a minute." />
  </>);
}
