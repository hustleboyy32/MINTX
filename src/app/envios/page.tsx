import type { Metadata } from "next";
import { InfoPageLayout } from "@/components/info-page-layout";

export const metadata: Metadata = {
  title: "Envíos",
  description:
    "Envíos en el día en CABA y GBA, interior Argentina y retiro en showroom Puerto Madero.",
};

export default function EnviosPage() {
  return (
    <InfoPageLayout title="Envíos">
      <p>
        Enviamos a <strong>todo Argentina</strong>. En Capital y GBA trabajamos con{" "}
        <strong>envíos en el día</strong> cuando el pedido y el stock lo permiten
        (se confirma por WhatsApp).
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>CABA y GBA:</strong> envío en el día o entrega en 24–72 h hábiles
          según zona y disponibilidad.
        </li>
        <li>
          <strong>Interior:</strong> 3–7 días hábiles aproximados.
        </li>
        <li>Aviso con datos de seguimiento cuando despachamos.</li>
      </ul>
      <h2>Showroom Puerto Madero</h2>
      <p>
        Tenemos <strong>showroom en Puerto Madero</strong>. Podés{" "}
        <strong>retirar tu pedido sin cargo</strong> con cita previa coordinada por
        WhatsApp.
      </p>
      <p className="text-sm text-mintx-text-muted">
        Los plazos son referenciales y se confirman en cada compra.
      </p>
    </InfoPageLayout>
  );
}