import Link from "next/link";
import { Logo } from "@/components/logo";
import { whatsAppUrl } from "@/lib/whatsapp";

const helpMessage = "Hola MINTX, tengo una consulta sobre el catálogo.";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-mintx-black text-mintx-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 text-sm">
        <div>
          <Logo inverse className="mb-4" />
          <p className="text-mintx-white/60 leading-relaxed max-w-xs">
            Sneakers y streetwear. Elegís en la web, cerrás la compra por
            WhatsApp con envío a todo Argentina.
          </p>
        </div>
        <div>
          <p className="text-xs font-bold tracking-[0.14em] uppercase mb-4 text-mintx-accent">
            Shop
          </p>
          <ul className="space-y-2 text-mintx-white/70">
            <li>
              <Link
                href="/browse?category=new-in"
                className="hover:text-mintx-accent"
              >
                New In
              </Link>
            </li>
            <li>
              <Link
                href="/browse?category=shoes"
                className="hover:text-mintx-accent"
              >
                Shoes
              </Link>
            </li>
            <li>
              <Link
                href={`/browse?category=clothing&type=${encodeURIComponent("Men - Remeras")}`}
                className="hover:text-mintx-accent"
              >
                Clothing · T-Shirts
              </Link>
            </li>
            <li>
              <Link
                href="/browse?category=accessories"
                className="hover:text-mintx-accent"
              >
                Accessories
              </Link>
            </li>
            <li>
              <Link href="/browse" className="hover:text-mintx-accent">
                Catálogo completo
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold tracking-[0.14em] uppercase mb-4 text-mintx-accent">
            Info
          </p>
          <ul className="space-y-2 text-mintx-white/70">
            <li>
              <Link href="/envios" className="hover:text-mintx-accent">
                Envíos
              </Link>
            </li>
            <li>
              <Link href="/pagos" className="hover:text-mintx-accent">
                Pagos
              </Link>
            </li>
            <li>Precios USD · ≈ ARS en la web</li>
            <li>Envíos en el día · CABA y GBA</li>
            <li>Showroom y retiro en Puerto Madero</li>
            <li>Stock confirmado por WhatsApp</li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold tracking-[0.14em] uppercase mb-4 text-mintx-accent">
            Contacto
          </p>
          <a
            href={whatsAppUrl(helpMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-11 px-4 rounded-lg bg-mintx-accent text-mintx-black font-bold text-xs tracking-wider uppercase hover:bg-mintx-accent-hover transition-colors"
          >
            WhatsApp
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-[11px] text-mintx-white/40 tracking-wide">
        © 2026 MINTX · Argentina
      </div>
    </footer>
  );
}