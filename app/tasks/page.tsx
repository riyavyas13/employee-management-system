const tasks = {
  todo: [
    "Design Login Page",
    "Create Employee Form",
  ],

  progress: [
    "Dashboard UI",
    "Project Management",
  ],

  completed: [
    "Setup Next.js Project",
    "Navbar Creation",
  ],
};

export default function Tasks() {
  return (
    <div className="p-8 text-slate-800">
      <h1 className="text-4xl font-bold mb-8">
        Task Board
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        
        <div className="bg-gray-100 p-4 rounded-xl">
          <h2 className="text-xl font-bold mb-4">
            To Do
          </h2>

          {tasks.todo.map((task) => (
            <div
              key={task}
              className="bg-white p-3 rounded mb-3 shadow"
            >
              {task}
            </div>
          ))}
        </div>

        <div className="bg-gray-100 p-4 rounded-xl">
          <h2 className="text-xl font-bold mb-4">
            In Progress
          </h2>

          {tasks.progress.map((task) => (
            <div
              key={task}
              className="bg-white p-3 rounded mb-3 shadow"
            >
              {task}
            </div>
          ))}
        </div>

        <div className="bg-gray-100 p-4 rounded-xl">
          <h2 className="text-xl font-bold mb-4">
            Completed
          </h2>

          {tasks.completed.map((task) => (
            <div
              key={task}
              className="bg-white p-3 rounded mb-3 shadow"
            >
              {task}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}