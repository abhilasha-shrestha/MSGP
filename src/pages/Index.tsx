import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, Recycle, TreePine, Award, Users, TrendingUp, MapPin, Phone, Mail } from "lucide-react";
import Header from "@/components/Header";
import FloatingParticles from "@/components/FloatingParticles";
import sustainableCity from "@/assets/sustainable-city.jpg";
import { useNavigate } from "react-router-dom";


const Index = () => {
  const [counters, setCounters] = useState({ waste: 0, trees: 0, co2: 0 });
 const navigate = useNavigate();
   const handleGetDemo = () => {
    navigate("/contact");
  };

  useEffect(() => {
    const animateCounters = () => {
      const targets = { waste: 1270500, trees: 127050, co2: 635250 };
      const duration = 2000;
      const steps = 60;
      const stepDuration = duration / steps;

      let step = 0;
      const timer = setInterval(() => {
        step++;
        const progress = step / steps;
        
        setCounters({
          waste: Math.floor(targets.waste * progress),
          trees: Math.floor(targets.trees * progress),
          co2: Math.floor(targets.co2 * progress),
        });

        if (step >= steps) {
          clearInterval(timer);
        }
      }, stepDuration);

      return () => clearInterval(timer);
    };

    const timeout = setTimeout(animateCounters, 1000);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="min-h-screen bg-earth-gradient relative">
      <FloatingParticles />
      <Header />
      
      {/* Hero Section */}
      <section className="relative z-10 pt-24 pb-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/50 z-0"></div>
        <div className="container mx-auto text-center relative z-10">
          <div className="max-w-6xl mx-auto">
            <br></br>
            <br></br>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 hero-text slide-up leading-tight">
              Welcome To <span className="text-eco-primary">MSGP</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 fade-in-up animation-delay-200 max-w-4xl mx-auto leading-relaxed">
              Meeting solid waste management needs of Bengaluru with state-of-the-art technology and sustainable solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center fade-in-up animation-delay-400 mb-12">
              <Button 
                size="lg" 
                className="eco-gradient hover:opacity-90 transition-all duration-300 eco-shadow text-white px-8 py-4 text-lg group" onClick={handleGetDemo}
              >
                <Phone className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                Get a demo
              </Button>
              
            </div>
            
            
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="eco-shadow scale-in animation-delay-200 bg-card/90 backdrop-blur-sm border-border/50 hover:eco-glow transition-all duration-300">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 bg-nature-gradient rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Recycle className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-eco-primary mb-2">
                  {counters.waste.toLocaleString()}+
                </div>
                <p className="text-muted-foreground">Tons of Total Waste Recycled</p>
              </CardContent>
            </Card>

            <Card className="eco-shadow scale-in animation-delay-400 bg-card/90 backdrop-blur-sm border-border/50 hover:eco-glow transition-all duration-300">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 bg-nature-gradient rounded-lg flex items-center justify-center mx-auto mb-4">
                  <TreePine className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-eco-primary mb-2">
                  {counters.trees.toLocaleString()}+
                </div>
                <p className="text-muted-foreground">Tons of Compost in Stock</p>
              </CardContent>
            </Card>

            <Card className="eco-shadow scale-in animation-delay-600 bg-card/90 backdrop-blur-sm border-border/50 hover:eco-glow transition-all duration-300">
              <CardContent className="pt-6 text-center">
                <div className="w-12 h-12 bg-nature-gradient rounded-lg flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-eco-primary mb-2">
                  {counters.co2.toLocaleString()}+
                </div>
                <p className="text-muted-foreground">Tons of Processed Waste</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
            <div className="fade-in-up">
              <div className="inline-flex items-center gap-2 bg-eco-primary/10 backdrop-blur-sm border border-eco-primary/20 rounded-full px-4 py-2 mb-6">
                <Leaf className="w-4 h-4 text-eco-primary" />
                <span className="text-sm font-medium text-eco-primary">About MSGP</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 hero-text leading-tight">
                India's First <span className="text-eco-primary">Waste Tech Park</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                MSGP Infra Tech Pvt. Ltd meets the Solid Waste Management (SWM) needs of urban Bengaluru. 
                We are equipped with state-of-the-art technology to recycle waste into useful products.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-eco-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="text-foreground">Recycling: Transform urban waste into valuable eco-products</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-eco-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="text-foreground">Eco System: Zero landfill solutions for sustainable cities</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-eco-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="text-foreground">Organic: Convert municipal waste into nutrient-rich manure</span>
                </div>
              </div>
              <Button size="lg" className="eco-gradient text-white px-8 py-4">
                Learn More About Us
              </Button>
            </div>
            <div className="relative fade-in-up animation-delay-200">
              <div className="relative overflow-hidden rounded-2xl eco-shadow-lg">
                <img 
                  src={sustainableCity} 
                  alt="Sustainable Bengaluru" 
                  className="w-full h-[500px] object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent"></div>
              </div>
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-eco-primary/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-eco-primary/20">
                <div className="text-center">
                  <div className="text-2xl font-bold text-eco-primary">24/7</div>
                  <div className="text-xs text-eco-primary">Operations</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      

      
      
    </div>
  );
};

export default Index;
