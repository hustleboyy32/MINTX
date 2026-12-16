"use client";

import { CartProvider } from "@/context/cart-context";
import { CartDrawer } from "@/components/cart-drawer";
import { CartToast } from "@/components/cart-toast";
import { WhatsAppFab } from "@/components/whatsapp-fab";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      {children}
      <CartDrawer />
      <CartToast />
      <WhatsAppFab />
    </CartProvider>
  );
}