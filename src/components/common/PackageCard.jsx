import { Link } from "react-router-dom";
import Card from "../ui/Card";
import { formatINR } from "../../utils/formatter";
import { useWishlistStore } from "../../store/wishlistStore";

export default function PackageCard({ pkg, reasons }) {
  const slug = pkg.slug;
  const wished = useWishlistStore((s) => s.slugs.includes(slug));
  const toggle = useWishlistStore((s) => s.toggle);
  const title = pkg.title;
  const days = pkg.duration_days ?? pkg.days;
  const price = pkg.base_price ?? pkg.price_from;
  return (
    <Card>
      <div style={{ height: 150, background: pkg.cover_image ? `url(${pkg.cover_image}) center/cover` : "linear-gradient(135deg,#1b9aaa,#0b3c5d)" }} />
      <div className="card-body">
        <div className="row spread">
          <h3 style={{ fontSize: 17 }}>{title}</h3>
          <button className="btn ghost sm" aria-label="Save to wishlist" onClick={() => toggle(slug)}>{wished ? "♥" : "♡"}</button>
        </div>
        <p className="muted" style={{ margin: "0 0 8px" }}>{days} days · from <strong>{formatINR(price)}</strong> / person</p>
        {reasons?.length > 0 && <ul style={{ margin: "0 0 8px", paddingLeft: 18, fontSize: 13 }}>{reasons.map((r) => <li key={r}>{r}</li>)}</ul>}
        <Link className="btn secondary sm" to={`/packages/${slug}`}>View details</Link>
      </div>
    </Card>
  );
}
