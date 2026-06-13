"use client";

import { useEffect, useState } from "react";
import { useTaskStore } from "@/store/taskStore";

export default function Home() {
  const { tasks, filter, addTask, toggleDone, setFilter } =
    useTaskStore();

  const [mounted, setMounted] = useState(false);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Low");

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") return !task.done;
    if (filter === "done") return task.done;
    return true;
  });

  const handleAdd = () => {
    if (!title.trim()) {
      alert("Task title is required");
      return;
    }

    addTask(title, priority);
    setTitle("");
    setPriority("Low");
  };

  return (
    <main className="min-h-screen p-8 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">
        Task Manager
      </h1>

      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Enter task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 flex-1 rounded"
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="border p-2 rounded"
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button
          onClick={handleAdd}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setFilter("all")}
          className="border px-3 py-1 rounded"
        >
          All
        </button>

        <button
          onClick={() => setFilter("pending")}
          className="border px-3 py-1 rounded"
        >
          Pending
        </button>

        <button
          onClick={() => setFilter("done")}
          className="border px-3 py-1 rounded"
        >
          Done
        </button>
      </div>

      <div className="mb-4 font-medium">
        Total Tasks: {tasks.length}
      </div>

      <div className="space-y-3">
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className="border rounded p-4 flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold">
                {task.title}
              </h3>

              <p>Priority: {task.priority}</p>

              <p>
                Status: {task.done ? "Done" : "Pending"}
              </p>
            </div>

            <button
              onClick={() => toggleDone(task.id)}
              className="border px-3 py-1 rounded"
            >
              Toggle
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}