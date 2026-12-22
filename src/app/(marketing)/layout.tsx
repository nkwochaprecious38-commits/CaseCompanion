import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/geist";
import { Footer } from "@/components/site/blocks";
import { Header } from "@/components/site/header";
import { createClient } from "@/lib/supabase/server";

export default async function MarketingLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return <div className="mk"><Header signedIn={!!user} /><main>{children}</main><Footer /></div>;
}
