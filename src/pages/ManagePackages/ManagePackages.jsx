import useApi from "../../hooks/useApi";
import { publishPackage, searchPackages, unpublishPackage } from "../../services/package.service";
import { errorMessage } from "../../services/api";
import { formatINR } from "../../utils/formatter";
import Loader from "../../components/common/Loader";
import ErrorState from "../../components/common/ErrorState";
import EmptyState from "../../components/common/EmptyState";
import Button from "../../components/ui/Button";
import { useState } from "react";

export default function ManagePackages() {
  const { data, loading, error, run } = useApi(() => searchPackages({ status: "ALL", page_size: 100 }), []);
  const [msg, setMsg] = useState("");
  const toggle = async (p) => {
    setMsg("");
    try { await (p.status === "PUBLISHED" ? unpublishPackage(p.id) : publishPackage(p.id)); run(); }
    catch (e) { setMsg(errorMessage(e)); }
  };
  return (
    <>
      <h1>Packages</h1>
      <p className="muted">Create packages through the API (<code>POST /api/v1/packages</code>, see /docs). The full package editor is Phase 2 of the build plan.</p>
      {msg && <div className="alert">{msg}</div>}
      {loading ? <Loader /> : error ? <ErrorState message={error} onRetry={run} /> : data?.items?.length ? (
        <div className="table-wrap card"><table>
          <thead><tr><th>Title</th><th>Category</th><th>Days</th><th>From</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>{data.items.map((p) => (
            <tr key={p.id}><td>{p.title}</td><td>{p.category}</td><td>{p.duration_days}</td><td>{formatINR(p.base_price)}</td><td><span className="badge">{p.status}</span></td>
              <td><Button size="sm" variant="secondary" onClick={() => toggle(p)}>{p.status === "PUBLISHED" ? "Unpublish" : "Publish"}</Button></td></tr>))}</tbody>
        </table></div>
      ) : <EmptyState title="No packages yet" />}
    </>
  );
}
