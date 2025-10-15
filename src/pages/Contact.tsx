// pages/Contact.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {  Phone, Mail, MapPin, User, MessageSquare } from "lucide-react";
import FloatingParticles from "@/components/FloatingParticles";

const Contact = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Demo request:", formData);
    // You can add API call here
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-earth-gradient flex items-center justify-center p-4 relative">
      <FloatingParticles />
      
      <div className="w-full max-w-4xl relative z-10">
        <div className="text-center mb-8 fade-in-up">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-nature-gradient rounded-2xl eco-glow mb-4">
            <Phone className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold hero-text mb-2">Get a Demo</h1>
          <p className="text-xl text-muted-foreground">See how MSGP can transform your waste management</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          

          {/* Contact Form */}
          <Card className="eco-shadow bg-card/90 backdrop-blur-sm border-border/50 lg:col-span-6">
            <CardHeader>
              <CardTitle className="text-eco-primary">Request a Demo</CardTitle>
              <CardDescription>Fill out the form and our team will get back to you within 24 hours</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="name"
                        type="text"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleChange}
                        className="pl-10 h-12 border-border/50 focus:border-eco-primary"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        className="pl-10 h-12 border-border/50 focus:border-eco-primary"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm font-medium">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        className="pl-10 h-12 border-border/50 focus:border-eco-primary"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="company" className="text-sm font-medium">Company/Organization</Label>
                    <Input
                      id="company"
                      type="text"
                      placeholder="Enter your company name"
                      value={formData.company}
                      onChange={handleChange}
                      className="h-12 border-border/50 focus:border-eco-primary"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm font-medium">Message</Label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <Textarea
                      id="message"
                      placeholder="Tell us about your waste management needs..."
                      value={formData.message}
                      onChange={handleChange}
                      className="pl-10 min-h-[120px] border-border/50 focus:border-eco-primary"
                      required
                    />
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    type="submit"
                    className="flex-1 h-12 eco-gradient hover:opacity-90 transition-all duration-300 eco-shadow text-white font-medium"
                  >
                    Request Demo
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate("/")}
                    className="h-12 border-eco-primary text-eco-primary hover:bg-eco-primary hover:text-white"
                  >
                    Back to Home
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Contact;