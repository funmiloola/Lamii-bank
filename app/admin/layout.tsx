'use client'
import Sidebar from "@/components/admin/sidebar";
import Navbar from "@/components/admin/Header";
import ProtectedRoute from "@/components/Protected";
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={["category_a"]}>
      <div className="flex w-full h-screen pl-4 md:pl-0">
          <div className="w-[5%] lg:w-1/7">
              <Sidebar />
              </div>
      <div className="w-[90%] lg:w-6/7 flex flex-col md:overflow-hidden">
        <Navbar />
        <main className="  md:overflow-y-auto">
          {children}
        </main>
      </div>
      </div>
      </ProtectedRoute>
  );
}