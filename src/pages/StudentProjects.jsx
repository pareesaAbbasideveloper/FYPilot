import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

/* Dummy users */
const STUDENTS = ["Huraira Shahid", "Kamal Hussain", "Ali Ahmed"];
const SUPERVISORS = ["Dr Ali Raza", "Dr Ahmed Khan"];

/* Dummy invited group (Invitations tab) */
const INVITED_GROUP = {
  id: 999,
  title: "AI Attendance System",
  description: "You have been invited to join this group.",
  studentsInvited: ["Huraira Shahid"],
  supervisorsInvited: ["Dr Ali Raza"],
  isInvitedGroup: true,
};

const StudentProjects = () => {
  const [activeTab, setActiveTab] = useState("created");

  const [groups, setGroups] = useState([]);
  const [activeGroup, setActiveGroup] = useState(null);

  const [showAddGroup, setShowAddGroup] = useState(false);
  const [showInvite, setShowInvite] = useState(false);

  const [selectedStudents, setSelectedStudents] = useState([]);
  const [selectedSupervisors, setSelectedSupervisors] = useState([]);

  return (
    <DashboardLayout role="student">
      {/* Tabs */}
      <div className="mb-4 flex gap-3">
        <button
          onClick={() => setActiveTab("created")}
          className={`rounded-md border px-5 py-2 text-sm ${
            activeTab === "created" ? "bg-yellow-200 font-medium" : "bg-card"
          }`}
        >
          My Created
        </button>

        <button
          onClick={() => setActiveTab("invitation")}
          className={`rounded-md border px-5 py-2 text-sm ${
            activeTab === "invitation" ? "bg-yellow-200 font-medium" : "bg-card"
          }`}
        >
          Invitations
        </button>
      </div>

      {/* ================= MY CREATED ================= */}
      {activeTab === "created" && (
        <>
          {activeGroup ? (
            <div className="w-full rounded-2xl border bg-card p-6">
              <h3 className="text-lg font-semibold">{activeGroup.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {activeGroup.description}
              </p>

              {/* Students */}
              <div className="mt-5">
                <h4 className="mb-2 text-sm font-medium">
                  Student Invitations Sent
                </h4>

                {activeGroup?.studentsInvited?.length === 0 ? (
                  <p className="text-xs text-muted-foreground">
                    No students invited
                  </p>
                ) : (
                  activeGroup?.studentsInvited?.map((name, i) => (
                    <div
                      key={name}
                      className="mb-2 rounded-md bg-yellow-200 px-3 py-2 text-sm"
                    >
                      {i + 1}. {name}
                    </div>
                  ))
                )}
              </div>

              {/* Supervisors */}
              <div className="mt-6">
                <h4 className="mb-2 text-sm font-medium">
                  Supervisor Invitations Sent
                </h4>

                {activeGroup?.supervisorsInvited?.length === 0 ? (
                  <p className="text-xs text-muted-foreground">
                    No supervisors invited
                  </p>
                ) : (
                  activeGroup?.supervisorsInvited?.map((name, i) => (
                    <div
                      key={name}
                      className="mb-2 rounded-md bg-yellow-200 px-3 py-2 text-sm"
                    >
                      {i + 1}. {name}
                    </div>
                  ))
                )}
              </div>

              <button
                onClick={() => setShowInvite(true)}
                className="mt-4 rounded-md border px-4 py-1 text-sm"
              >
                Send Invitation
              </button>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No group created yet.
            </p>
          )}

          <div className="mt-6">
            <button
              onClick={() => setShowAddGroup(true)}
              className="rounded-md border px-4 py-2 text-sm"
            >
              Add Group
            </button>
          </div>
        </>
      )}

      {/* ================= INVITATIONS ================= */}
      {activeTab === "invitation" && (
        <div className="w-full rounded-2xl border bg-card p-6">
          <h3 className="text-lg font-semibold">{INVITED_GROUP.title}</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            {INVITED_GROUP.description}
          </p>

          <button className="mt-4 rounded-md border px-4 py-1 text-sm">
            Accept Invitation
          </button>
        </div>
      )}

      {/* ================= MODALS ================= */}
      {showAddGroup && (
        <AddGroupModal
          onClose={() => setShowAddGroup(false)}
          onCreate={(group) => {
            setActiveGroup(group); // temp
            setShowAddGroup(false);
            setShowInvite(true); // go to invite
          }}
        />
      )}

      {showInvite && (
        <InviteModal
          selectedStudents={selectedStudents}
          setSelectedStudents={setSelectedStudents}
          selectedSupervisors={selectedSupervisors}
          setSelectedSupervisors={setSelectedSupervisors}
          onClose={() => setShowInvite(false)}
          onSend={() => {
            const finalGroup = {
              ...activeGroup,
              id: Date.now(),
              studentsInvited: selectedStudents,
              supervisorsInvited: selectedSupervisors,
            };

            setGroups([...groups, finalGroup]);
            setActiveGroup(finalGroup);

            setSelectedStudents([]);
            setSelectedSupervisors([]);
            setShowInvite(false);
          }}
        />
      )}
    </DashboardLayout>
  );
};

export default StudentProjects;

/* ================= MODAL COMPONENTS ================= */

const AddGroupModal = ({ onClose, onCreate }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  return (
    <Modal>
      <h3 className="mb-3 text-lg font-semibold">Add Group</h3>

      <input
        placeholder="Group Title"
        className="mb-2 w-full rounded-md border px-3 py-2 text-sm"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        className="mb-4 w-full rounded-md border px-3 py-2 text-sm"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <div className="flex justify-end gap-2">
        <button onClick={onClose}>Cancel</button>
        <button
          onClick={() => onCreate({ title, description })}
          className="rounded-md bg-yellow-200 px-4 py-1 text-sm"
        >
          Next
        </button>
      </div>
    </Modal>
  );
};

const InviteModal = ({
  selectedStudents,
  setSelectedStudents,
  selectedSupervisors,
  setSelectedSupervisors,
  onClose,
  onSend,
}) => {
  const toggle = (list, setList, value) =>
    setList(
      list.includes(value)
        ? list.filter((i) => i !== value)
        : [...list, value]
    );

  return (
    <Modal>
      <h3 className="mb-3 text-lg font-semibold">Send Invitation</h3>

      <p className="text-sm font-medium">Students</p>
      {STUDENTS.map((s) => (
        <label key={s} className="block text-sm">
          <input
            type="checkbox"
            className="mr-2"
            checked={selectedStudents.includes(s)}
            onChange={() => toggle(selectedStudents, setSelectedStudents, s)}
          />
          {s}
        </label>
      ))}

      <p className="mt-4 text-sm font-medium">Supervisors</p>
      {SUPERVISORS.map((s) => (
        <label key={s} className="block text-sm">
          <input
            type="checkbox"
            className="mr-2"
            checked={selectedSupervisors.includes(s)}
            onChange={() =>
              toggle(selectedSupervisors, setSelectedSupervisors, s)
            }
          />
          {s}
        </label>
      ))}

      <div className="mt-4 flex justify-end gap-2">
        <button onClick={onClose}>Cancel</button>
        <button
          onClick={onSend}
          className="rounded-md bg-yellow-200 px-4 py-1 text-sm"
        >
          Send
        </button>
      </div>
    </Modal>
  );
};

const Modal = ({ children }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
    <div className="w-full max-w-md rounded-xl bg-white p-6">
      {children}
    </div>
  </div>
);