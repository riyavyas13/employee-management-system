export default function Home() {
  return (
    <div className="p-10">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-3xl p-10 shadow-2xl mb-10">
        <h1 className="text-5xl font-bold mb-4">
          Employee Management System
        </h1>

        <p className="text-xl opacity-90 mb-6">
          Manage employees, projects, tasks, and performance from a
          single dashboard.
        </p>

        <button className="bg-white text-blue-700 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition">
          Get Started
        </button>
      </div>

      {/* Stats Section */}
      <div className="grid md:grid-cols-4 gap-6 mb-10">
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-gray-500">Employees</h2>
          <p className="text-4xl font-bold text-blue-600">120</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-gray-500">Projects</h2>
          <p className="text-4xl font-bold text-purple-600">15</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-gray-500">Tasks</h2>
          <p className="text-4xl font-bold text-green-600">320</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-gray-500">Teams</h2>
          <p className="text-4xl font-bold text-orange-600">8</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-lg mb-10">
  <h2 className="text-2xl font-bold mb-4 text-slate-800">
    Quick Actions
  </h2>

  <div className="grid md:grid-cols-4 gap-4">
    <button className="bg-blue-600 text-white p-4 rounded-xl hover:bg-blue-700 transition">
      Add Employee
    </button>

    <button className="bg-purple-600 text-white p-4 rounded-xl hover:bg-purple-700 transition">
      Create Project
    </button>

    <button className="bg-green-600 text-white p-4 rounded-xl hover:bg-green-700 transition">
      Add Task
    </button>

    <button className="bg-orange-600 text-white p-4 rounded-xl hover:bg-orange-700 transition">
      Generate Report
    </button>
  </div>
</div>

      {/* Features Section */}
      <h2 className="text-3xl font-bold mb-6 text-slate-800">
        Key Features
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-lg hover:-translate-y-1 transition">
          <div className="text-4xl mb-3">👥</div>
          <h3 className="text-xl font-bold mb-2">
            Employee Management
          </h3>
          <p className="text-gray-500">
            Manage employee records, departments and teams.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg hover:-translate-y-1 transition">
          <div className="text-4xl mb-3">📁</div>
          <h3 className="text-xl font-bold mb-2">
            Project Tracking
          </h3>
          <p className="text-gray-500">
            Monitor project progress and deadlines.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg hover:-translate-y-1 transition">
          <div className="text-4xl mb-3">✅</div>
          <h3 className="text-xl font-bold mb-2">
            Task Management
          </h3>
          <p className="text-gray-500">
            Organize tasks efficiently using boards and statuses.
          </p>
        </div>
      </div>
    </div>
  );
}