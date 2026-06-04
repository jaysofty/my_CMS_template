import { useState } from "react";
import { User } from "../../types/users";
import axios from "axios";
import { toast } from "react-hot-toast";

type UserTableProps = {
  users: User[];
  refresh: () => void;
};

export default function UserTable({ users, refresh }: UserTableProps) {
  const [search, setSearch] = useState("");

  const filtered = users.filter((u) =>
    u.email.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <input
        placeholder="Search..."
        className="input input-bordered mb-4"
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td className="flex gap-2">
                <button className="btn btn-sm btn-warning">Edit</button>

                <button className="btn btn-sm btn-error">Delete</button>

                <button
                  className="btn btn-sm btn-outline"
                  onClick={async () => {
                    await axios.post("/api/admin/resend-invite", {
                      email: u.email,
                    });

                    toast.success("Invite resent");
                  }}
                >
                  Resend Invite
                </button>
              </td>
              <td>
                <span
                  className={`badge ${
                    u.status === "PENDING" ? "badge-warning" : "badge-success"
                  }`}
                >
                  {u.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
