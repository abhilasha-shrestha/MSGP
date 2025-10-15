import { useState } from "react";
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button";
import { Menu, X, Leaf } from "lucide-react";
import logo from "@/assets/logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const handleLogin = () => {
    navigate("/login");
  };

  const handleRegister = () => {
    navigate("/register");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2 slide-up">
             <img 
              src={logo} 
              alt="MSGP Logo" 
              className="h-8 w-auto" 
            />
            
            <span className="text-2xl font-bold hero-text">MSGP</span>
          </div>

          
          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button  onClick={handleLogin} variant="ghost" className="hover:bg-eco-light transition-all duration-300">
              Login
            </Button>
            <Button onClick={handleRegister} className="eco-gradient hover:opacity-90 transition-all duration-300 eco-shadow">
              Register
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-eco-light rounded-lg transition-colors duration-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border/50 pt-4 fade-in-up">
            <nav className="flex flex-col space-y-4">
              <a href="#" className="text-foreground hover:text-primary transition-colors duration-300">
                About
              </a>
              <a href="#" className="text-foreground hover:text-primary transition-colors duration-300">
                Contact
              </a>
              <div className="flex flex-col space-y-2 pt-4">
                <Button onClick={handleLogin} variant="ghost" className="justify-start hover:bg-eco-light">
                  Login
                </Button>
                <Button onClick={handleRegister} className="justify-start eco-gradient hover:opacity-90">
                  Register
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;