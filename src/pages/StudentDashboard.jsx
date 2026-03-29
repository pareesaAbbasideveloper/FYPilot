import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import { FolderOpen, Upload, Plus, FileText, Users } from "lucide-react";

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState("groups");

  const group = {
    title: "Disaster Management System",
    batch: "25F",
    supervisor: "Dr. Wahab Iqbal",
    members: ["Muhammad Asad", "Syed raahim shah", "Yasal zafri"],
    area: "Machine Learning",
  };

  const documents = [
    { name: "Proposal.pdf", date: "2025-01-15", status: "Uploaded" },
    { name: "SRS Document.pdf", date: "2025-02-01", status: "Uploaded" },
  ];

  return (
    <DashboardLayout role="student">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground">My Groups</h2>
        <p className="text-sm text-muted-foreground">View your assigned group and project</p>
      </div>

      {/* Group Card */}
      <div className="mb-6 rounded-xl border border-border bg-card p-6 shadow-card">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="rounded-md gradient-primary px-2 py-1 text-xs font-bold text-primary-foreground">{group.batch}</span>
              <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">Active</span>
            </div>
            <h3 className="text-lg font-semibold text-foreground">{group.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">Area: {group.area}</p>
            <p className="text-sm text-muted-foreground">Supervisor: {group.supervisor}</p>
          </div>
        </div>

        <div className="mt-4 border-t border-border pt-4">
          <h4 className="mb-2 text-sm font-medium text-foreground flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            Group Members
          </h4>
          <div className="flex flex-wrap gap-2">
            {group.members.map((m) => (
              <span key={m} className="inline-flex rounded-lg bg-secondary px-3 py-1.5 text-sm text-secondary-foreground">{m}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Documents */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-semibold text-foreground">Upload Documents</h3>
          <button className="flex items-center gap-2 rounded-lg gradient-accent px-3 py-2 text-xs font-medium text-accent-foreground hover:opacity-90 transition-all">
            <Upload className="h-3.5 w-3.5" />
            Upload
          </button>
        </div>

        {/* Upload area */}
        <div className="mb-4 flex items-center justify-center rounded-lg border-2 border-dashed border-border bg-secondary/30 p-8">
          <div className="text-center">
            <Plus className="mx-auto h-8 w-8 text-muted-foreground" />
            <p className="mt-2 text-sm text-muted-foreground">Drag & drop files or click to upload</p>
          </div>
        </div>

        {/* Document list */}
        <div className="space-y-2">
          {documents.map((doc) => (
            <div key={doc.name} className="flex items-center justify-between rounded-lg bg-secondary/30 px-4 py-3">
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-accent" />
                <div>
                  <p className="text-sm font-medium text-foreground">{doc.name}</p>
                  <p className="text-xs text-muted-foreground">{doc.date}</p>
                </div>
              </div>
              <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">{doc.status}</span>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;
