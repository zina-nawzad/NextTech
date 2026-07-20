"use client";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="flex">
      <SidebarProvider>
        <AppSidebar />
      </SidebarProvider>

      <section className="flex-1 flex flex-col">
        <section className="flex-1 bg-background min-h-screen">
          {children}
        </section>
      </section>
    </main>
  );
};

export default AdminLayout;
