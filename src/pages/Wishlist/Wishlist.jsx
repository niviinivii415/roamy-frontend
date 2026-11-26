import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useWishlistStore } from "../../store/wishlistStore";
import { getPackage } from "../../services/package.service";
import PackageCard from "../../components/common/PackageCard";
import EmptyState from "../../components/common/EmptyState";

export default function Wishlist() {
  const slugs = useWishlistStore((s) => s.slugs);
  const [items, setItems] = useState([]);
  useEffect(() => {
    Promise.allSettled(slugs.map(getPackage)).then((rs) => setItems(rs.filter((r) => r.status === "fulfilled").map((r) => r.value)));
  }, [slugs]);
  return (
    <div className="container section">
      <h1>My Wishlist</h1>
      {items.length ? <div className="grid cols-3">{items.map((p) => <PackageCard key={p.id} pkg={p} />)}</div>
        : <EmptyState title="Your wishlist is empty" action={<Link className="btn primary" to="/packages">Explore packages</Link>} />}
    </div>
  );
}
