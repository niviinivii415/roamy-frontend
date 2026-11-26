import useApi from "../../hooks/useApi";
import { dashboardStats } from "../../services/lead.service";
import { formatINR } from "../../utils/formatter";
import Loader from "../../components/common/Loader";
import ErrorState from "../../components/common/ErrorState";

export default function Dashboard() {
  const { data, loading, error, run } = useApi(() => dashboardStats(), []);
  if (loading) return <Loader />;
  if (error) return <ErrorState message={error} onRetry={run} />;
  const cards = [
    ["Total enquiries", data.total_enquiries], ["New leads", data.new_leads], ["Converted leads", data.converted_leads],
    ["Pending follow-ups", data.pending_followups], ["Total bookings", data.total_bookings],
    ["Revenue", formatINR(data.revenue)], ["Conversion rate", `${data.conversion_rate}%`],
  ];
  return (
    <>
      <h1>Dashboard</h1>
      <div className="grid cols-3">{cards.map(([l, v]) => <div key={l} className="card stat"><span className="muted">{l}</span><strong>{v}</strong></div>)}</div>
    </>
  );
}
