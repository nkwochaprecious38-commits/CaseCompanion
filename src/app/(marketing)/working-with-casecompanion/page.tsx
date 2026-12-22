import { DocPage } from "@/components/site/sections";
import { DOCS } from "@/content/pages";

export const metadata = { title: DOCS["working-with-casecompanion"].title };
export default function Page() { return <DocPage d={DOCS["working-with-casecompanion"]} />; }
