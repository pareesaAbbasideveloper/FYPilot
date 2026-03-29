import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import TaskModal from "../components/TaskModal";
import { Plus, CheckCircle2, Circle, Clock } from "lucide-react";

const initialTasks = [
  { id: 1, title: "Make the Document of the project and finalize the Design", project: "Disaster Management System", assignees: ["Ahmed Raza", "Maham Shahid"], status: "done", dueDate: "2025-02-10" },
  { id: 2, title: "Implement authentication module", project: "Disaster Management System", assignees: ["Ali Raza"], status: "in_progress", dueDate: "2025-02-15" },
  { id: 3, title: "Design database schema", project: "E-Commerce Platform", assignees: ["Ali Hassan", "Fatima Noor"], status: "todo", dueDate: "2025-02-20" },
];

const statusIcons = {
  todo: <Circle className="h-5 w-5 text-muted-foreground" />,
  in_progress: <Clock className="h-5 w-5 text-accent" />,
  done: <CheckCircle2 className="h-5 w-5 text-success" />,
};

const statusColors = {
  todo: "bg-secondary text-muted-foreground",
  in_progress: "bg-accent/10 text-accent",
  done: "bg-success/10 text-success",
};
const statusLabels = { todo: "To Do", in_progress: "In Progress", done: "Done" };

const SupervisorTasks = () => {
  const [tasks, setTasks] = useState(initialTasks);
  const [showAdd, setShowAdd] = useState(false);

  const handleAddTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now(), status: "todo" }]);
  };

  return (
    <DashboardLayout role="supervisor">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">My Tasks</h2>
          <p className="text-sm text-muted-foreground">Manage tasks for your projects</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 rounded-lg gradient-accent px-4 py-2 text-sm font-medium text-accent-foreground shadow-sm hover:opacity-90 transition-all"
        >
          <Plus className="h-4 w-4" />
          Add Task
        </button>
      </div>

      <div className="space-y-3">
        {tasks.map((t) => (
          <div key={t.id} className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 shadow-card">
            <div className="mt-0.5 flex-shrink-0">{statusIcons[t.status]}</div>
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-medium ${t.status === "done" ? "line-through text-muted-foreground" : "text-foreground"}`}>{t.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">Project: {t.project}</p>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {t.assignees.map((a) => (
                  <span key={a} className="inline-flex rounded bg-secondary px-1.5 py-0.5 text-xs text-secondary-foreground">{a}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-col items-end gap-1 flex-shrink-0">
              <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[t.status]}`}>{statusLabels[t.status]}</span>
              <span className="text-xs text-muted-foreground">{t.dueDate}</span>
            </div>
          </div>
        ))}
      </div>

      <TaskModal open={showAdd} onClose={() => setShowAdd(false)} onAdd={handleAddTask} />
    </DashboardLayout>
  );
};

export default SupervisorTasks;
