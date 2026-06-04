"use client";

import { useState } from "react";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import UserTable from "../../components/ui/UserTable";
import Modal from "../../components/ui/Modal";
import { User } from "../../types/users";
import SkeletonTable from "../../components/ui/SkeletonTable";

export default function Dashboard() {
  const [open, setOpen] = useState(false);

  const {
    data: users = [],
    isLoading,
    isError,
    refetch,
  } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await axios.get("/api/users");
      return res.data;
    },
  });

  return (
    <div className="p-6 text-base-content bg-base-100 ">
     <button
  className="btn btn-primary w-fit min-w-[140px] px-6 py-3 text-base font-semibold rounded-lg
  transition-all duration-200 hover:brightness-110 hover:shadow-xl active:scale-95"
  onClick={() => setOpen(true)}
>
  + Add User
</button>

      {/* Loading State */}
      {isLoading && <SkeletonTable />}

      {/* Error State */}
      {isError && (
        <p className="text-error">Failed to load users</p>
      )}

      {/* Data */}
      {!isLoading && !isError && (
      <UserTable users={users} refresh={refetch} />
      )}

      <Modal open={open} setOpen={setOpen} refresh={refetch} />
    </div>
  );
}