const employees = [
  {
    id: 1,
    name: "John Smith",
    role: "Frontend Developer",
    department: "IT",
    avatar: "JS",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "UI Designer",
    department: "Design",
    avatar: "SJ",
  },
  {
    id: 3,
    name: "Alex Brown",
    role: "Project Manager",
    department: "Management",
    avatar: "AB",
  },
];

export default function Employees() {
  return (
    <div className="p-8 text-slate-800">
      <h1 className="text-4xl font-bold mb-8">
        Employees
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {employees.map((employee) => (
          <div
            key={employee.id}
            className="bg-white text-slate-800 border rounded-xl p-6 shadow-lg hover:shadow-xl transition"
          >
            <div className="flex items-center gap-4 mb-4">
  <div className="bg-white text-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition duration-300">
    {employee.avatar}
  </div>

  <div>
    <h2 className="text-xl font-bold">
      {employee.name}
    </h2>

    <p className="text-gray-500">
      {employee.role}
    </p>
  </div>
</div>

<div className="space-y-2">
  <p>
    <span className="font-semibold">
      Department:
    </span>{" "}
    {employee.department}
  </p>

  <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
    Active
  </span>
</div>
          </div>
        ))}
      </div>
    </div>
  );
}