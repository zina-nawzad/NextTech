"use client";
import Sidebar from "./Sidebar";
import Header from "./Header";

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="flex">
      <Sidebar />
      <section className="flex-1 flex flex-col">
        <Header />
        <section className="flex-1 bg-gray-100 min-h-screen">
          {children}
        </section>
      </section>
    </main>
  );
};

export default AdminLayout;
