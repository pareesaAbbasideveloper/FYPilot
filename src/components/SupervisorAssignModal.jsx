import { useState } from "react";

const mockGroups = [
  { id: 1, name: "Smart Trolley Management", batch: "25F", assignedTo: 1 },
  { id: 2, name: "AI Health Prediction", batch: "25F", assignedTo: null },
  { id: 3, name: "E-Commerce System", batch: "25S", assignedTo: 2 },
  { id: 4, name: "IoT Based Farming", batch: "25F", assignedTo: null },
];

const SupervisorAssignModal = ({ open, onClose, supervisor }) => {
  const [showAvailable, setShowAvailable] = useState(false);

  if (!open || !supervisor) return null;

  // Groups already assigned to this supervisor
  const assignedGroups = mockGroups.filter(
    (g) => g.assignedTo === supervisor.id
  );

  // Groups not assigned to anyone
  const availableGroups = mockGroups.filter(
    (g) => !g.assignedTo
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-3xl rounded-2xl bg-card p-6 shadow-xl">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-xl font-semibold">
              {supervisor.name}
            </h3>
            <p className="text-sm text-muted-foreground">
              Assigned Groups
            </p>
          </div>
          <button onClick={onClose} className="text-muted-foreground">✕</button>
        </div>

        {/* Assigned Groups */}
        <div className="space-y-4">
          {assignedGroups.length > 0 ? (
            assignedGroups.map((group) => (
              <div
                key={group.id}
                className="flex justify-between items-center rounded-xl border bg-green-50 p-4"
              >
                <div>
                  <p className="font-medium">{group.name}</p>
                  <p className="text-xs text-muted-foreground">
                    Batch: {group.batch}
                  </p>
                </div>
                <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-700 font-medium">
                  Assigned
                </span>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">
              No groups assigned yet.
            </p>
          )}
        </div>

        {/* Assign Button */}
        <div className="mt-6">
          <button
            onClick={() => setShowAvailable(!showAvailable)}
            className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:opacity-90 transition-all"
          >
            {showAvailable ? "Hide Available Groups" : "Assign Group"}
          </button>
        </div>

        {/* Available Groups Section */}
        {showAvailable && (
          <div className="mt-6 space-y-4 border-t pt-6">
            <h4 className="text-sm font-semibold text-muted-foreground">
              Available Groups
            </h4>

            {availableGroups.length > 0 ? (
              availableGroups.map((group) => (
                <div
                  key={group.id}
                  className="flex justify-between items-center rounded-xl border bg-muted/30 p-4"
                >
                  <div>
                    <p className="font-medium">{group.name}</p>
                    <p className="text-xs text-muted-foreground">
                      Batch: {group.batch}
                    </p>
                  </div>

                  <button className="px-4 py-1.5 rounded-lg bg-primary text-white text-sm font-medium hover:opacity-90 transition-all">
                    Assign
                  </button>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">
                No available groups.
              </p>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default SupervisorAssignModal;