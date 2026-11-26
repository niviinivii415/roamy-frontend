import { classNames } from "../../utils/helper";

export default function Button({ variant = "primary", size, loading = false, disabled, children, className, ...rest }) {
  return (
    <button className={classNames("btn", variant, size, className)} disabled={disabled || loading} {...rest}>
      {loading ? "Please wait..." : children}
    </button>
  );
}
