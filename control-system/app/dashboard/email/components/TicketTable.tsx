"use client";

import { useState } from "react";

const tickets: Ticket[] = [
  {
    id: 1,
    subject: "Wrong delivery address",
    requester: "Mindy Lee",
    time: "4 minutes ago",
    intent: "Delivery",
    status: "new",
    message: "Customer entered wrong address",
  },
  {
    id: 2,
    subject: "Item arrived damaged",
    requester: "Korina Schamber",
    time: "5 minutes ago",
    intent: "Product issue",
    status: "open",
    message: "Package was damaged on arrival.",
  },
    {
    id: 3,
    subject: "Item stolen",
    requester: "Korina Schamber",
    time: "5 minutes ago",
    intent: "Product issue",
    status: "open",
    message: "Package reported stolen.",
  },
];
export default function TicketTable() {
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [page, setPage] = useState(1);

  const ITEMS_PER_PAGE = 5;
  const totalPages = Math.ceil(tickets.length / ITEMS_PER_PAGE);

  const paginatedTickets = tickets.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

const statusStyles: Record<TicketStatus, string> = {
  new: "bg-orange-100 text-orange-600",
  open: "bg-red-100 text-red-600",
  pending: "bg-blue-100 text-blue-600",
};
  return (
    <>
      {/* TABLE */}
      <div className="bg-white rounded-lg shadow">
        <table className="w-full text-sm">
          <thead className="border-b bg-gray-50 text-left">
            <tr>
              <th className="p-3">Subject</th>
              <th className="p-3">Requester</th>
              <th className="p-3">Requested</th>
              <th className="p-3">Intent</th>
            </tr>
          </thead>

          <tbody>
           {paginatedTickets.map((t: Ticket) => (
  <tr
    key={t.id}
    onClick={() => setSelectedTicket(t)}
    className="border-b hover:bg-gray-50 cursor-pointer"
  >
    <td className="p-3 flex items-center gap-2">
      <span
        className={`px-2 py-1 rounded text-xs ${statusStyles[t.status]}`}
      >
        {t.status}
      </span>
      {t.subject}
    </td>
    <td className="p-3">{t.requester}</td>
    <td className="p-3">{t.time}</td>
    <td className="p-3 text-gray-500">{t.intent}</td>
  </tr>
))}
          </tbody>
        </table>

        {/* PAGINATION */}
        <div className="flex justify-between items-center p-4 text-sm">
          <span>
            Page {page} of {totalPages}
          </span>

          <div className="flex gap-2">
            <button
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              className="px-3 py-1 border rounded"
            >
              Prev
            </button>

            <button
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              className="px-3 py-1 border rounded"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* SIDE PANEL (DRAWER) */}
      {selectedTicket && (
        <div className="fixed inset-0 flex justify-end bg-black/30">
          <div className="w-96 bg-white h-full shadow-xl p-6 transition-transform duration-300">
            <button
              onClick={() => setSelectedTicket(null)}
              className="mb-4 text-sm text-gray-500"
            >
              ✕ Close
            </button>

            <h2 className="text-lg font-semibold mb-2">
              {selectedTicket.subject}
            </h2>

            <p className="text-sm text-gray-500 mb-4">
              {selectedTicket.requester} • {selectedTicket.time}
            </p>

            <div className="bg-gray-100 p-3 rounded text-sm">
              {selectedTicket.message}
            </div>
          </div>
        </div>
      )}
    </>
  );
}