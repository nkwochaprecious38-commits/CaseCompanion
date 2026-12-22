import Link from "next/link";
export default function NotFound() {
  return <main className="p-10 text-center"><h1 className="text-xl font-bold">Page not found</h1><Link className="btn btn-primary mt-4" href="/">Back home</Link></main>;
}
