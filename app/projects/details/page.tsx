export default function ProjectDetails() {
  return (
    <div className="p-8 text-slate-800">
      <h1 className="text-4xl font-bold mb-6">
        Employee Portal
      </h1>

      <div className="bg-white text-slate-800 border rounded-xl p-6 shadow-lg hover:shadow-xl transition">
        <p className="mb-4">
          Project Description: Internal employee
          management system for HR operations.
        </p>

        <p className="mb-2">
          Manager: Sarah Johnson
        </p>

        <p className="mb-2">
          Team Members: 5
        </p>

        <p className="mb-2">
          Deadline: 30 June 2026
        </p>

        <div className="mt-4">
          <p>Progress: 75%</p>

          <div className="w-full bg-gray-200 h-3 rounded mt-2">
            <div
              className="bg-green-500 h-3 rounded"
              style={{ width: "75%" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}