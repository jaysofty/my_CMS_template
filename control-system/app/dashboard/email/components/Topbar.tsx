export default function Topbar() {
  return (
    <div className="flex items-center justify-between text-base-content bg-base-100 px-6 py-3 border-b">
      <input
        type="text"
        placeholder="Search..."
        className="border rounded px-3 py-1 text-sm w-64"
      />

      <div className="flex items-center gap-4 text-sm">
        <span>💬</span>
        <span>📞</span>
        <span>🔔</span>
        <div className="w-8 h-8 rounded-full" />
      </div>
    </div>
  );
}