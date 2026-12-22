export default function ErrorBar({ message, onClose }) {
  if (!message) return null;
  return (
    <div role="alert" className="error-bar">
      <span>{message}</span>
      <button onClick={onClose} aria-label="Dismiss error">×</button>
    </div>
  );
}