import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import AddSupervisorModal from "../components/AddSupervisorModal";
import { Plus, Search, MoreVertical } from "lucide-react";
import SupervisorAssignModal from "../components/SupervisorAssignModal";

const initialSupervisors = [
  { id: 1, name: "Dr. Wahab Iqbal", area: "Machine Learning", head: "Yes", ranking: "Professor", projects: 1 },
  { id: 2, name: "Dr. Aqib Ali Khan", area: "Web Systems", head: "No", ranking: "Assistant Professor", projects: 1 },
  { id: 3, name: "Dr. Muneer Ahmad", area: "Data Science", head: "Yes", ranking: "Associate Professor", projects: 0 },
];

const groups = [
  { id: 1, batch: "25F", supervisorId: 1 },
  { id: 2, batch: "25F", supervisorId: 3 },
  { id: 3, batch: "25S", supervisorId: 2 },
];
const AdminSupervisors = () => {
  const [supervisors, setSupervisors] = useState(initialSupervisors);
  const [showAdd, setShowAdd] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedSupervisor, setSelectedSupervisor] = useState(null);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState("All");
  const [assignmentFilter, setAssignmentFilter] = useState("All");
  const filtered = supervisors.filter((s) => {
    // Search filter
    if (!s.name.toLowerCase().includes(search.toLowerCase()))
      return false;

    // Groups assigned to this supervisor
    const supervisorGroups = groups.filter(
      (g) => g.supervisorId === s.id
    );

    // Batch filter
    if (selectedBatch !== "All") {
      const hasBatchGroup = supervisorGroups.some(
        (g) => g.batch === selectedBatch
      );
      if (!hasBatchGroup) return false;
    }

    // Assignment filter
    if (assignmentFilter === "Assigned" && supervisorGroups.length === 0)
      return false;

    if (assignmentFilter === "NotAssigned" && supervisorGroups.length > 0)
      return false;

    return true;
  });
  const handleAdd = (sup) => {
    setSupervisors([...supervisors, { ...sup, id: Date.now() }]);
  };


  return (
    <DashboardLayout role="admin">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Supervisors</h2>
          <p className="text-sm text-muted-foreground">Manage supervisor records</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 rounded-lg gradient-accent px-4 py-2 text-sm font-medium text-accent-foreground shadow-sm hover:opacity-90 transition-all"
        >
          <Plus className="h-4 w-4" />
          Add Supervisor
        </button>
      </div>

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search supervisors..."
          className="w-full max-w-sm rounded-lg border border-input bg-background py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
        />
      </div>
      <div className="flex flex-wrap gap-4 mb-4">

        {/* Batch Dropdown */}
        <select
          value={selectedBatch}
          onChange={(e) => setSelectedBatch(e.target.value)}
          className="rounded-lg border border-input px-3 py-2 text-sm"
        >
          <option value="All">All Batches</option>
          <option value="25F">25F</option>
          <option value="25S">25S</option>
        </select>

        {/* Assignment Filter */}
        <select
          value={assignmentFilter}
          onChange={(e) => setAssignmentFilter(e.target.value)}
          className="rounded-lg border border-input px-3 py-2 text-sm"
        >
          <option value="All">All</option>
          <option value="Assigned">Assigned</option>
          <option value="NotAssigned">Not Assigned</option>
        </select>

      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/50">
              <th className="px-4 py-3 text-left font-semibold text-foreground">Name</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground">Supervisor Area</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground">Ranking</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground">Projects</th>
              <th className="px-4 py-3 text-right font-semibold text-foreground"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                <td className="px-4 py-3 font-medium text-foreground">{s.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{s.area}</td>
                
                <td className="px-4 py-3 text-muted-foreground">{s.ranking}</td>
                <td className="px-4 py-3 text-muted-foreground">{s.projects}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => {
                      setSelectedSupervisor(s);
                      setShowAssignModal(true);
                    }}
                    className="rounded-md p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
                  >
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <SupervisorAssignModal
          open={showAssignModal}
          onClose={() => setShowAssignModal(false)}
          supervisor={selectedSupervisor}
        />
      </div>

      <AddSupervisorModal open={showAdd} onClose={() => setShowAdd(false)} onAdd={handleAdd} />
    </DashboardLayout>
  );
};

export default AdminSupervisors;
