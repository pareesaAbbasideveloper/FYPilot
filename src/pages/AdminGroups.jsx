import DashboardLayout from "../components/DashboardLayout";
import { Users, FolderOpen } from "lucide-react";

const groups = [
  {
    id: 1,
    batch: "25F",
    title: "Disaster Management System",
    area: "Machine Learning",
    members: ["Muhammad Asad", "Syed raahim shah", "Yasal zafri"],
    supervisor: "Dr. Wahab Iqbal",
  },
  {
    id: 2,
    batch: "25F",
    title: "E-Commerce Platform",
    area: "Web Systems",
    members: ["Syed raahim shah", "Yasal zafri"],
    supervisor: "Dr. Aqib Ali Khan",
  },
  {
    id: 3,
    batch: "25S",
    title: "Traffic Management System",
    area: "IoT",
    members: ["Sara Khan", "Usman Ali", "Bilal Ahmed"],
    supervisor: "Dr. Muneer Ahmad",
  },
];

const AdminGroups = () => {
  return (
    <DashboardLayout role="admin">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground">Approved Groups</h2>
        <p className="text-sm text-muted-foreground">Groups with approved FYP proposals</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g) => (
          <div
            key={g.id}
            className="rounded-xl border border-border bg-card p-5 shadow-card transition-all hover:shadow-card-hover"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="inline-flex rounded-md gradient-primary px-2 py-1 text-xs font-bold text-primary-foreground">
                {g.batch}
              </span>
              <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
                Approved
              </span>
            </div>
            <h3 className="text-sm font-semibold text-foreground">{g.title}</h3>
            <p className="mt-1 text-xs text-muted-foreground">Area: {g.area}</p>
            <p className="text-xs text-muted-foreground">Supervisor: {g.supervisor}</p>
            <div className="mt-3 border-t border-border pt-3">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Users className="h-3.5 w-3.5" />
                {g.members.length} Members
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {g.members.map((m) => (
                  <span
                    key={m}
                    className="inline-flex rounded bg-secondary px-1.5 py-0.5 text-xs text-secondary-foreground"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default AdminGroups;
