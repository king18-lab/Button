import "./Button.css";

function Button({
  text,
  variant = "primary",
  size = "medium",
  disabled = false,
  loading = false,
  onClick,
}) {
  return (
    <button
      className={`btn ${variant} ${size}`}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading ? (
        <>
          <span className="spinner"></span>
          Loading...
        </>
      ) : (
        text
      )}
    </button>
  );
}

export default Button;