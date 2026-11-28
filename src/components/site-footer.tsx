import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-ink/10">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 text-sm text-ink/60 sm:flex-row sm:items-center sm:justify-between">
        <p>
          {site.name} · {site.maker}
        </p>
        <p>Sewn, mended, and listed by hand.</p>
      </div>
    </footer>
  );
}
