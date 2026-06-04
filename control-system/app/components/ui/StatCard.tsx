import {
  MoreHorizontal,
} from "lucide-react";

export default function StatCard({
  icon,
  value,
  title,
  bg,
}: {
  icon: React.ReactNode;
  value: string;
  title: string;
  bg: string;
}) {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm flex justify-between items-center">
      <div className="flex items-center gap-5">
        <div
          className={`w-16 h-16 rounded-full flex items-center justify-center ${bg}`}
        >
          {icon}
        </div>

        <div>
          <h3 className="text-4xl font-bold">
            {value}
          </h3>

          <p className="text-gray-500">
            {title}
          </p>
        </div>
      </div>

      <MoreHorizontal />
    </div>
  );
}