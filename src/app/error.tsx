"use client";
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return <main className="p-10 text-center"><h1 className="text-xl font-bold">Something went wrong</h1><button className="btn btn-primary mt-4" onClick={reset}>Try again</button></main>;
}
