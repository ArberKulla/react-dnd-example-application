
export default function StatusBadge({ status }: { status: string }) {
  let bg = "#f59e0b"

  if (status === "Completed") bg = "#22c55e"
  if (status === "In Progress") bg = "#3b82f6"

  return (
    <span
      style={{
        padding: "4px 12px",
        borderRadius: "6px",
        backgroundColor: bg,
        color: "white",
        fontSize: "12px"
      }}
    >
      {status}
    </span>
  )
}
