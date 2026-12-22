import { DocPage } from "@/components/site/sections";
import { DOCS } from "@/content/pages";

export const metadata = { title: DOCS["subprocessors"].title };
export default function Page() { return <DocPage d={DOCS["subprocessors"]} />; }
