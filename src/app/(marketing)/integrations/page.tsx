import { DocPage } from "@/components/site/sections";
import { DOCS } from "@/content/pages";

export const metadata = { title: DOCS["integrations"].title };
export default function Page() { return <DocPage d={DOCS["integrations"]} />; }
