import Link from "next/link";

export function InfoPageLayout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:py-14">
      <nav className="mb-6 text-xs text-mintx-text-muted">
        <Link href="/" className="hover:underline">
          Inicio
        </Link>
        <span className="mx-2">/</span>
        <span>{title}</span>
      </nav>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed sm:text-base [&_h2]:mt-8 [&_h2]:mb-2 [&_h2]:text-lg [&_h2]:font-bold">
        {children}
      </div>
      <Link
        href="/browse?category=new-in"
        className="mt-10 inline-flex min-h-11 items-center text-xs font-bold uppercase tracking-[0.14em] text-mintx-black underline"
      >
        Seguir comprando
      </Link>
    </div>
  );
}