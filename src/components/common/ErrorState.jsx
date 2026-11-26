import Button from "../ui/Button";

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="alert">
      {message || "Something went wrong."} {onRetry && <Button size="sm" variant="secondary" onClick={onRetry}>Retry</Button>}
    </div>
  );
}
