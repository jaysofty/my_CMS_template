"use client";

import {
  Users,
  Wallet,
  Ambulance,
  BedDouble,
} from "lucide-react";

import StatCard from "@/app/components/ui/StatCard";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

/* ---------------- DATA ---------------- */
const trendData = [
  { month: "Jan", outpatients: 400, inpatients: 240 },
  { month: "Feb", outpatients: 300, inpatients: 139 },
  { month: "Mar", outpatients: 500, inpatients: 280 },
  { month: "Apr", outpatients: 478, inpatients: 290 },
  { month: "May", outpatients: 589, inpatients: 350 },
];

const genderData = [
  { name: "Male", value: 540 },
  { name: "Female", value: 460 },
];

const COLORS = ["#6366f1", "#ec4899"];

const divisionData = [
  { name: "Cardiology", value: 247 },
  { name: "Neurology", value: 164 },
  { name: "Surgery", value: 86 },
];

/* ---------------- PAGE ---------------- */
export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* HEADER (fixed optional but clean SaaS style) */}
      <header className="top-0 left-0 right-0 z-50 h-16 bg-white border-b flex items-center justify-between px-4 md:px-8">
        {/* <h1 className="font-bold text-lg">Hospital Dashboard</h1> */}

        <input
          type="text"
          placeholder="Search patients, staff..."
          className="hidden md:block w-[320px] px-4 py-2 rounded-xl bg-slate-100 outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </header>

      {/* MAIN */}
      <main className="pt-20 p-4 md:p-8 space-y-6">

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={<BedDouble />} value="3,256" title="Patients" bg="bg-purple-100" />
          <StatCard icon={<Users />} value="394" title="Staff" bg="bg-blue-100" />
          <StatCard icon={<Wallet />} value="$2,536" title="Cost" bg="bg-orange-100" />
          <StatCard icon={<Ambulance />} value="38" title="Ambulances" bg="bg-pink-100" />
        </div>

        {/* TOP CHARTS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* LINE CHART */}
          <div className="lg:col-span-8 bg-white rounded-2xl shadow-sm p-5 min-w-0">
            <h2 className="font-semibold mb-4">
              Outpatients vs Inpatients
            </h2>

            <div className="w-full h-[320px] min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    dataKey="outpatients"
                    stroke="#6366f1"
                    strokeWidth={2}
                  />
                  <Line
                    dataKey="inpatients"
                    stroke="#ec4899"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* PIE CHART */}
          <div className="lg:col-span-4 bg-white rounded-2xl shadow-sm p-5 min-w-0">
            <h2 className="font-semibold mb-4">
              Patients by Gender
            </h2>

            <div className="w-full h-[320px] min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={genderData}
                    dataKey="value"
                    outerRadius={110}
                    label
                  >
                    {genderData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* BAR */}
          <div className="lg:col-span-5 bg-white rounded-2xl shadow-sm p-5 min-w-0">
            <h2 className="font-semibold mb-4">
              Time Admitted
            </h2>

            <div className="w-full h-[320px] min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="inpatients" fill="#6366f1" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* TABLE */}
          <div className="lg:col-span-4 bg-white rounded-2xl shadow-sm p-5">
            <h2 className="font-semibold mb-4">
              Departments
            </h2>

            <div className="space-y-3">
              {divisionData.map((d) => (
                <div
                  key={d.name}
                  className="flex justify-between py-2 border-b text-sm"
                >
                  <span>{d.name}</span>
                  <span className="font-semibold">{d.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* KPI */}
          <div className="lg:col-span-3 bg-gradient-to-br from-indigo-600 to-violet-600 text-white rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <h1 className="text-4xl font-bold">3,240</h1>
              <p className="text-white/80 mt-2">Patients this month</p>
            </div>

            <div className="h-[120px] flex items-center justify-center text-white/60">
              Sparkline
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}