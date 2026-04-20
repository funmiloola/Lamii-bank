'use client'
import Sidebar from '@/components/client/sidebar'
import ProtectedRoute from '@/components/Protected';
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={["category_b"]}>
      <div className="flex w-full h-screen pl-4 md:pl-0">
          <div className="w-[5%] lg:w-1/7">
              <Sidebar />
              </div>
      <div className="w-[90%] lg:w-6/7 flex flex-col">
        <main className="  md:overflow-y-auto">
          {children}
        </main>
      </div>
      </div>
      </ProtectedRoute>
  );
}