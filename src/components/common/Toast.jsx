
function Toast({ message, type = "success" }) {
  if (!message) return null;

  return (
    <div className={`toast toast-${type}`} role="alert">
      <span>
        {type === "success" ? "✓" : "!"}
      </span>
      {message}
    </div>
  );
}

export default Toast;
