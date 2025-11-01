import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { CheckCircle, Star, CreditCard, Shield } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const paymentFormSchema = z.object({
  customerName: z.string().min(2, "Name is required"),
  customerEmail: z.string().email("Invalid email address"),
  customerPhone: z.string().optional(),
});

type PaymentForm = z.infer<typeof paymentFormSchema>;

interface Plan {
  id: string;
  name: string;
  price: number;
  currency: string;
  popular?: boolean;
  features: string[];
  description: string;
}

const plans: Plan[] = [
  {
    id: "sat-prep",
    name: "SAT Preparation",
    price: 49900,
    currency: "INR",
    description: "Comprehensive SAT coaching for Math & English",
    features: [
      "8 weeks intensive training",
      "Full-length practice tests",
      "Personalized study plan",
      "Expert instructor guidance",
      "Progress tracking dashboard",
      "Study materials included"
    ]
  },
  {
    id: "essay-review",
    name: "Essay Review & SOP",
    price: 29900,
    currency: "INR",
    popular: true,
    description: "Professional review and guidance for essays and SOPs",
    features: [
      "Detailed essay review",
      "3 rounds of revisions",
      "Structure & content feedback",
      "Grammar & style improvements",
      "Video consultation included",
      "48-hour turnaround"
    ]
  },
  {
    id: "admission-mentorship",
    name: "Admission Mentorship",
    price: 79900,
    currency: "INR",
    description: "End-to-end admissions guidance for top universities",
    features: [
      "University selection strategy",
      "Application review & support",
      "Essay & SOP guidance",
      "Interview preparation",
      "Scholarship assistance",
      "6 months of support"
    ]
  }
];

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function Payment() {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const form = useForm<PaymentForm>({
    resolver: zodResolver(paymentFormSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      customerPhone: "",
    },
  });

  const createOrderMutation = useMutation({
    mutationFn: async (data: PaymentForm & { planId: string }) => {
      return await apiRequest("POST", "/api/payments/create-order", {
        planId: data.planId,
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
      });
    },
  });

  const verifyPaymentMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/payments/verify", data);
    },
  });

  const onSubmit = async (data: PaymentForm) => {
    if (!selectedPlan) return;

    setIsProcessing(true);
    try {
      const orderData: any = await createOrderMutation.mutateAsync({
        ...data,
        planId: selectedPlan.id,
      });

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || "",
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Prepadoo Academy",
        description: selectedPlan.name,
        order_id: orderData.razorpayOrderId,
        handler: async function (response: any) {
          try {
            await verifyPaymentMutation.mutateAsync({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });

            toast({
              title: "Payment Successful!",
              description: `You've successfully enrolled in ${selectedPlan.name}. Check your email for details.`,
            });

            form.reset();
            setSelectedPlan(null);
          } catch (error) {
            toast({
              title: "Payment Verification Failed",
              description: "Please contact support with your payment details.",
              variant: "destructive",
            });
          } finally {
            setIsProcessing(false);
          }
        },
        prefill: {
          name: data.customerName,
          email: data.customerEmail,
          contact: data.customerPhone || "",
        },
        theme: {
          color: "#ff6b35",
        },
        modal: {
          ondismiss: function () {
            setIsProcessing(false);
            toast({
              title: "Payment Cancelled",
              description: "You can try again when ready.",
            });
          },
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      setIsProcessing(false);
      toast({
        title: "Error",
        description: "Failed to initiate payment. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <div className="text-center">
          <Badge variant="secondary" className="mb-4">
            <CreditCard className="w-3 h-3 mr-1" />
            Enrollment & Payments
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Invest in Your <span className="text-gradient-orange-purple font-serif">Future</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Choose the program that's right for you and start your journey to success
          </p>
        </div>
      </section>

      {!selectedPlan ? (
        <>
          {/* Pricing Plans */}
          <section className="max-w-7xl mx-auto px-6 mb-12">
            <div className="grid md:grid-cols-3 gap-6">
              {plans.map((plan) => (
                <Card
                  key={plan.id}
                  className={`hover-elevate transition-all relative ${
                    plan.popular ? "border-primary shadow-lg" : ""
                  }`}
                  data-testid={`plan-card-${plan.id}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <Badge className="bg-primary text-primary-foreground">
                        <Star className="w-3 h-3 mr-1" />
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  <CardContent className="p-6 space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {plan.description}
                      </p>
                    </div>

                    <div>
                      <div className="text-4xl font-bold">
                        ₹{(plan.price / 100).toLocaleString("en-IN")}
                      </div>
                      <div className="text-sm text-muted-foreground">One-time payment</div>
                    </div>

                    <ul className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      className="w-full hover-elevate"
                      variant={plan.popular ? "default" : "outline"}
                      onClick={() => setSelectedPlan(plan)}
                      data-testid={`button-select-${plan.id}`}
                    >
                      Select Plan
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Trust Indicators */}
          <section className="max-w-4xl mx-auto px-6">
            <Card className="bg-card/50">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left">
                  <div className="flex items-center gap-3">
                    <Shield className="w-8 h-8 text-primary" />
                    <div>
                      <div className="font-semibold">Secure Payments</div>
                      <div className="text-sm text-muted-foreground">
                        Powered by Razorpay
                      </div>
                    </div>
                  </div>
                  <div className="hidden md:block w-px h-12 bg-border" />
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-8 h-8 text-primary" />
                    <div>
                      <div className="font-semibold">Money-Back Guarantee</div>
                      <div className="text-sm text-muted-foreground">
                        100% satisfaction guaranteed
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        </>
      ) : (
        /* Payment Form */
        <section className="max-w-2xl mx-auto px-6">
          <Card>
            <CardContent className="p-6 md:p-8">
              <div className="mb-6">
                <Button
                  variant="ghost"
                  onClick={() => setSelectedPlan(null)}
                  className="hover-elevate mb-4"
                  data-testid="button-back-to-plans"
                >
                  ← Back to Plans
                </Button>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold">{selectedPlan.name}</h2>
                    <p className="text-muted-foreground">{selectedPlan.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold">
                      ₹{(selectedPlan.price / 100).toLocaleString("en-IN")}
                    </div>
                  </div>
                </div>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="customerName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name *</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Your full name"
                            {...field}
                            data-testid="input-customer-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="customerEmail"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email *</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="your@email.com"
                            {...field}
                            data-testid="input-customer-email"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="customerPhone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone (Optional)</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="+91 98765 43210"
                            {...field}
                            data-testid="input-customer-phone"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="border-t pt-6">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                      <Shield className="w-4 h-4" />
                      <span>Secure payment powered by Razorpay</span>
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full hover-elevate"
                      disabled={isProcessing}
                      data-testid="button-proceed-payment"
                    >
                      {isProcessing ? "Processing..." : "Proceed to Payment"}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </section>
      )}
    </div>
  );
}
