import { useState } from "react";
import { X } from "lucide-react";

const TaskModal = ({ open, onClose, onAdd }) => {
  const [form, setForm] = useState({ title: "", description: "", project: "Disaster Management System", assignees: [], dueDate: "" });
  const [assigneeInput, setAssigneeInput] = useState("");

  if (!open) return null;

  const update = (key, val) => setForm({ ...form, [key]: val });

  const addAssignee = () => {
    if (assigneeInput.trim() && !form.assignees.includes(assigneeInput.trim())) {
      update("assignees", [...form.assignees, assigneeInput.trim()]);
      setAssigneeInput("");
    }
  };

  const removeAssignee = (a) => {
    update("assignees", form.assignees.filter((x) => x !== a));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(form);
    setForm({ title: "", description: "", project: "Disaster Management System", assignees: [], dueDate: "" });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-lg max-h-[90vh] overflow-auto rounded-xl border border-border bg-card p-6 shadow-lg" onClick={(e) => e.stopPropagation()}>
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Add Task</h3>
          <button onClick={onClose} className="rounded-md p-1 text-muted-foreground hover:bg-secondary hover:text-foreground">
            <X className="h-5 w-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Title</label>
            <input value={form.title} onChange={(e) => update("title", e.target.value)} placeholder="Task title" className="w-full rounded-lg border border-input bg-background py-2.5 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Description</label>
            <textarea value={form.description} onChange={(e) => update("description", e.target.value)} placeholder="Describe the task..." rows={3} className="w-full rounded-lg border border-input bg-background py-2.5 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 resize-none" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Assign To</label>
            <div className="flex gap-2">
              <input value={assigneeInput} onChange={(e) => setAssigneeInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addAssignee())} placeholder="Student name" className="flex-1 rounded-lg border border-input bg-background py-2.5 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20" />
              <button type="button" onClick={addAssignee} className="rounded-lg gradient-accent px-3 py-2 text-sm font-medium text-accent-foreground hover:opacity-90 transition-all">Add</button>
            </div>
            {form.assignees.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {form.assignees.map((a) => (
                  <span key={a} className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-1 text-xs text-secondary-foreground">
                    {a}
                    <button type="button" onClick={() => removeAssignee(a)} className="text-muted-foreground hover:text-foreground">
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Due Date</label>
            <input type="date" value={form.dueDate} onChange={(e) => update("dueDate", e.target.value)} className="w-full rounded-lg border border-input bg-background py-2.5 px-4 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20" />
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors">Cancel</button>
            <button type="submit" className="rounded-lg gradient-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:opacity-90 transition-all">Add Task</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
