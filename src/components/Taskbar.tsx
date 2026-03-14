import { useLocation, useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { useState, useEffect } from "react";

const Taskbar = () => {
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname.startsWith("/shop")) {
      const params = new URLSearchParams(location.search);
      setSearchTerm(params.get("q") || "");
    } else {
      setSearchTerm("");
    }
  }, [location]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const term = searchTerm.trim();
    if (term) {
      navigate(`/shop?q=${encodeURIComponent(term)}`);
    } else {
      navigate(`/shop`);
    }
  };

  return (
    <div className="fixed top-16 left-0 right-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 h-12 flex items-center">
        <form onSubmit={onSubmit} className="w-full max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-10 pr-3 py-2 rounded-lg border border-border bg-background text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default Taskbar;
