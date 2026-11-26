import { Link } from "react-router-dom";
import useApi from "../../hooks/useApi";
import { myBookings, payBooking } from "../../services/booking.service";
import { formatDate, formatINR } from "../../utils/formatter";
import Loader from "../../components/common/Loader";
import ErrorState from "../../components/common/ErrorState";
import EmptyState from "../../components/common/EmptyState";
import Button from "../../components/ui/Button";

export default function MyBookings() {
  const { data, loading, error, run } = useApi(() => myBookings(), []);
  const pay = async (id) => { await payBooking(id); run(); };
  return (
    <div className="container section">
      <h1>My Bookings</h1>
      {loading ? <Loader /> : error ? <ErrorState message={error} onRetry={run} /> : data?.length ? (
        <div className="grid cols-2">
          {data.map((b) => (
            <div key={b.id} className="card card-body">
              <div className="row spread"><h3>{b.package?.title}</h3><span className="badge">{b.status}</span></div>
              <p className="muted">Ref {b.reference} · Travel {formatDate(b.travel_date)} · {b.adults} adults, {b.children} children</p>
              <p>Total {formatINR(b.total_amount)} · Paid {formatINR(b.paid_amount)}</p>
              {b.paid_amount < b.total_amount && <Button size="sm" onClick={() => pay(b.id)}>{b.paid_amount ? "Pay balance (mock)" : "Pay advance (mock)"}</Button>}
            </div>
          ))}
        </div>
      ) : <EmptyState title="No bookings yet" action={<Link className="btn primary" to="/packages">Explore packages</Link>} />}
    </div>
  );
}
