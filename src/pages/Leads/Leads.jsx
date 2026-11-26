import { useState } from "react";
import useApi from "../../hooks/useApi";
import { listLeads, updateLead } from "../../services/lead.service";
import { LEAD_STATUSES } from "../../utils/constants";
import { formatDate } from "../../utils/formatter";
import Loader from "../../components/common/Loader";
import ErrorState from "../../components/common/ErrorState";
import EmptyState from "../../components/common/EmptyState";

export default function Leads() {
  const [status, setStatus] = useState("");
  const [q, setQ] = useState("");
  const { data, loading, error, run } = useApi(() => listLeads({ status: status || undefined, q: q || undefined }), [status, q]);
  const change = async (id, s) => { await updateLead(id, { status: s }); run(); };
  return (
    <>
      <h1>Leads</h1>
      <div className="row" style={{ marginBottom: 12 }}>
        <input placeholder="Search name or mobile" value={q} onChange={(e) => setQ(e.target.value)} style={{ minHeight: 40, padding: "0 10px", borderRadius: 8, border: "1px solid var(--border)" }} />
        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ minHeight: 40, borderRadius: 8 }}><option value="">All statuses</option>{LEAD_STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
      </div>
      {loading ? <Loader /> : error ? <ErrorState message={error} onRetry={run} /> : data?.length ? (
        <div className="table-wrap card"><table>
          <thead><tr><th>Name</th><th>Mobile</th><th>Destination</th><th>Source</th><th>Score</th><th>Status</th><th>Created</th></tr></thead>
          <tbody>{data.map((l) => (
            <tr key={l.id}>
              <td>{l.name}</td><td>{l.mobile}</td><td>{l.destination || "-"}</td><td>{l.source}</td>
              <td><span className={`badge ${l.score.toLowerCase()}`}>{l.score}</span></td>
              <td><select value={l.status} onChange={(e) => change(l.id, e.target.value)}>{LEAD_STATUSES.map((s) => <option key={s}>{s}</option>)}</select></td>
              <td>{formatDate(l.created_at)}</td>
            </tr>))}</tbody>
        </table></div>
      ) : <EmptyState title="No leads found" />}
    </>
  );
}
