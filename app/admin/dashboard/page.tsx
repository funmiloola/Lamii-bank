import Dashboard from "@/components/admin/dashboard/Header"
import BookingChart from "@/components/admin/dashboard/Card"
import Table from "@/components/admin/dashboard/Table"
export default function AdminDashboard() {
    return (
        <section>
        <Dashboard />
        <BookingChart />
        <Table/>  
        </section>
    )
}