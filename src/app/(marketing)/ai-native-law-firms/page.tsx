import { DocPage } from "@/components/site/sections";
import { DOCS } from "@/content/pages";

export const metadata = { title: DOCS["ai-native-law-firms"].title };
export default function Page() { return <DocPage d={DOCS["ai-native-law-firms"]} />; }
