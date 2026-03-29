import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import { BookOpen, Users, ClipboardList, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
const SupervisorDashboard = () => {
  const [groups, setGroups] = useState([]);
  const [groupModalOpen, setGroupModalOpen] = useState(false);
  const navigate = useNavigate();
  const [groupForm, setGroupForm] = useState({
    name: "",
    description: "",
    document: null,
    members: [],
  });

  // Sample project and students data
  const projects = [
    {
      id: 1,
      title: "Disaster Management System",
      batch: "25F",
      students: [
        { name: "Muhammad Asad" },
        { name: "Syed raahim shah" },
        { name: "Yasal zafri" },
      ],
      tasks: 5,
      completed: 2,
      assignedByrdinator: true,
    },
    {
      id: 2,
      title: "E-Commerce Platform",
      batch: "25F",
      students: [
        { name: "Muhammad Asad" },
        { name: "Syed raahim shah" },
      ],
      tasks: 3,
      completed: 1,
      assignedByCoordinator: false,
    },
  ];

  const stats = [
    { label: "My Projects", value: projects.length, icon: <BookOpen className="h-5 w-5" />, color: "text-accent" },
    { label: "Total Students", value: projects.reduce((a, p) => a + p.students.length, 0), icon: <Users className="h-5 w-5" />, color: "text-success" },
    { label: "Total Tasks", value: projects.reduce((a, p) => a + p.tasks, 0), icon: <ClipboardList className="h-5 w-5" />, color: "text-primary" },
  ];

  // Handle group form updates
  const updateGroupForm = (key, value) => setGroupForm({ ...groupForm, [key]: value });

  const handleAddGroup = () => {
    setGroups([...groups, groupForm]);
    setGroupForm({ name: "", description: "", document: null, members: [] });
    setGroupModalOpen(false);
  };

  return (
    <DashboardLayout role="supervisor">
      {/* Overview */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground">Overview</h2>
        <p className="text-sm text-muted-foreground">Supervisor dashboard</p>
      </div>

      {/* Stats */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-card">
            <div className={`flex h-11 w-11 items-center justify-center rounded-lg bg-secondary ${s.color}`}>{s.icon}</div>
            <div>
              <p className="text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Add Group Button */}
      <div className="mb-4 flex justify-end">
        <button
          onClick={() => setGroupModalOpen(true)}
          className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:opacity-90 transition-all"
        >
          <Plus className="h-4 w-4" /> Add Group
        </button>
      </div>

      {/* Assigned Projects */}
      <h3 className="mb-4 text-lg font-semibold text-foreground">Assigned Projects</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <div onClick={() => navigate(`/supervisor/${p.id}`)}
            key={p.id} className="rounded-xl border border-border bg-card p-5 shadow-card">
            <div className="mb-3 flex items-center justify-between">
              <span className="rounded-md gradient-primary px-2 py-1 text-xs font-bold text-primary-foreground">{p.batch}</span>
              <span className="text-xs text-muted-foreground">{p.completed}/{p.tasks} tasks</span>
            </div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-semibold text-foreground">{p.title}</h4>
              {p.assignedByCoordinator && (
                <span className="rounded-md bg-yellow-100 px-2 py-0.5 text-xs font-medium text-yellow-800">Assigned by Admin</span>
              )}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{p.students.length} students</p>
            <ul className="mt-2 ml-3 list-disc text-xs text-muted-foreground">
              {p.students.map((s, idx) => (
                <li key={idx}>{s.name}</li>
              ))}
            </ul>
            <div className="mt-3">
              <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full gradient-accent"
                  style={{ width: `${(p.completed / p.tasks) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {groupModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={() => setGroupModalOpen(false)}
        >
          <div
            className="w-full max-w-3xl rounded-2xl bg-card p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="mb-6 flex items-center justify-between border-b border-border pb-2">
              <h3 className="text-xl font-semibold text-foreground">Add Group</h3>
              <button
                onClick={() => setGroupModalOpen(false)}
                className="rounded-full p-1 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Two Column Form */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-foreground">Group Name</label>
                  <input
                    type="text"
                    value={groupForm.name}
                    onChange={(e) => updateGroupForm("name", e.target.value)}
                    placeholder="Enter group name"
                    className="w-full rounded-lg border border-input bg-background py-3 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-foreground">Group Description</label>
                  <textarea
                    value={groupForm.description}
                    onChange={(e) => updateGroupForm("description", e.target.value)}
                    placeholder="Enter group description"
                    className="w-full rounded-lg border border-input bg-background py-3 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 resize-none"
                    rows={5}
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-foreground">Upload Document</label>
                  <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-input bg-background px-4 py-3 text-sm text-muted-foreground hover:border-accent hover:text-foreground transition-colors">
                    <span>{groupForm.document ? groupForm.document.name : "Choose file..."}</span>
                    <input
                      type="file"
                      onChange={(e) => updateGroupForm("document", e.target.files[0])}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-foreground">Select Members (max 4)</label>
                  <select
                    multiple
                    value={groupForm.members}
                    onChange={(e) => {
                      const selected = Array.from(e.target.selectedOptions, (opt) => opt.value);
                      if (selected.length <= 4) updateGroupForm("members", selected);
                    }}
                    className="w-full rounded-lg border border-input bg-background py-3 px-4 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                  >
                    {projects.flatMap((p) => p.students).map((s, idx) => (
                      <option key={idx} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1 text-xs text-muted-foreground">Hold Ctrl/Cmd to select multiple members</p>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setGroupModalOpen(false)}
                className="rounded-lg border border-border bg-background px-5 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddGroup}
                className="rounded-lg bg-gradient-to-r from-accent to-primary px-5 py-2 text-sm font-medium text-white hover:opacity-90 transition-all"
              >
                Add Group
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default SupervisorDashboard;