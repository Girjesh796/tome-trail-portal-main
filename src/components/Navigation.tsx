import { Link, useLocation } from "react-router-dom";
import { BookOpen } from "lucide-react";

const Navigation = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary hover:text-primary/80 transition-colors">
            <BookOpen className="h-6 w-6" />
            <span>Central Library</span>
          </Link>
          
          <div className="flex gap-6">
            <Link 
              to="/" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/") ? "text-primary" : "text-foreground/70"
              }`}
            >
              Home
            </Link>
            <Link 
              to="/books" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/books") ? "text-primary" : "text-foreground/70"
              }`}
            >
              Books
            </Link>
            <Link 
              to="/issue-book" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/issue-book") ? "text-primary" : "text-foreground/70"
              }`}
            >
              Issue Book
            </Link>
            <Link 
              to="/register" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/register") ? "text-primary" : "text-foreground/70"
              }`}
            >
              Register
            </Link>
            <Link 
              to="/admin-login" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/admin-login") ? "text-primary" : "text-foreground/70"
              }`}
            >
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
