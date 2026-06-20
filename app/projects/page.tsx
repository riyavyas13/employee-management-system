const projects = [
  {
    id: 1,
    name: "Employee Portal",
    status: "Active",
    progress: 75,
    deadline: "30 June 2026",
  },
  {
    id: 2,
    name: "HR Dashboard",
    status: "Completed",
    progress: 100,
    deadline: "15 June 2026",
  },
  {
    id: 3,
    name: "CRM System",
    status: "Pending",
    progress: 30,
    deadline: "10 July 2026",
  },
];

export default function Projects() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">
        Projects
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
           className="bg-white text-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition duration-300"
          >
            <h2 className="text-xl font-bold">
              {project.name}
            </h2>

            <div className="mt-3 mb-3">
  {project.status === "Active" && (
    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
      🟢 Active
    </span>
  )}

  {project.status === "Completed" && (
    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
      🔵 Completed
    </span>
  )}

  {project.status === "Pending" && (
    <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
      🟠 Pending
    </span>
  )}
</div>

            <p>
              Deadline: {project.deadline}
            </p>

            <div className="w-full bg-gray-200 h-4 rounded-full mt-4 overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-500 to-indigo-600 h-4 rounded-full"
                style={{
                  width: `${project.progress}%`,
                }}
              ></div>
            </div>

            <p className="mt-2">
              {project.progress}%
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}