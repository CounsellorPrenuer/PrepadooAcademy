import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Mail, Phone, MessageSquare, Clock } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Contact } from "@shared/schema";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";

export function ContactsViewer() {
  const { toast } = useToast();

  const { data: contacts, isLoading } = useQuery<Contact[]>({
    queryKey: ["/api/contacts"],
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      return await apiRequest("PUT", `/api/contacts/${id}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/contacts"] });
      toast({ title: "Status Updated", description: "Contact status has been updated" });
    },
  });

  const sortedContacts = contacts?.sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  ) || [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new": return "bg-blue-100 text-blue-700";
      case "contacted": return "bg-yellow-100 text-yellow-700";
      case "closed": return "bg-green-100 text-green-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">Contact Submissions</h2>
        <p className="text-muted-foreground">
          Manage and respond to contact form submissions
        </p>
      </div>

      {isLoading ? (
        <div>Loading...</div>
      ) : sortedContacts.length > 0 ? (
        <div className="space-y-4">
          {sortedContacts.map((contact) => (
            <Card key={contact.id} className="hover-elevate" data-testid={`contact-item-${contact.id}`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-lg">{contact.name}</h3>
                      <Badge className={getStatusColor(contact.status)}>
                        {contact.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Mail className="w-4 h-4" />
                        {contact.email}
                      </div>
                      {contact.phone && (
                        <div className="flex items-center gap-1">
                          <Phone className="w-4 h-4" />
                          {contact.phone}
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {format(new Date(contact.createdAt), "MMM d, yyyy h:mm a")}
                      </div>
                    </div>
                  </div>
                  <Select
                    value={contact.status}
                    onValueChange={(status) =>
                      updateStatusMutation.mutate({ id: contact.id, status })
                    }
                  >
                    <SelectTrigger className="w-[140px]" data-testid={`select-status-${contact.id}`}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">New</SelectItem>
                      <SelectItem value="contacted">Contacted</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <div>
                    <div className="text-sm font-medium text-muted-foreground mb-1">
                      Service Interest
                    </div>
                    <Badge variant="outline">{contact.serviceInterest}</Badge>
                  </div>

                  <div>
                    <div className="text-sm font-medium text-muted-foreground mb-1 flex items-center gap-1">
                      <MessageSquare className="w-4 h-4" />
                      Message
                    </div>
                    <p className="text-sm bg-muted p-3 rounded-md">{contact.message}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-12 text-center">
            <Mail className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Contact Submissions</h3>
            <p className="text-muted-foreground">
              Contact form submissions will appear here
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
