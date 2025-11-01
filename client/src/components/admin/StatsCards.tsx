import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Mail, CreditCard, TrendingUp } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Contact, Payment } from "@shared/schema";

export function StatsCards() {
  const { data: contacts } = useQuery<Contact[]>({
    queryKey: ["/api/contacts"],
  });

  const { data: payments } = useQuery<Payment[]>({
    queryKey: ["/api/payments"],
  });

  const totalLeads = contacts?.length || 0;
  const newLeads = contacts?.filter(c => c.status === "new").length || 0;
  const totalPayments = payments?.length || 0;
  const paidPayments = payments?.filter(p => p.status === "paid") || [];
  const totalRevenue = paidPayments.reduce((sum, p) => sum + p.amount, 0) / 100; // Convert paise to rupees

  const stats = [
    {
      title: "Total Leads",
      value: totalLeads,
      change: newLeads > 0 ? `${newLeads} new` : "No new leads",
      icon: Mail,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Total Students",
      value: "1000+",
      change: "Lifetime mentored",
      icon: Users,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      change: `${paidPayments.length} payments`,
      icon: CreditCard,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Success Rate",
      value: "95%",
      change: "Student success rate",
      icon: TrendingUp,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
  ];

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, idx) => (
        <Card key={idx} className="hover-elevate transition-all" data-testid={`stat-card-${idx}`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <div className={`w-10 h-10 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
