import { useState } from "react";
import { Link } from "react-router-dom";
import useApi from "../../hooks/useApi";
import { listDestinations } from "../../services/package.service";
import Loader from "../../components/common/Loader";
import ErrorState from "../../components/common/ErrorState";
import EmptyState from "../../components/common/EmptyState";

export default function Destinations() {
  const [kind, setKind] = useState("");
  const { data, loading, error, run } = useApi(() => listDestinations(kind ? { kind } : {}), [kind]);
  return (
    <div className="container section">
      <h1>Destinations</h1>
      <div className="chips" style={{ marginBottom: 16 }}>
        {[["", "All"], ["domestic", "India"], ["international", "International"]].map(([v, l]) => (
          <button key={l} className={`chip ${kind === v ? "active" : ""}`} onClick={() => setKind(v)}>{l}</button>
        ))}
      </div>
      {loading ? <Loader /> : error ? <ErrorState message={error} onRetry={run} /> : data?.length ? (
        <div className="grid cols-3">
          {data.map((d) => (
            <Link key={d.id} to={`/packages?destination_id=${d.id}`} className="card">
              <div style={{ height: 130, background: d.hero_image ? `url(${d.hero_image}) center/cover` : "linear-gradient(135deg,#1b9aaa,#0b3c5d)" }} />
              <div className="card-body"><h3>{d.name}</h3><p className="muted">{d.country}</p></div>
            </Link>
          ))}
        </div>
      ) : <EmptyState title="No destinations yet" />}
    </div>
  );
}
