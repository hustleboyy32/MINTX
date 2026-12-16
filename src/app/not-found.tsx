import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-20 text-center sm:py-28">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-mintx-text-muted">
        404
      </p>
      <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
        No encontramos esa página
      </h1>
      <p className="mt-3 text-sm text-mintx-text-muted leading-relaxed">
        El producto o el enlace puede haber cambiado. Volvé al catálogo o
        escribinos por WhatsApp.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/browse?category=new-in"
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-mintx-accent px-6 text-xs font-bold uppercase tracking-[0.14em] text-mintx-black hover:bg-mintx-accent-hover"
        >
          Ver catálogo
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-mintx-border-subtle px-6 text-xs font-bold uppercase tracking-[0.14em] hover:border-mintx-black"
        >
          Inicio
        </Link>
      </div>
    </div>
  );
}