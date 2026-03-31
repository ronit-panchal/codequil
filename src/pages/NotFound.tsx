import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Home, AlertTriangle } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background relative overflow-hidden p-4">
      <div className="absolute inset-0 bg-dots-subtle opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-destructive/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="glass-card p-10 md:p-16 max-w-lg w-full text-center relative z-10">
        <div className="mx-auto flex items-center justify-center w-20 h-20 mb-8 bg-destructive/10 rounded-full text-destructive">
          <AlertTriangle className="w-10 h-10" />
        </div>
        <h1 className="mb-4 text-6xl font-bold font-heading text-foreground">404</h1>
        <p className="mb-8 text-xl text-muted-foreground font-medium">Oops! The page you're looking for doesn't exist.</p>
        
        <Link 
          to="/" 
          className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 bg-primary text-primary-foreground font-semibold rounded-xl glow-hover transition-all"
        >
          <Home className="w-5 h-5" />
          <span>Return to Home</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
