import Details from '@/components/client/verification/details'
import Chart from '@/components/client/verification/Charts'
import Table from '@/components/client/verification/Table'
export default function Verification() {
    return (
        <section  className="px-8">
            <Details />
            <Chart />
            <Table/>
        </section>
    )
}