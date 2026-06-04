import { useState } from "react";
import axios from "axios";

type ModalProps = {
  open: boolean;
  setOpen: (v: boolean) => void;
  refresh: () => void;
};

export default function Modal({ open, setOpen, refresh }: ModalProps) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;

    try {
      await axios.post("/api/users", { name, email });

      refresh();
      setOpen(false);
      e.currentTarget.reset();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50"
      onClick={() => setOpen(false)}
    >
      {/* modal box */}
      <div
        className="bg-base-100 w-full max-w-md rounded-xl shadow-xl p-6 relative text-base-content"
        onClick={(e) => e.stopPropagation()}
      >
        {/* close button */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-3 right-3 btn btn-sm btn-circle btn-ghost"
        >
          ✕
        </button>

        {/* header */}
        <h2 className="text-xl font-bold mb-1">Add New User</h2>

        <p className="text-sm opacity-70 mb-4">
          Create a new user account in your system
        </p>

        {/* form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            placeholder="Full Name"
            className="input input-bordered w-full bg-base-100 text-base-content"
            required
          />

          <input
            name="email"
            placeholder="Email Address"
            className="input input-bordered w-full bg-base-100 text-base-content"
            required
          />

          {/* actions */}
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="btn btn-outline w-1/2"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn btn-primary w-1/2"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save User"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}