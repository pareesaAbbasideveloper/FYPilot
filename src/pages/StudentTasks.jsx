import DashboardLayout from "../components/DashboardLayout";
import StudentTaskCard from "../components/StudentTaskCard";

const myTasks = [
  {
    id: 1,
    title: "Make the Document of the project and finalize the Design",
    description: "Lorem Ipsum is simply dummy text.",
    partner: "Muhammad Ali Umrani",
    myMarks: "10/20",
    totalMarks: "30/40",
    checkedBySupervisor: true,
  },
  {
    id: 2,
    title: "Implement frontend dashboard",
    description: "Create student dashboard UI",
    partner: "Ahmed Raza",
    myMarks: "—",
    totalMarks: "30",
    checkedBySupervisor: false,
  },
];

const StudentTasks = () => {
  const totalTasks = myTasks.length;

  return (
    <DashboardLayout role="student">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">My Tasks</h2>
        <p className="text-sm text-muted-foreground">
          Total Tasks: <span className="font-medium">{totalTasks}</span>
        </p>
      </div>

      <div className="space-y-4">
        {myTasks.map((task, index) => (
          <StudentTaskCard
            key={task.id}
            task={task}
            index={index}
            total={totalTasks}
          />
        ))}
      </div>
    </DashboardLayout>
  );
};

export default StudentTasks;