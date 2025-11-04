import AdminHeader from "@/components/admin-header";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="admin-layout pl-[32px] pr-[56px]">
      <SidebarProvider>
        <AppSidebar />
        {children}
      </SidebarProvider>
    </main>
  );
}
