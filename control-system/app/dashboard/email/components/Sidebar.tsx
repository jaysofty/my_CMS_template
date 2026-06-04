export default function Sidebar() {
  return (
    <div className="w-64 text-base-content bg-base-100 border-r p-4">
      <h2 className="text-sm font-semibold mb-4 ">Views</h2>

      <div className="space-y-2 text-sm text-base-content bg-base-100">
        <div className="flex justify-between">
          <span>All unsolved tickets</span>
          <span>392</span>
        </div>

        <div className="flex justify-between text-red-500">
          <span>Urgent and high priority</span>
          <span>8</span>
        </div>

        <div className="flex justify-between px-2 py-1 rounded">
          <span>📦 Orders</span>
          <span>56</span>
        </div>

        <div className="flex justify-between">
          <span>💳 Billing</span>
          <span>28</span>
        </div>

        <div className="flex justify-between">
          <span>⚙️ Troubleshooting</span>
          <span>7</span>
        </div>
      </div>
    </div>
  );
}