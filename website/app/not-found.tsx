import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 py-16 sm:px-10">
      <h1 className="font-display text-7xl leading-none text-balance sm:text-8xl">This page doesn't exist.</h1>
      <p className="mt-6 text-lg">
        The link may be old or mistyped.{" "}
        <Link href="/" className="font-semibold underline underline-offset-4">
          Go to the home page
        </Link>
        .
      </p>
    </main>
  );
}
