import { Switch, Route, Router as WouterRouter } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SITE_BASE } from "@/lib/config";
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
import BlogPost from "@/pages/BlogPost";
import Contact from "@/pages/Contact";
import Pricing from "@/pages/Pricing";

function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/">
        <PageLayout><Home /></PageLayout>
      </Route>
      <Route path="/about">
        <PageLayout><About /></PageLayout>
      </Route>
      <Route path="/services">
        <PageLayout><Services /></PageLayout>
      </Route>
      <Route path="/workshops">
        <PageLayout><Workshops /></PageLayout>
      </Route>
      <Route path="/admissions">
        <PageLayout><Admissions /></PageLayout>
      </Route>
      <Route path="/testimonials">
        <PageLayout><Testimonials /></PageLayout>
      </Route>
      <Route path="/blog">
        <PageLayout><Blog /></PageLayout>
      </Route>
      <Route path="/blog/:slug">
        <BlogPost />
      </Route>
      <Route path="/contact">
        <PageLayout><Contact /></PageLayout>
      </Route>
      <Route path="/pricing">
        <Pricing />
      </Route>
      <Route path="/plans">
        <Pricing />
      </Route>
      <Route path="/payment">
        <Pricing />
      </Route>
      <Route>
        <PageLayout><NotFound /></PageLayout>
      </Route>
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={SITE_BASE}>
          <Toaster />
          <Router />
        </WouterRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
