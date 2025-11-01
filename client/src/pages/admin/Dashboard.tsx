import { useState } from "react";
import { useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  Users,
  CreditCard,
  Settings,
  LogOut,
  TrendingUp,
  DollarSign,
  Mail,
  BookOpen,
  Star,
  Briefcase,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { StatsCards } from "@/components/admin/StatsCards";
import { HomepageEditor } from "@/components/admin/HomepageEditor";
import { ServicesManager } from "@/components/admin/ServicesManager";
import { BlogsManager } from "@/components/admin/BlogsManager";
import { TestimonialsManager } from "@/components/admin/TestimonialsManager";
import { ContactsViewer } from "@/components/admin/ContactsViewer";
import { PaymentsViewer } from "@/components/admin/PaymentsViewer";
import type { Admin } from "@shared/schema";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("overview");
  const { toast } = useToast();

  // Check admin session
  const { data: admin, isLoading: sessionLoading } = useQuery<Admin>({
    queryKey: ["/api/admin/session"],
    retry: false,
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", "/api/admin/logout", {});
    },
    onSuccess: () => {
      toast({
        title: "Logged Out",
        description: "You have been logged out successfully",
      });
      setLocation("/admin/login");
    },
  });

  // Redirect to login if not authenticated
  if (!sessionLoading && !admin) {
    setLocation("/admin/login");
    return null;
  }

  if (sessionLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src="/attached_assets/prepadoo-academy-logo.png" 
                alt="Prepadoo Academy Logo" 
                className="h-12 w-auto object-contain"
              />
              <div>
                <div className="font-serif text-xl font-bold text-gradient-orange-purple">
                  Prepadoo Academy
                </div>
                <div className="text-xs text-muted-foreground">Admin Dashboard</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm font-medium">{admin?.email}</div>
                <Badge variant="secondary" className="text-xs">Administrator</Badge>
              </div>
              <Button
                variant="outline"
                onClick={() => logoutMutation.mutate()}
                disabled={logoutMutation.isPending}
                data-testid="button-logout"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-7 mb-8">
            <TabsTrigger value="overview" data-testid="tab-overview">
              <LayoutDashboard className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="homepage" data-testid="tab-homepage">
              <Settings className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Homepage</span>
            </TabsTrigger>
            <TabsTrigger value="services" data-testid="tab-services">
              <Briefcase className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Services</span>
            </TabsTrigger>
            <TabsTrigger value="blogs" data-testid="tab-blogs">
              <BookOpen className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Blogs</span>
            </TabsTrigger>
            <TabsTrigger value="testimonials" data-testid="tab-testimonials">
              <Star className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Testimonials</span>
            </TabsTrigger>
            <TabsTrigger value="contacts" data-testid="tab-contacts">
              <Mail className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Contacts</span>
            </TabsTrigger>
            <TabsTrigger value="payments" data-testid="tab-payments">
              <CreditCard className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Payments</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <StatsCards />
          </TabsContent>

          <TabsContent value="homepage">
            <HomepageEditor />
          </TabsContent>

          <TabsContent value="services">
            <ServicesManager />
          </TabsContent>

          <TabsContent value="blogs">
            <BlogsManager />
          </TabsContent>

          <TabsContent value="testimonials">
            <TestimonialsManager />
          </TabsContent>

          <TabsContent value="contacts">
            <ContactsViewer />
          </TabsContent>

          <TabsContent value="payments">
            <PaymentsViewer />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
