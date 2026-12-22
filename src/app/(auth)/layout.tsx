import Image from "next/image";
import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 px-4 py-10">
      <Link href="/"><Image src="/logo.png" alt="CaseCompanion home" width={260} height={60} priority /></Link>
      <div className="card w-full max-w-md !p-8">{children}</div>
    </main>
  );
}
