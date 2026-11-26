export default function EmptyState({ title = "Nothing here yet", action }) {
  return (
    <div className="card card-body" style={{ textAlign: "center" }}>
      <h3>{title}</h3>
      {action}
    </div>
  );
}
