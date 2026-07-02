export function Spinner() {
  return (
    <span
      aria-label="Loading"
      style={{
        width: 18, height: 18, display: "inline-block",
        border: "2px solid currentColor", borderTopColor: "transparent",
        borderRadius: "50%", animation: "spin 0.7s linear infinite",
      }}
    />
  );
}
