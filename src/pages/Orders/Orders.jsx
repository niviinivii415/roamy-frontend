import useApi from "../../hooks/useApi";
import { allBookings } from "../../services/booking.service";
import { formatDate, formatINR } from "../../utils/formatter";
import Loader from "../../components/common/Loader";
import ErrorState from "../../components/common/ErrorState";
import EmptyState from "../../components/common/EmptyState";

export default function Orders() {
  const { data, loading, error, run } = useApi(() => allBookings(), []);
  return (
    <>
      <h1>Bookings</h1>
      {loading ? <Loader /> : error ? <ErrorState message={error} onRetry={run} /> : data?.length ? (
        <div className="table-wrap card"><table>
          <thead><tr><th>Reference</th><th>Package</th><th>Travel date</th><th>Total</th><th>Paid</th><th>Status</th></tr></thead>
          <tbody>{data.map((b) => (
            <tr key={b.id}><td>{b.reference}</td><td>{b.package?.title}</td><td>{formatDate(b.travel_date)}</td><td>{formatINR(b.total_amount)}</td><td>{formatINR(b.paid_amount)}</td><td><span className="badge">{b.status}</span></td></tr>))}</tbody>
        </table></div>
      ) : <EmptyState title="No bookings yet" />}
    </>
  );
}
