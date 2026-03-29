import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import AddStudentModal from "../components/AddStudentModal";
import { Plus, Search } from "lucide-react";

const initialStudents = [
  {
    id: 1,
    name: "Ahmed Raza",
    prof: "BSCS",
    batch: "25F",
    department: "Computer Science",
    group: "Smart Trolley Management",
    approved: true,
  },
  {
    id: 2,
    name: "Maham Shahid",
    prof: "BSCS",
    batch: "25F",
    department: "Computer Science",
    group: "Smart Trolley Management",
    approved: true,
  },
  {
    id: 3,
    name: "Ali Hassan",
    prof: "BSSE",
    batch: "25S",
    department: "Software Engineering",
    group: "AI Health Prediction",
    approved: false,
  },
  {
    id: 4,
    name: "Fatima Noor",
    prof: "BSIT",
    batch: "25F",
    department: "Information Technology",
    group: null,
    approved: false,
  },
];

const AdminStudents = () => {
  const [students, setStudents] = useState(initialStudents);
  const [showAdd, setShowAdd] = useState(false);
  const [search, setSearch] = useState("");
  const [batchFilter, setBatchFilter] = useState("All");
  const [groupFilter, setGroupFilter] = useState("All");

  const handleAdd = (stu) => {
    setStudents([...students, { ...stu, id: Date.now() }]);
  };
  const filtered = students.filter((s) => {
    // Search filter
    if (!s.name.toLowerCase().includes(search.toLowerCase())) return false;
    // Batch filter
    if (batchFilter !== "All" && s.batch !== batchFilter) return false;
    // Group filters
    if (groupFilter === "Approved" && (!s.group || !s.approved)) return false;
    if (groupFilter === "Not Approved" && (!s.group || s.approved)) return false;
    if (groupFilter === "No Group" && s.group !== null) return false;
    return true;
  });
  return (
    <DashboardLayout role="admin">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Students</h2>
          <p className="text-sm text-muted-foreground">
            Manage student records
          </p>
        </div>

        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 rounded-lg gradient-accent px-4 py-2 text-sm font-medium text-accent-foreground shadow-sm hover:opacity-90 transition-all"
        >
          <Plus className="h-4 w-4" />
          Add Student
        </button>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search students..."
            className="w-64 rounded-lg border border-input bg-background py-2.5 pl-10 pr-4 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
        </div>

        {/* Batch Filter */}
        <select
          value={batchFilter}
          onChange={(e) => setBatchFilter(e.target.value)}
          className="rounded-lg border border-input px-4 py-2 text-sm bg-background"
        >
          <option value="All">All Batches</option>
          <option value="25F">25F</option>
          <option value="25S">25S</option>
        </select>

        {/* Group Filter */}
        <select
          value={groupFilter}
          onChange={(e) => setGroupFilter(e.target.value)}
          className="rounded-lg border border-input px-4 py-2 text-sm bg-background"
        >
          <option value="All">All Groups</option>
          <option value="Approved">Approved Group</option>
          <option value="Not Approved">Not Approved Group</option>
          <option value="No Group">No Group</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/50">
              <th className="px-4 py-3 text-left font-semibold">
                Student Name
              </th>
              <th className="px-4 py-3 text-left font-semibold">Program</th>
              <th className="px-4 py-3 text-left font-semibold">Batch</th>
              <th className="px-4 py-3 text-left font-semibold">
                Department
              </th>
              <th className="px-4 py-3 text-left font-semibold">
                Group Name
              </th>
              <th className="px-4 py-3 text-left font-semibold">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((s) => (
              <tr
                key={s.id}
                className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors"
              >
                <td className="px-4 py-3 font-medium">{s.name}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {s.prof}
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                    {s.batch}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {s.department}
                </td>

                {/* Group Name */}
                <td className="px-4 py-3">
                  {s.group ? (
                    s.group
                  ) : (
                    <span className="text-xs text-muted-foreground">
                      Not in Group
                    </span>
                  )}
                </td>

                {/* Status */}
                <td className="px-4 py-3">
                  {s.group ? (
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium
                        ${s.approved
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                        }`}
                    >
                      {s.approved ? "Approved" : "Not Approved"}
                    </span>
                  ) : (
                    <span className="inline-flex rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
                      No Group
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AddStudentModal
        open={showAdd}
        onClose={() => setShowAdd(false)}
        onAdd={handleAdd}
      />
    </DashboardLayout>
  );
};

export default AdminStudents;