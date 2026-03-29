import { Toaster } from "./components/ui/toaster";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SignIn from "./pages/SignIn";
import NotFound from "./pages/NotFound";
import AdminDashboard from "./pages/AdminDashboard";
import AdminRegister from "./pages/AdminRegister";
import AdminSupervisors from "./pages/AdminSupervisors";
import AdminStudents from "./pages/AdminStudents";
import AdminRequests from "./pages/AdminRequests";
import AdminGroups from "./pages/AdminGroups";
import StudentDashboard from "./pages/StudentDashboard";
import StudentProjects from "./pages/StudentProjects";
import StudentTasks from "./pages/StudentTasks";
import SupervisorDashboard from "./pages/SupervisorDashboard";
import SupervisorAllProjects from "./pages/SupervisorProjects";
import SupervisorTasks from "./pages/SupervisorTasks";
import SupervisorEvaluations from "./pages/SupervisorEvaluations";
import BatchDetails from "./pages/BatchDetails";
import SupervisorIndiviualGroup from "./pages/SupervisorIndiviualGroup";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SignIn />} />
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/register" element={<AdminRegister />} />
          <Route path="/admin/supervisors" element={<AdminSupervisors />} />
          <Route path="/admin/students" element={<AdminStudents />} />
          <Route path="/admin/requests" element={<AdminRequests />} />
          <Route path="/admin/groups" element={<AdminGroups />} />
          {/* Student Routes */}
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/student/projects" element={<StudentProjects />} />
          <Route path="/student/tasks" element={<StudentTasks />} />
          <Route path="/admin/batch/:batchId" element={<BatchDetails />} />
          {/* Supervisor Routes */}
          <Route path="/supervisor" element={<SupervisorDashboard />} />
          <Route path="/supervisor/:groupId" element={<SupervisorIndiviualGroup />} />
          <Route path="/supervisor/allprojects" element={<SupervisorAllProjects />} />
          <Route path="/supervisor/tasks" element={<SupervisorTasks />} />
          <Route path="/supervisor/evaluations" element={<SupervisorEvaluations />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
