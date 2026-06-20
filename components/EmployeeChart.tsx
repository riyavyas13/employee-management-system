"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    month: "Jan",
    employees: 40,
  },
  {
    month: "Feb",
    employees: 55,
  },
  {
    month: "Mar",
    employees: 70,
  },
  {
    month: "Apr",
    employees: 90,
  },
  {
    month: "May",
    employees: 120,
  },
];

export default function EmployeeChart() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-slate-800">
        Employee Growth
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="employees" fill="#3b82f6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}