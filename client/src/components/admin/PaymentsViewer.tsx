import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CreditCard, DollarSign, CheckCircle, Clock, XCircle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Payment } from "@shared/schema";
import { format } from "date-fns";

export function PaymentsViewer() {
  const { data: payments, isLoading } = useQuery<Payment[]>({
    queryKey: ["/api/payments"],
  });

  const sortedPayments = payments?.sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  ) || [];

  const paidPayments = payments?.filter(p => p.status === "paid") || [];
  const totalRevenue = paidPayments.reduce((sum, p) => sum + p.amount, 0) / 100;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "paid":
        return (
          <Badge className="bg-green-100 text-green-700">
            <CheckCircle className="w-3 h-3 mr-1" />
            Paid
          </Badge>
        );
      case "created":
        return (
          <Badge className="bg-yellow-100 text-yellow-700">
            <Clock className="w-3 h-3 mr-1" />
            Pending
          </Badge>
        );
      case "failed":
        return (
          <Badge className="bg-red-100 text-red-700">
            <XCircle className="w-3 h-3 mr-1" />
            Failed
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">Payments & Orders</h2>
        <p className="text-muted-foreground">
          Track and verify all payment transactions
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <Card className="hover-elevate">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold">₹{totalRevenue.toLocaleString("en-IN")}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Successful Payments</p>
                <p className="text-2xl font-bold">{paidPayments.length}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Orders</p>
                <p className="text-2xl font-bold">{payments?.length || 0}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payments List */}
      {isLoading ? (
        <div>Loading...</div>
      ) : sortedPayments.length > 0 ? (
        <div className="space-y-4">
          {sortedPayments.map((payment) => (
            <Card key={payment.id} className="hover-elevate" data-testid={`payment-item-${payment.id}`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-lg">{payment.planName}</h3>
                      {getStatusBadge(payment.status)}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Order ID: {payment.razorpayOrderId}</span>
                      {payment.razorpayPaymentId && (
                        <span>Payment ID: {payment.razorpayPaymentId}</span>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">
                      ₹{(payment.amount / 100).toLocaleString("en-IN")}
                    </div>
                    <div className="text-xs text-muted-foreground">{payment.currency}</div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-muted-foreground mb-1">Customer Details</div>
                    <div className="font-medium">{payment.customerName}</div>
                    <div className="text-muted-foreground">{payment.customerEmail}</div>
                    {payment.customerPhone && (
                      <div className="text-muted-foreground">{payment.customerPhone}</div>
                    )}
                  </div>
                  <div>
                    <div className="text-muted-foreground mb-1">Transaction Info</div>
                    <div>
                      Created: {format(new Date(payment.createdAt), "MMM d, yyyy h:mm a")}
                    </div>
                    {payment.paidAt && (
                      <div>
                        Paid: {format(new Date(payment.paidAt), "MMM d, yyyy h:mm a")}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-12 text-center">
            <CreditCard className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Payments Yet</h3>
            <p className="text-muted-foreground">
              Payment transactions will appear here
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
