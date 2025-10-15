import { useState } from "react";
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, Mail, Lock } from "lucide-react";
import FloatingParticles from "@/components/FloatingParticles";
import logo from "@/assets/logo.png";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log("Login attempt:", { email, password });
  };
  const handleRegister = () => {
    navigate("/register");
  };

  const handleBackToHome = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-earth-gradient flex items-center justify-center p-4 relative">
      <FloatingParticles />
      
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8 fade-in-up">
          <div className="inline-flex items-center justify-center w-16 h-16 ">
            <img 
              src={logo} 
              alt="MSGP Logo" 
              className="h-8 w-auto" // Adjust height as needed
            />
          </div>
          <h1 className="text-3xl font-bold hero-text mb-2">Welcome Back</h1>
          <p className="text-muted-foreground">Sign in to your sustainability dashboard</p>
        </div>

        <Card className="eco-shadow scale-in animation-delay-200 bg-card/90 backdrop-blur-sm border-border/50">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-eco-primary">Login</CardTitle>
            <CardDescription className="text-center">
              Enter your credentials to access your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email Address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-12 border-border/50 focus:border-eco-primary focus:ring-eco-primary/20"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-foreground">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 h-12 border-border/50 focus:border-eco-primary focus:ring-eco-primary/20"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-2 text-sm">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-border/50 text-eco-primary focus:ring-eco-primary/20"
                  />
                  <span className="text-muted-foreground">Remember me</span>
                </label>
                <a href="#" className="text-sm text-eco-primary hover:text-eco-secondary transition-colors duration-300">
                  Forgot password?
                </a>
              </div>

              <Button
                type="submit"
                className="w-full h-12 eco-gradient hover:opacity-90 transition-all duration-300 eco-shadow text-white font-medium"
              >
                Sign In
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-muted-foreground">
                Don't have an account?{" "}
                <a href="/register" className="text-eco-primary hover:text-eco-secondary transition-colors duration-300 font-medium">
                  Sign up
                </a>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;