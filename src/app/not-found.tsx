import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell py-32 text-center">
      <p className="eyebrow">Not Found</p>
      <h1 className="mt-2 font-display text-5xl text-ink">This piece has moved.</h1>
      <p className="mt-4 text-bark">The page you are looking for is not here.</p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-ink text-paper px-7 py-3.5 text-sm font-medium hover:bg-bark transition-colors"
      >
        Back to home
      </Link>
    </div>
  );
}
