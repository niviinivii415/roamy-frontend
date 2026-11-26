import useApi from "../../hooks/useApi";
import { searchPackages } from "../../services/package.service";
import PackageCard from "../../components/common/PackageCard";
import Loader from "../../components/common/Loader";
import ErrorState from "../../components/common/ErrorState";
import EmptyState from "../../components/common/EmptyState";

export default function GroupTours() {
  const { data, loading, error, run } = useApi(() => searchPackages({ group_only: true, page_size: 24 }), []);
  return (
    <div className="container section">
      <h1>Group Tours</h1>
      <p className="muted">Fixed departures with limited seats. Open a tour to see dates, departure cities and seats left.</p>
      {loading ? <Loader /> : error ? <ErrorState message={error} onRetry={run} /> : data?.items?.length
        ? <div className="grid cols-3">{data.items.map((p) => <PackageCard key={p.id} pkg={p} />)}</div>
        : <EmptyState title="No group departures published yet" />}
    </div>
  );
}
