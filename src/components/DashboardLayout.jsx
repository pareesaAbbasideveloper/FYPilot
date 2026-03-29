import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  FolderOpen,
  ClipboardList,
  LogOut,
  Menu,
  X,
  UserPlus,
  BookOpen,
  CheckSquare,
  Star,
} from "lucide-react";

const navByRole = {
  admin: [
    { label: "Dashboard", path: "/admin", icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: "Supervisors", path: "/admin/supervisors", icon: <Users className="h-4 w-4" /> },
    { label: "Students", path: "/admin/students", icon: <UserPlus className="h-4 w-4" /> },
  ],
  student: [
    { label: "My Groups", path: "/student", icon: <FolderOpen className="h-4 w-4" /> },
    { label: "Tasks", path: "/student/tasks", icon: <CheckSquare className="h-4 w-4" /> },
    { label: "All Projects", path: "/student/projects", icon: <BookOpen className="h-4 w-4" /> },
  ],
  supervisor: [
    { label: "Overview", path: "/supervisor", icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: "All Projects", path: "/supervisor/allprojects", icon: <BookOpen className="h-4 w-4" /> },
  ]
};

const DashboardLayout = ({ role, children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const items = navByRole[role];

  return (
    <div className="flex min-h-screen bg-background">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col gradient-primary transition-transform lg:static lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="flex h-16 items-center gap-3 px-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-primary">
            <GraduationCap className="h-5 w-5 text-sidebar-primary-foreground" />
          </div>
          <div>
            <h1 className="text-base font-bold text-sidebar-foreground">FYPILOT</h1>
            <p className="text-xs capitalize text-sidebar-muted">{role} Panel</p>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="ml-auto text-sidebar-foreground lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-4 flex-1 space-y-1 px-3">
          {items.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${active
                  ? "bg-sidebar-accent text-sidebar-primary"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                  }`}
              >
                {item.icon}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-sidebar-border p-3">
          <button
            onClick={() => navigate("/")}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center gap-4 border-b border-border bg-card px-4 lg:px-6">
          <button onClick={() => setSidebarOpen(true)} className="text-foreground lg:hidden">
            <Menu className="h-5 w-5" />
          </button>
          <div className="ml-auto flex items-center gap-3">
            <span className="text-sm text-muted-foreground capitalize">{role}</span>
            <div className="h-8 w-8 rounded-full gradient-accent" />
          </div>
        </header>
        <main className="flex-1 overflow-auto p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
