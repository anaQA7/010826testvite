import { useState, useEffect } from "react";
import { Menu, User, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-xl shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="px-6 lg:px-16 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <h1 className="text-2xl font-display font-bold text-airbnb-pink">
            airbnb
          </h1>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-4">
          <Button
            variant={"destructive"}
            className="hidden md:flex text-sm font-body font-semibold text-text-primary hover:bg-gray-100 rounded-full px-4"
          >
            Airbnb your home
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="rounded-full hover:bg-gray-100"
          >
            <Globe className="h-5 w-5 text-text-primary" />
          </Button>

          {/* User menu */}
          <Button
            variant="outline"
            className="flex items-center gap-2 rounded-full border-border-light py-2 px-3 hover:shadow-md transition-shadow"
          >
            <Menu className="h-4 w-4 text-text-secondary" />
            <div className="w-8 h-8 rounded-full bg-text-secondary flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
          </Button>
        </div>
      </div>
    </header>
  );
}
