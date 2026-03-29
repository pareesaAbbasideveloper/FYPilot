import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import AddBatchModal from "../components/AddBatchModal";
import { Users, UserCheck, FolderOpen, Plus, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const initialBatches = [
  { id: "25F", supervisors: 18, students: 70, groups: 26, projects: 6 },
  { id: "25S", supervisors: 18, students: 70, groups: 26, projects: 6 },
];


const AdminDashboard = () => {
  const navigate = useNavigate();
  const [batches, setBatches] = useState(initialBatches);
  const [showAddBatch, setShowAddBatch] = useState(false);

  const handleAddBatch = (name) => {
    setBatches([...batches, { id: name, supervisors: 0, students: 0, groups: 0, projects: 0 }]);
  };

  const stats = [
    { label: "Total Supervisors", value: batches.reduce((a, b) => a + b.supervisors, 0), icon: <UserCheck className="h-5 w-5" />, color: "text-accent" },
    { label: "Total Students", value: batches.reduce((a, b) => a + b.students, 0), icon: <Users className="h-5 w-5" />, color: "text-success" },
    { label: "Total Groups", value: batches.reduce((a, b) => a + b.groups, 0), icon: <FolderOpen className="h-5 w-5" />, color: "text-primary" },
  ];

  return (
    <DashboardLayout role="admin">


      {/* Batches */}
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">FYP Batches</h3>
        <button
          onClick={() => setShowAddBatch(true)}
          className="flex items-center gap-2 rounded-lg gradient-accent px-4 py-2 text-sm font-medium text-accent-foreground shadow-sm hover:opacity-90 transition-all"
        >
          <Plus className="h-4 w-4" />
          Add Batch
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {batches.map((batch) => (
          <div
            key={batch.id}
            onClick={() => navigate(`/admin/batch/${batch.id}`)}
            className="group cursor-pointer rounded-xl border border-border bg-card p-5 shadow-card transition-all hover:shadow-card-hover"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center rounded-lg gradient-primary px-3 py-1.5 text-lg font-bold text-primary-foreground">
                {batch.id}
              </span>
              <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-muted-foreground">Supervisors</p>
                <p className="font-semibold text-foreground">{batch.supervisors}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Students</p>
                <p className="font-semibold text-foreground">{batch.students}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Groups</p>
                <p className="font-semibold text-foreground">{batch.groups}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Projects</p>
                <p className="font-semibold text-foreground">{batch.projects}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AddBatchModal
        open={showAddBatch}
        onClose={() => setShowAddBatch(false)}
        onAdd={handleAddBatch}
      />
    </DashboardLayout>
  );
};

export default AdminDashboard;
