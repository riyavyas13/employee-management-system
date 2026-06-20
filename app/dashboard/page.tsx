import ProjectPieChart from "../../components/ProjectPieChart";
import EmployeeChart from "../../components/EmployeeChart";
const employees = [
  {
    id: 1,
    name: "John Smith",
    role: "Developer",
    department: "IT",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "Designer",
    department: "Design",
  },
  {
    id: 3,
    name: "Alex Brown",
    role: "Manager",
    department: "Management",
  },
];

export default function Dashboard() {
  const cards = [
  {
    title: "Employees",
    value: 120,
    color: "from-blue-500 to-blue-700",
    icon: "👥",
  },
  {
    title: "Projects",
    value: 15,
    color: "from-purple-500 to-purple-700",
    icon: "📁",
  },
  {
    title: "Completed Tasks",
    value: 85,
    color: "from-green-500 to-green-700",
    icon: "✅",
  },
  {
    title: "Pending Tasks",
    value: 20,
    color: "from-orange-500 to-orange-700",
    icon: "⏳",
  },
];

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8 text-slate-800">
        Dashboard
      </h1>

      <input
        type="text"
        placeholder="Search..."
        className="border p-3 rounded-lg w-full mb-8"
      />

      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
  <h2 className="text-2xl font-bold text-slate-800">
    Welcome Back, Admin 👋
  </h2>

  <p className="text-slate-500 mt-2">
    Here's an overview of your organization today.
  </p>
</div>

      <div className="grid md:grid-cols-4 gap-6 mb-10">
  {cards.map((card) => (
    <div
      key={card.title}
      className={`bg-gradient-to-r ${card.color} text-white rounded-2xl p-6 shadow-xl hover:scale-105 transition duration-300`}
    >
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-sm opacity-90">
            {card.title}
          </h2>

          <p className="text-4xl font-bold mt-2">
            {card.value}
          </p>
        </div>

        <div className="text-5xl">
          {card.icon}
        </div>
      </div>
    </div>
  ))}
</div>

      
<div className="grid md:grid-cols-2 gap-6 mb-10">
  <EmployeeChart />
  <ProjectPieChart />
</div>
      
      <h2 className="text-2xl font-bold mb-4">
        Employees Overview
      </h2>

      <table className="w-full border bg-white text-slate-800">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-3">Name</th>
            <th className="border p-3">Role</th>
            <th className="border p-3">Department</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td className="border p-3">
                {employee.name}
              </td>

              <td className="border p-3">
                {employee.role}
              </td>

              <td className="border p-3">
                {employee.department}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}