export default function Input({ label, error, as = "input", children, ...rest }) {
  const Tag = as;
  return (
    <div className="field">
      {label && <label>{label}{rest.required ? " *" : ""}</label>}
      <Tag {...rest}>{children}</Tag>
      {error && <span className="error">{error}</span>}
    </div>
  );
}
