export default function Loading() {
  return (
    <div style={{ minHeight: "60vh", display: "grid", placeItems: "center" }}>
      <span
        style={{
          width: 40, height: 40, borderRadius: "50%",
          border: "3px solid var(--line)", borderTopColor: "var(--gold)",
          animation: "spin 0.8s linear infinite",
        }}
      />
    </div>
  );
}
