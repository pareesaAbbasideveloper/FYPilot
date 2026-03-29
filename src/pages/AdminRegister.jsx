import DashboardLayout from "../components/DashboardLayout";
import { BookOpen, Search } from "lucide-react";
import { useState } from "react";

const projects = [
  { id: 1, title: "Disaster Management System", batch: "25F", supervisor: "Dr. Wahab Iqbal", students: 3, status: "Assigned" },
  { id: 2, title: "E-Commerce Platform", batch: "25F", supervisor: "Dr. Aqib Ali Khan", students: 2, status: "Assigned" },
  { id: 3, title: "Traffic Management System", batch: "25S", supervisor: "Dr. Muneer Ahmad", students: 3, status: "Not Assigned" },
  { id: 4, title: "Student Portal System", batch: "25S", supervisor: "Dr. Wahab Iqbal", students: 2, status: "Assigned" },
];

const AdminRegister = () => {
  const [search, setSearch] = useState("");
  const filtered = projects.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <DashboardLayout role="admin">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground">FYP Register</h2>
        <p className="text-sm text-muted-foreground">All registered final year projects</p>
      </div>

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search projects..."
          className="w-full max-w-sm rounded-lg border border-input bg-background py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/50">
              <th className="px-4 py-3 text-left font-semibold text-foreground">#</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground">Project Title</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground">Batch</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground">Supervisor</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground">Students</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, i) => (
              <tr key={p.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                <td className="px-4 py-3 text-muted-foreground">{i + 1}</td>
                <td className="px-4 py-3 font-medium text-foreground">{p.title}</td>
                <td className="px-4 py-3">
                  <span className="inline-flex rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">{p.batch}</span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{p.supervisor}</td>
                <td className="px-4 py-3 text-muted-foreground">{p.students}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${p.status === "Assigned" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}`}>
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default AdminRegister;
