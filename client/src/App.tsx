import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Workshops from "@/pages/Workshops";
import Admissions from "@/pages/Admissions";
import Testimonials from "@/pages/Testimonials";
import Blog from "@/pages/Blog";
import Contact from "@/pages/Contact";
import Payment from "@/pages/Payment";
import AdminLogin from "@/pages/admin/Login";
import AdminDashboard from "@/pages/admin/Dashboard";
import StudentLogin from "@/pages/student/Login";
import StudentRegister from "@/pages/student/Register";
import StudentDashboard from "@/pages/student/Dashboard";

function Router() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/">
        <Header />
        <Home />
        <Footer />
      </Route>
      <Route path="/about">
        <Header />
        <About />
        <Footer />
      </Route>
      <Route path="/services">
        <Header />
        <Services />
        <Footer />
      </Route>
      <Route path="/workshops">
        <Header />
        <Workshops />
        <Footer />
      </Route>
      <Route path="/admissions">
        <Header />
        <Admissions />
        <Footer />
      </Route>
      <Route path="/testimonials">
        <Header />
        <Testimonials />
        <Footer />
      </Route>
      <Route path="/blog">
        <Header />
        <Blog />
        <Footer />
      </Route>
      <Route path="/contact">
        <Header />
        <Contact />
        <Footer />
      </Route>
      <Route path="/payment">
        <Header />
        <Payment />
        <Footer />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin/dashboard" component={AdminDashboard} />

      {/* Student Routes */}
      <Route path="/student/login" component={StudentLogin} />
      <Route path="/student/register" component={StudentRegister} />
      <Route path="/student/dashboard" component={StudentDashboard} />

      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
