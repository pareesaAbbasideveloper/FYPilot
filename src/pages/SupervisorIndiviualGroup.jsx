import { useParams } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import { useState } from "react";

// Dummy groups data
const dummyGroups = [
  {
    id: 1,
    name: "Group A",
    description: "This group is working on Disaster Management System",
    document: new File(["Dummy content"], "groupA_doc.pdf", { type: "application/pdf" }),
    approvedBy: "Supervisor John Doe",
    members: ["Ahmed Raza", "Sara Khan", "Ali Rehman", "Usman Tariq"],
    tasks: [
      {
        title: "API Development",
        description: "Build RESTful API endpoints for the project",
        assignedMembers: ["Ahmed Raza", "Ali Rehman"],
        document: new File(["Task file content"], "task1_doc.pdf", { type: "application/pdf" }),
        totalMark: 20,
        individualMark: null,
        checked: false,
        deadline: "2026-02-25",
      },
    ],
  },
];

const SupervisorIndiviualGroup = () => {
  const { groupId } = useParams();
  const [groups, setGroups] = useState(dummyGroups);
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", description: "", assignedMembers: [], totalMark: 0 });

  const groupIndex = groups.findIndex((g) => g.id === Number(groupId));
  const group = groups[groupIndex];

  if (!group) {
    return (
      <DashboardLayout role="supervisor">
        <p className="text-muted-foreground">Group not found.</p>
      </DashboardLayout>
    );
  }

  const today = new Date();

  // Handle task marking
  const handleMarkTask = (taskIdx, mark) => {
    const updatedGroups = [...groups];
    updatedGroups[groupIndex].tasks[taskIdx].individualMark = mark;
    updatedGroups[groupIndex].tasks[taskIdx].checked = true;
    setGroups(updatedGroups);
  };

  // Handle adding a new task
  const handleAddTask = () => {
    const updatedGroups = [...groups];
    updatedGroups[groupIndex].tasks.push({
      ...newTask,
      individualMark: null,
      checked: false,
      document: null,
      deadline: new Date().toISOString().split("T")[0], // default today
    });
    setGroups(updatedGroups);
    setTaskModalOpen(false);
    setNewTask({ title: "", description: "", assignedMembers: [], totalMark: 0 });
  };

  return (
    <DashboardLayout role="supervisor">
      {/* Group Info */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground">{group.name}</h2>
        <p className="text-sm text-muted-foreground">{group.description}</p>
        <p className="mt-2 text-sm text-success">
          Approved by: {group.approvedBy || "Pending approval"}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">Members: {group.members.join(", ")}</p>
      </div>

      {/* Add Task Button */}
      <div className="mb-4 flex justify-end">
        <button
          onClick={() => setTaskModalOpen(true)}
          className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:opacity-90 transition-all"
        >
          + Add Task
        </button>
      </div>

      {/* Tasks */}
      <h3 className="mb-4 text-lg font-semibold text-foreground">Tasks</h3>
      {group.tasks.length > 0 ? (
        <div className="space-y-4">
          {group.tasks.map((task, idx) => {
            const deadlineDate = new Date(task.deadline);
            const isDeadlinePassed = deadlineDate < today;
            const cardBg = task.checked
              ? "bg-green-50 border-green-400"
              : isDeadlinePassed
              ? "bg-red-50 border-red-400"
              : "bg-card border-border";

            return (
              <div key={idx} className={`rounded-xl border p-4 shadow-sm ${cardBg} transition-colors`}>
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-foreground">{task.title}</h4>
                  <span
                    className={`text-xs font-medium ${
                      task.checked ? "text-green-700" : isDeadlinePassed ? "text-red-700" : "text-muted-foreground"
                    }`}
                  >
                    Deadline: {task.deadline}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{task.description}</p>
                <p className="mt-2 text-xs text-muted-foreground">Assigned to: {task.assignedMembers.join(", ")}</p>
                {task.document && (
                  <a
                    href={URL.createObjectURL(task.document)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block text-blue-600 text-xs hover:underline"
                  >
                    {task.document.name}
                  </a>
                )}

                {/* Marks */}
                <div className="mt-3 flex items-center gap-3">
                  <span className="text-xs text-muted-foreground">Total Mark: {task.totalMark}</span>
                  {task.checked ? (
                    <span className="text-xs font-medium text-green-700">Your Mark: {task.individualMark}</span>
                  ) : (
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={0}
                        max={task.totalMark}
                        placeholder="Enter mark"
                        className="w-20 rounded-lg border border-input py-1 px-2 text-xs focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                        id={`mark-${idx}`}
                      />
                      <button
                        onClick={() => {
                          const input = document.getElementById(`mark-${idx}`);
                          const markValue = Number(input.value);
                          if (!isNaN(markValue) && markValue <= task.totalMark) {
                            handleMarkTask(idx, markValue);
                          } else {
                            alert("Enter a valid number within total mark");
                          }
                        }}
                        className="rounded-md bg-accent px-3 py-1 text-xs font-medium text-accent-foreground hover:opacity-90 transition-all"
                      >
                        Check
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">No tasks assigned yet.</p>
      )}

      {/* Task Modal */}
      {taskModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={() => setTaskModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-card p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-semibold text-foreground mb-4">Add Task</h3>

            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-foreground">Task Title</label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  placeholder="Enter task title"
                  className="w-full rounded-lg border border-input bg-background py-2 px-4 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-foreground">Description</label>
                <textarea
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  placeholder="Enter task description"
                  className="w-full rounded-lg border border-input bg-background py-2 px-4 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 resize-none"
                  rows={3}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-foreground">Assign Members</label>
                <select
                  multiple
                  value={newTask.assignedMembers}
                  onChange={(e) =>
                    setNewTask({
                      ...newTask,
                      assignedMembers: Array.from(e.target.selectedOptions, (opt) => opt.value),
                    })
                  }
                  className="w-full rounded-lg border border-input bg-background py-2 px-4 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                >
                  {group.members.map((member, idx) => (
                    <option key={idx} value={member}>
                      {member}
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-xs text-muted-foreground">Hold Ctrl/Cmd to select multiple members</p>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-foreground">Total Marks</label>
                <input
                  type="number"
                  value={newTask.totalMark}
                  onChange={(e) => setNewTask({ ...newTask, totalMark: Number(e.target.value) })}
                  placeholder="Enter total marks"
                  className="w-full rounded-lg border border-input bg-background py-2 px-4 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setTaskModalOpen(false)}
                className="rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddTask}
                className="rounded-lg bg-gradient-to-r from-accent to-primary px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-all"
              >
                Add Task
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default SupervisorIndiviualGroup;