import { CheckCircle2, Circle, Upload } from "lucide-react";

const StudentTaskCard = ({ task, index, total }) => {
  const isDone = task.checkedBySupervisor;

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
      {/* Header */}
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {isDone ? (
            <CheckCircle2 className="h-5 w-5 text-green-600" />
          ) : (
            <Circle className="h-5 w-5 text-muted-foreground" />
          )}
          <span className="text-xs font-medium">
            {isDone ? "Checked by Supervisor" : "Pending"}
          </span>
        </div>

        <span className="text-xs text-muted-foreground">
          Task {index + 1} of {total}
        </span>
      </div>

      {/* Title */}
      <h3
        className={`text-sm font-semibold ${
          isDone ? "line-through text-muted-foreground" : "text-foreground"
        }`}
      >
        {task.title}
      </h3>

      <p className="mt-1 text-xs text-muted-foreground">
        {task.description}
      </p>

      {/* Partner */}
      <div className="mt-3">
        <label className="text-xs text-muted-foreground">Partner with</label>
        <input
          disabled
          value={task.partner}
          className="mt-1 w-full rounded-md border bg-muted px-3 py-2 text-sm"
        />
      </div>

      {/* Total Task Marks */}
      <div className="mt-3 flex justify-between rounded-md bg-yellow-200 px-3 py-2 text-sm font-medium">
        <span>Total Marks</span>
        <span>{task.totalTaskMarks}</span>
      </div>

      {/* Upload Section (ONLY if not checked) */}
      {!isDone && (
        <div className="mt-4">
          <p className="text-xs text-muted-foreground">Upload Documents</p>

          <label className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-border bg-muted px-3 py-4 text-sm hover:bg-accent/10">
            <Upload className="h-4 w-4" />
            Upload File
            <input type="file" className="hidden" />
          </label>
        </div>
      )}

      {/* Marks Obtained */}
      {isDone && (
        <div className="mt-4 space-y-2">
          <div className="flex justify-between rounded-md bg-green-200 px-3 py-2 text-sm font-medium">
            <span>My Mark Obtained</span>
            <span>{task.myMarks}</span>
          </div>

          <div className="flex justify-between rounded-md bg-blue-200 px-3 py-2 text-sm font-medium">
            <span>Total Marks Obtained</span>
            <span>{task.totalMarks}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentTaskCard;