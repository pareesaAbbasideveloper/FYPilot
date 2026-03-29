import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

const dummyProjects = [
  {
    id: 1,
    title: "Disaster Management System",
    batch: "25F",
    description: "Manage disaster situations using ML algorithms.",
    members: ["Ahmed Raza", "Maham Shahid", "Ali Raza"],
    approvedBy: ["Supervisor John Doe"], // other supervisors
    myApproval: false,
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    batch: "25F",
    description: "Full-stack e-commerce platform with payment integration.",
    members: ["Ali Hassan", "Fatima Noor"],
    approvedBy: [],
    myApproval: true,
  },
];

const SupervisorAllProjects = () => {
  const [projects, setProjects] = useState(dummyProjects);
  const [filter, setFilter] = useState("all"); // all, approved, pending

  const handleApprove = (projectId) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? { ...p, myApproval: true, approvedBy: [...p.approvedBy, "You"] }
          : p
      )
    );
  };

  const filteredProjects = projects.filter((p) => {
    if (filter === "approved") return p.myApproval;
    if (filter === "pending") return !p.myApproval;
    return true;
  });

  return (
    <DashboardLayout role="supervisor">
      {/* Header + Filters */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-foreground">My Projects</h2>
          <p className="text-sm text-muted-foreground">
            Approve and track projects under your supervision
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1 rounded-lg text-sm font-medium ${
              filter === "all" ? "bg-accent text-white" : "bg-background border border-border"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("approved")}
            className={`px-3 py-1 rounded-lg text-sm font-medium ${
              filter === "approved" ? "bg-accent text-white" : "bg-background border border-border"
            }`}
          >
            Approved by Me
          </button>
          <button
            onClick={() => setFilter("pending")}
            className={`px-3 py-1 rounded-lg text-sm font-medium ${
              filter === "pending" ? "bg-accent text-white" : "bg-background border border-border"
            }`}
          >
            Pending My Approval
          </button>
        </div>
      </div>

      {/* Projects List */}
      <div className="space-y-4">
        {filteredProjects.map((p) => (
          <div
            key={p.id}
            className="rounded-xl border border-border bg-card p-4 shadow-card flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-3"
          >
            <div>
              <h3 className="text-sm font-semibold text-foreground">{p.title} ({p.batch})</h3>
              <p className="text-xs text-muted-foreground">{p.description}</p>
              <p className="text-xs mt-1">
                Members:{" "}
                {p.members.map((m, idx) => (
                  <span key={idx} className="inline-block bg-secondary px-2 py-0.5 rounded mr-1 text-xs text-secondary-foreground">
                    {m}
                  </span>
                ))}
              </p>
              <p className="text-xs mt-1">
                Approved by:{" "}
                {p.approvedBy.length > 0 ? p.approvedBy.join(", ") : "None"}
              </p>
            </div>
            <div>
              {p.myApproval ? (
                <span className="px-3 py-1 text-xs font-medium rounded-lg bg-green-100 text-green-700">
                  Approved
                </span>
              ) : (
                <button
                  onClick={() => handleApprove(p.id)}
                  className="px-3 py-1 text-xs font-medium rounded-lg bg-accent text-white hover:opacity-90 transition-all"
                >
                  Approve
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default SupervisorAllProjects;