import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 text-center">
      <GraduationCap className="mb-4 h-12 w-12 text-accent" />
      <h1 className="text-6xl font-bold text-foreground">404</h1>
      <p className="mt-2 text-lg text-muted-foreground">Page not found</p>
      <Link
        to="/"
        className="mt-6 inline-flex rounded-lg gradient-accent px-6 py-2.5 text-sm font-semibold text-accent-foreground hover:opacity-90 transition-all"
      >
        Back to Sign In
      </Link>
    </div>
  );
};

export default NotFound;
