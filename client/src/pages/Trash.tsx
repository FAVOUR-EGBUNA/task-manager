import { useState, useEffect } from "react";
import { getTrashedTasks, restoreTask, permanentDeleteTask } from "../api/task";
import type { Task } from "../types/task";
import Navbar from "../components/Navbar";

const Trash = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrashedTasks();
  }, []);

  const fetchTrashedTasks = async () => {
    try {
      const data = await getTrashedTasks();
      setTasks(data);
    } finally {
      setLoading(false);
    }
  };

  const handleRestore = async (id: string) => {
    await restoreTask(id);
    setTasks(tasks.filter((t) => t._id !== id));
  };

  const handlePermanentDelete = async (id: string) => {
    if (!confirm("Permanently delete this task? This cannot be undone."))
      return;
    await permanentDeleteTask(id);
    setTasks(tasks.filter((t) => t._id !== id));
  };

  return (
    <div className="min-h-screen bg-zinc-950 py-10 px-4">
      <Navbar />
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl font-extrabold text-white">🗑️ Trash</h2>
          <p className="text-zinc-400 text-sm mt-1">
            Tasks you have deleted. Restore or permanently remove them.
          </p>
        </div>

        {loading ? (
          <p className="text-center text-zinc-500">Loading...</p>
        ) : tasks.length === 0 ? (
          <p className="text-center text-zinc-500 mt-10 text-lg">
            Trash is empty.
          </p>
        ) : (
          <div className="flex flex-col gap-4">
            {tasks.map((task) => (
              <div
                key={task._id}
                className="bg-zinc-900 border border-zinc-700 rounded-2xl p-5 opacity-70"
              >
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-lg text-zinc-400 line-through">
                    {task.title}
                  </h3>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full uppercase bg-zinc-700 text-zinc-400">
                    {task.category}
                  </span>
                </div>
                <p className="text-sm text-zinc-500 mb-2">{task.description}</p>
                <p className="text-xs text-zinc-600 mb-4">
                  Due: {new Date(task.dueDate).toLocaleDateString()}
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleRestore(task._id)}
                    className="bg-lime-400 hover:bg-lime-300 text-zinc-900 text-xs font-bold px-4 py-1.5 rounded-lg transition"
                  >
                    Restore
                  </button>
                  <button
                    onClick={() => handlePermanentDelete(task._id)}
                    className="bg-red-600 hover:bg-red-500 text-white text-xs px-4 py-1.5 rounded-lg transition"
                  >
                    Delete Forever
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Trash;
