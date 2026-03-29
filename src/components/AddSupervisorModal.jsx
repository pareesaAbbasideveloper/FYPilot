import { useState } from "react";
import { X } from "lucide-react";

const AddSupervisorModal = ({ open, onClose, onAdd }) => {
  const [form, setForm] = useState({ name: "", area: "", head: "No", ranking: "", proposal: "", qualification: "", details: "" });

  if (!open) return null;

  const update = (key, val) => setForm({ ...form, [key]: val });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ ...form, projects: 0 });
    setForm({ name: "", area: "", head: "No", ranking: "", proposal: "", qualification: "", details: "" });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/20 backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-lg max-h-[90vh] overflow-auto rounded-xl border border-border bg-card p-6 shadow-lg" onClick={(e) => e.stopPropagation()}>
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Add Supervisor</h3>
          <button onClick={onClose} className="rounded-md p-1 text-muted-foreground hover:bg-secondary hover:text-foreground">
            <X className="h-5 w-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-1">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Supervisor Area</label>
              <input value={form.area} onChange={(e) => update("area", e.target.value)} placeholder="e.g. Machine Learning" className="w-full rounded-lg border border-input bg-background py-2.5 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20" />
            </div>

          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Full Name</label>
            <input value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Dr. Full Name" className="w-full rounded-lg border border-input bg-background py-2.5 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Ranking</label>
            <input value={form.ranking} onChange={(e) => update("ranking", e.target.value)} placeholder="e.g. Professor" className="w-full rounded-lg border border-input bg-background py-2.5 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20" />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Expert Qualification</label>
            <input value={form.qualification} onChange={(e) => update("qualification", e.target.value)} placeholder="Qualifications" className="w-full rounded-lg border border-input bg-background py-2.5 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">Professional Details</label>
            <textarea value={form.details} onChange={(e) => update("details", e.target.value)} placeholder="Additional details..." rows={3} className="w-full rounded-lg border border-input bg-background py-2.5 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 resize-none" />
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors">Cancel</button>
            <button type="submit" className="rounded-lg gradient-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:opacity-90 transition-all">Add Supervisor</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSupervisorModal;
