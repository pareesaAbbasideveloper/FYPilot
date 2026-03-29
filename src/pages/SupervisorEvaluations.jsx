import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import { Star, ChevronDown, ChevronUp } from "lucide-react";

const evaluations = [
  {
    id: 1,
    project: "Disaster Management System",
    batch: "25F",
    students: [
      { name: "Muhammad Asad", marks: { proposal: 18, midterm: 35, final: null } },
      { name: "Syed raahim shah", marks: { proposal: 17, midterm: 33, final: null } },
      { name: "Yasal zafri", marks: { proposal: 19, midterm: 37, final: null } },
    ],
  },
  {
    id: 2,
    project: "E-Commerce Platform",
    batch: "25F",
    students: [
      { name: "Ali Hassan", marks: { proposal: 16, midterm: 30, final: null } },
      { name: "Fatima Noor", marks: { proposal: 18, midterm: 34, final: null } },
    ],
  },
];

const SupervisorEvaluations = () => {
  const [expanded, setExpanded] = useState(null);

  return (
    <DashboardLayout role="supervisor">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground">Evaluations</h2>
        <p className="text-sm text-muted-foreground">Grade and evaluate student work</p>
      </div>

      <div className="space-y-4">
        {evaluations.map((ev) => (
          <div key={ev.id} className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
            <button
              onClick={() => setExpanded(expanded === ev.id ? null : ev.id)}
              className="flex w-full items-center justify-between p-5 text-left hover:bg-secondary/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Star className="h-5 w-5 text-accent" />
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{ev.project}</h3>
                  <p className="text-xs text-muted-foreground">Batch: {ev.batch} · {ev.students.length} students</p>
                </div>
              </div>
              {expanded === ev.id ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
            </button>

            {expanded === ev.id && (
              <div className="border-t border-border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-secondary/50">
                      <th className="px-5 py-2.5 text-left font-semibold text-foreground">Student</th>
                      <th className="px-5 py-2.5 text-center font-semibold text-foreground">Proposal (20)</th>
                      <th className="px-5 py-2.5 text-center font-semibold text-foreground">Midterm (40)</th>
                      <th className="px-5 py-2.5 text-center font-semibold text-foreground">Final (40)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ev.students.map((s) => (
                      <tr key={s.name} className="border-t border-border">
                        <td className="px-5 py-2.5 font-medium text-foreground">{s.name}</td>
                        <td className="px-5 py-2.5 text-center text-muted-foreground">{s.marks.proposal}</td>
                        <td className="px-5 py-2.5 text-center text-muted-foreground">{s.marks.midterm}</td>
                        <td className="px-5 py-2.5 text-center text-muted-foreground">{s.marks.final ?? "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default SupervisorEvaluations;
