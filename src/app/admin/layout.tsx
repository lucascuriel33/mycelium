export const dynamic = "force-dynamic";
import { redirect } from "next/navigation";
import { validateRequest } from "@/lib/session";
import AdminLayout from "@/components/admin/AdminLayout";


export default async function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await validateRequest();

  if (!session) redirect("/login");
  if (session.user.role !== "admin") redirect("/");

  return <AdminLayout>{children}</AdminLayout>;
}
