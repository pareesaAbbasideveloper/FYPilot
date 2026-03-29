import { useParams } from "react-router-dom";
import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

const mockGroups = [
    {
        id: 1,
        title: "Disaster Management System",
        members: ["Ali Raza", "Farhan Ali", "Sumaria Hussan"],
        supervisor: "Hafiz Wahab Raza",
        approvedCount: 2
    },
    {
        id: 2,
        title: "Disaster Management System",
        members: ["Ali Raza", "Farhan Ali", "Sumaria Hussan"],
        supervisor: "Hafiz Wahab Raza",
        approvedCount: 1
    },
];


const students = [
    {
        id: 1,
        name: "Muhammad Asad",
        group: {
            name: "Disaster Management System",
            approvedCount: 3,
        },
    },
    {
        id: 2,
        name: "Syed raahim shah",
        group: {
            name: "AI Health Prediction",
            approvedCount: 1,
        },
    },
    {
        id: 3,
        name: "Yasal zafri",
        group: null, // not in group
    },
];


const GroupCard = ({ group }) => {
    return (
        <div className="relative rounded-2xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-all">

            {/* Approval Badge */}
            <div className="absolute top-4 right-4">
                <div className={`px-3 py-1 rounded-full text-xs font-semibold 
          ${group.approvedCount >= 3
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}>
                    {group.approvedCount}/3 Approved
                </div>
            </div>

            {/* Project Title */}
            <h3 className="text-xl font-semibold text-foreground mb-4">
                {group.title}
            </h3>

            <div className="grid grid-cols-2 gap-6">

                {/* Members Section */}
                <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                        Group Members
                    </p>
                    <div className="space-y-1">
                        {group.members.map((member, i) => (
                            <div
                                key={i}
                                className="rounded-lg bg-muted px-3 py-1 text-sm"
                            >
                                {member}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Supervisor Section */}
                <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                        Supervisor
                    </p>
                    <div className="rounded-lg bg-blue-50 text-blue-700 px-3 py-2 text-sm font-medium">
                        {group.supervisor}
                    </div>
                </div>

            </div>

            {/* Approval Progress Bar */}
            <div className="mt-6">
                <div className="flex justify-between text-xs mb-1 text-muted-foreground">
                    <span>Approval Progress</span>
                    <span>{Math.min(group.approvedCount, 3) * 33}%</span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div
                        className="h-full bg-primary transition-all"
                        style={{ width: `${Math.min(group.approvedCount, 3) * 33}%` }}
                    />
                </div>
            </div>
        </div>
    );
};


const StatCard = ({ title, value }) => (
    <div className="rounded-xl border bg-card p-4 shadow-sm">
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="text-xl font-bold">{value}</p>
    </div>
);


const StudentCard = ({ student }) => {
    const getStatus = () => {
        if (!student.group)
            return { text: "Not in Group", color: "bg-gray-100 text-gray-700" };

        if (student.group.approvedCount >= 3)
            return { text: "Approved Group", color: "bg-green-100 text-green-700" };

        return { text: "Non Approved Group", color: "bg-yellow-100 text-yellow-700" };
    };

    const status = getStatus();

    return (
        <div className="rounded-xl border bg-card p-4 shadow-sm hover:shadow-md transition-all flex justify-between items-center">

            <div>
                <h4 className="font-semibold text-foreground">
                    {student.name}
                </h4>
                <p className="text-sm text-muted-foreground">
                    {student.group ? student.group.name : "No Group Assigned"}
                </p>
            </div>

            <div className={`px-3 py-1 rounded-full text-xs font-semibold ${status.color}`}>
                {status.text}
            </div>
        </div>
    );
};
const BatchDetails = () => {
    const FilterButton = ({ label, value }) => (
        <button
            onClick={() => setStudentFilter(value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all
      ${studentFilter === value
                    ? "bg-primary text-white"
                    : "bg-muted hover:bg-muted/70"
                }`}
        >
            {label}
        </button>
    );

    const { batchId } = useParams();
    const [activeTab, setActiveTab] = useState("groups");
    const [studentFilter, setStudentFilter] = useState("all");

    const filteredStudents = students.filter((student) => {
        if (studentFilter === "approved")
            return student.group && student.group.approvedCount >= 3;

        if (studentFilter === "nonApproved")
            return student.group && student.group.approvedCount < 3;

        if (studentFilter === "notInGroup")
            return !student.group;

        return true;
    });
    return (
        <DashboardLayout role="admin">
            <div className="space-y-6">

                {/* Header */}
                <h2 className="text-xl font-bold">Session: {batchId}</h2>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                    <StatCard title="Supervisor" value="18" />
                    <StatCard title="Student" value="219" />
                    <StatCard title="Groups" value="26" />
                </div>

                {/* Tabs */}
                <div className="flex gap-4">
                    <button
                        onClick={() => setActiveTab("groups")}
                        className={`px-4 py-2 rounded-lg ${activeTab === "groups"
                            ? "bg-primary text-white"
                            : "bg-muted"
                            }`}
                    >
                        Groups
                    </button>

                    <button
                        onClick={() => setActiveTab("students")}
                        className={`px-4 py-2 rounded-lg ${activeTab === "students"
                            ? "bg-primary text-white"
                            : "bg-muted"
                            }`}
                    >
                        Students
                    </button>
                </div>

                {/* Content */}
                {activeTab === "groups" && (
                    <div className="space-y-4">
                        {mockGroups.map((group) => (
                            <GroupCard key={group.id} group={group} />
                        ))}
                    </div>
                )}
                {activeTab === "students" && (
                    <>
                        <div className="flex gap-3 mb-4">
                            <FilterButton label="All" value="all" />
                            <FilterButton label="Approved Group" value="approved" />
                            <FilterButton label="Non Approved Group" value="nonApproved" />
                            <FilterButton label="Not in Group" value="notInGroup" />
                        </div>
                        <div className="space-y-4">
                            {filteredStudents.map((student) => (
                                <StudentCard key={student.id} student={student} />
                            ))}
                        </div>
                    </>
                )}
            </div>

        </DashboardLayout>
    );
};

export default BatchDetails;