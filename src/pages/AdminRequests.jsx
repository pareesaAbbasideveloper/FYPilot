import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import { Check, X, Eye } from "lucide-react";

const initialRequests = [
  {
    id: 1,
    title: "Disaster Management System",
    supervisor: "Dr. Wahab Iqbal",
    students: ["Ahmed Raza", "Maham Shahid"],
    area: "Machine Learning",
    status: "pending",
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    supervisor: "Dr. Aqib Ali Khan",
    students: ["Ali Hassan", "Fatima Noor"],
    area: "Web Systems",
    status: "pending",
  },
  {
    id: 3,
    title: "Traffic Management System",
    supervisor: "Dr. Muneer Ahmad",
    students: ["Sara Khan", "Usman Ali"],
    area: "IoT",
    status: "pending",
  },
];

const AdminRequests = () => {
  const [requests, setRequests] = useState(initialRequests);

  const updateStatus = (id, status) => {
    setRequests(requests.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  return (
    <DashboardLayout role="admin">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground">FYP Requests</h2>
        <p className="text-sm text-muted-foreground">Approve or deny project proposals</p>
      </div>

      <div className="space-y-4">
        {requests.map((req) => (
          <div
            key={req.id}
            className="rounded-xl border border-border bg-card p-5 shadow-card transition-all hover:shadow-card-hover"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-base font-semibold text-foreground">{req.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Supervisor: <span className="font-medium text-foreground">{req.supervisor}</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  Area: <span className="font-medium text-foreground">{req.area}</span>
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {req.students.map((s) => (
                    <span
                      key={s}
                      className="inline-flex rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {req.status === "pending" ? (
                  <>
                    <button
                      onClick={() => updateStatus(req.id, "approved")}
                      className="flex items-center gap-1.5 rounded-lg bg-success px-3 py-2 text-xs font-medium text-success-foreground hover:opacity-90 transition-all"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Approve
                    </button>
                    <button
                      onClick={() => updateStatus(req.id, "denied")}
                      className="flex items-center gap-1.5 rounded-lg bg-destructive px-3 py-2 text-xs font-medium text-destructive-foreground hover:opacity-90 transition-all"
                    >
                      <X className="h-3.5 w-3.5" />
                      Deny
                    </button>
                  </>
                ) : (
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                      req.status === "approved"
                        ? "bg-success/10 text-success"
                        : "bg-destructive/10 text-destructive"
                    }`}
                  >
                    {req.status === "approved" ? "Approved" : "Denied"}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default AdminRequests;
