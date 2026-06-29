import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import PricingTabs from "@/components/PricingTabs";
import CustomPlans from "@/components/CustomPlans";
import BookingModal from "@/components/booking-modal";
import { useCms } from "@/hooks/useCms";
import { Badge } from "@/components/ui/badge";

type SelectedPlan = {
  planId: string;
  title: string;
  category: string;
  price: number;
};

export default function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState<SelectedPlan | null>(null);
  const { data } = useCms();

  const standardPlans = data?.standardPlans ?? [];
  const customPlans = data?.customPlans ?? [];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-32 pb-20">
        <section className="max-w-7xl mx-auto px-6 mb-16">
          <div className="text-center">
            <Badge variant="secondary" className="mb-4">
              <Sparkles className="w-3 h-3 mr-1" />
              Mentoria Packages
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Choose Your <span className="text-gradient-orange-purple font-serif">Path to Success</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Tailored programs for every stage of your career journey
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6">
          <PricingTabs
            plans={standardPlans}
            onBuyClick={(plan, category) =>
              setSelectedPlan({ planId: plan.planId, title: plan.title, category, price: plan.price })
            }
          />
          <CustomPlans
            plans={customPlans}
            onBuyClick={(plan) =>
              setSelectedPlan({ planId: plan.planId, title: plan.title, category: "Custom Mentorship", price: plan.price })
            }
          />
        </section>
      </main>

      {selectedPlan && (
        <BookingModal
          open
          onOpenChange={(open) => !open && setSelectedPlan(null)}
          {...selectedPlan}
        />
      )}
      <Footer />
    </div>
  );
}
