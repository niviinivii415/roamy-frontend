import Button from "./Button";

export default function Modal({ open, title, onClose, children }) {
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.5)", zIndex: 50, display: "grid", placeItems: "center" }} onClick={onClose}>
      <div className="card" style={{ width: "min(520px, 92vw)", maxHeight: "90vh", overflow: "auto" }} onClick={(e) => e.stopPropagation()}>
        <div className="card-body">
          <div className="row spread"><h3>{title}</h3><Button variant="ghost" size="sm" onClick={onClose}>Close</Button></div>
          {children}
        </div>
      </div>
    </div>
  );
}
