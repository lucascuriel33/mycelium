import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/cart-store";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Mycelium — Productos Micológicos Orgánicos",
    template: "%s | Mycelium",
  },
  description:
    "Kits de cultivo, suministros de laboratorio y extractos de hongos medicinales. Cultivá tus propios hongos gourmet en casa.",
};

async function getCurrentUser() {
  try {
    const { validateRequest } = await import("@/lib/session");
    const session = await validateRequest();
    if (!session) return null;
    return {
      name: session.user.name,
      image: session.user.image ?? null,
      role: session.user.role as string,
    };
  } catch {
    return null;
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  return (
    <html lang="es" suppressHydrationWarning>
      <body className="bg-neu-bg text-neu-fg font-body antialiased">
        <CartProvider>
          <Navbar user={user} />
          <CartDrawer />
          <main className="min-h-[calc(100vh-5rem)]">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
