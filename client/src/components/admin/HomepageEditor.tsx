import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertHomepageContentSchema, type InsertHomepageContent, type HomepageContent } from "@shared/schema";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Save } from "lucide-react";

export function HomepageEditor() {
  const { toast } = useToast();

  const { data: homepage, isLoading } = useQuery<HomepageContent>({
    queryKey: ["/api/homepage"],
  });

  const form = useForm<InsertHomepageContent>({
    resolver: zodResolver(insertHomepageContentSchema),
    values: homepage || {
      heroTitle: "Your Journey,",
      heroSubtitle: "Our Guidance",
      heroDescription: "Expert SAT coaching, admissions guidance, and career mentorship to help you achieve your academic and professional dreams.",
      aboutTitle: "An educator and mentor with a passion for helping students find their path",
      aboutContent: "I am an educator and mentor with a passion for helping students find their path. Over the years, I have successfully tutored thousands for SAT and mentored students for top universities and B-Schools across the globe.",
      statsStudentsMentored: 1000,
      statsSuccessRate: 95,
      statsYearsExperience: 10,
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: InsertHomepageContent) => {
      return await apiRequest("PUT", "/api/homepage", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/homepage"] });
      toast({
        title: "Homepage Updated",
        description: "Changes have been saved successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update homepage",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertHomepageContent) => {
    updateMutation.mutate(data);
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Edit Homepage Content</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Hero Section</h3>
              <FormField
                control={form.control}
                name="heroTitle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hero Title</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-hero-title" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="heroSubtitle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hero Subtitle</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-hero-subtitle" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="heroDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hero Description</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={3} data-testid="textarea-hero-description" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-lg">About Section</h3>
              <FormField
                control={form.control}
                name="aboutTitle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>About Title</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="input-about-title" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="aboutContent"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>About Content</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={5} data-testid="textarea-about-content" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Statistics</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="statsStudentsMentored"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Students Mentored</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value))} data-testid="input-stats-students" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="statsSuccessRate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Success Rate (%)</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value))} data-testid="input-stats-success" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="statsYearsExperience"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Years Experience</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value))} data-testid="input-stats-years" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <Button type="submit" disabled={updateMutation.isPending} data-testid="button-save-homepage">
              <Save className="w-4 h-4 mr-2" />
              {updateMutation.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
