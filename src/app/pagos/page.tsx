import type { Metadata } from "next";
import { InfoPageLayout } from "@/components/info-page-layout";

export const metadata: Metadata = {
  title: "Pagos",
  description: "Medios de pago MINTX — coordinación por WhatsApp.",
};

export default function PagosPage() {
  return (
    <InfoPageLayout title="Pagos">
      <p>
        No hay checkout automático en la web: cerrás la compra por{" "}
        <strong>WhatsApp</strong> con un asesor de MINTX.
      </p>
      <p>Aceptamos todos los medios de pago habituales en Argentina, por ejemplo:</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Transferencia bancaria</li>
        <li>Tarjetas y link de pago (Mercado Pago y similares)</li>
        <li>Criptomonedas (consultá monedas y cotización por WhatsApp)</li>
        <li>Efectivo en puntos acordados (solo si lo ofrecen en tu zona)</li>
      </ul>
      <p className="text-sm text-mintx-text-muted">
        Precios en USD con conversión aproximada a ARS en la web. El total final
        se confirma al momento del pedido según tipo de cambio y promos vigentes.
      </p>
    </InfoPageLayout>
  );
}