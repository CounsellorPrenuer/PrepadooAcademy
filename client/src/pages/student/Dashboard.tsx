import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { 
  BookOpen, 
  Calendar, 
  FileText, 
  LogOut, 
  Mail, 
  Phone, 
  User,
  MessageSquare,
  GraduationCap,
  Clock,
  CheckCircle2,
  Circle,
  PlayCircle,
  Download,
  Send,
  ExternalLink
} from "lucide-react";
import type { SelectStudent, SelectEnrollment, SelectCourseMaterial, SelectMentorSession, SelectChatMessage, InsertChatMessageInput } from "@shared/schema";

export default function StudentDashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [chatSessionId] = useState("default-session");
  const [chatMessage, setChatMessage] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Fetch current student
  const { data: student, isLoading: loadingStudent } = useQuery<SelectStudent>({
    queryKey: ["/api/student/me"],
    retry: false,
  });

  // Fetch enrollments
  const { data: enrollments = [], isLoading: loadingEnrollments } = useQuery<SelectEnrollment[]>({
    queryKey: ["/api/student/enrollments"],
    enabled: !!student,
  });

  // Fetch sessions
  const { data: sessions = [], isLoading: loadingSessions } = useQuery<SelectMentorSession[]>({
    queryKey: ["/api/student/sessions"],
    enabled: !!student,
  });

  // Fetch course materials for selected course
  const { data: courseMaterials = [], isLoading: loadingMaterials } = useQuery<SelectCourseMaterial[]>({
    queryKey: ["/api/course", selectedCourse, "materials"],
    queryFn: async () => {
      if (!selectedCourse) return [];
      const response = await fetch(`/api/course/${selectedCourse}/materials`, {
        credentials: 'include',
      });
      if (!response.ok) throw new Error('Failed to fetch materials');
      return response.json();
    },
    enabled: !!student && !!selectedCourse,
  });

  // Fetch chat messages
  const { data: chatMessages = [], isLoading: loadingChat } = useQuery<SelectChatMessage[]>({
    queryKey: ["/api/chat", chatSessionId, "messages"],
    queryFn: async () => {
      const response = await fetch(`/api/chat/${chatSessionId}/messages`, {
        credentials: 'include',
      });
      if (!response.ok) throw new Error('Failed to fetch messages');
      return response.json();
    },
    enabled: !!student,
    refetchInterval: 5000, // Poll every 5 seconds for new messages
  });

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const logoutMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("/api/student/logout", {
        method: "POST",
      });
    },
    onSuccess: () => {
      queryClient.clear();
      toast({
        title: "Logged out",
        description: "You have been successfully logged out.",
      });
      setLocation("/student/login");
    },
    onError: () => {
      toast({
        title: "Logout failed",
        description: "Please try again.",
        variant: "destructive",
      });
    },
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (message: string) => {
      return await apiRequest("/api/chat/messages", {
        method: "POST",
        body: JSON.stringify({
          sessionId: chatSessionId,
          senderName: student?.name || "Student",
          senderEmail: student?.email || "",
          message,
          isStaff: false,
        }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/chat", chatSessionId, "messages"] });
      setChatMessage("");
    },
    onError: () => {
      toast({
        title: "Failed to send message",
        description: "Please try again.",
        variant: "destructive",
      });
    },
  });

  // Redirect if not authenticated
  if (!loadingStudent && !student) {
    setLocation("/student/login");
    return null;
  }

  if (loadingStudent) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const upcomingSessions = sessions.filter(s => 
    new Date(s.scheduledAt) > new Date() && s.status === "scheduled"
  );

  const completedSessions = sessions.filter(s => s.status === "completed");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <GraduationCap className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold">Student Dashboard</h1>
              <p className="text-sm text-muted-foreground">Welcome back, {student?.name}</p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={() => logoutMutation.mutate()}
            disabled={logoutMutation.isPending}
            data-testid="button-logout"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 max-w-4xl">
            <TabsTrigger value="overview" data-testid="tab-overview">
              <User className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="courses" data-testid="tab-courses">
              <BookOpen className="h-4 w-4 mr-2" />
              My Courses
            </TabsTrigger>
            <TabsTrigger value="materials" data-testid="tab-materials">
              <FileText className="h-4 w-4 mr-2" />
              Materials
            </TabsTrigger>
            <TabsTrigger value="sessions" data-testid="tab-sessions">
              <Calendar className="h-4 w-4 mr-2" />
              Sessions
            </TabsTrigger>
            <TabsTrigger value="chat" data-testid="tab-chat">
              <MessageSquare className="h-4 w-4 mr-2" />
              Chat
            </TabsTrigger>
            <TabsTrigger value="profile" data-testid="tab-profile">
              <User className="h-4 w-4 mr-2" />
              Profile
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Courses</CardTitle>
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold" data-testid="text-active-courses">
                    {enrollments.filter(e => e.status === "active").length}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {enrollments.filter(e => e.status === "completed").length} completed
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Upcoming Sessions</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold" data-testid="text-upcoming-sessions">
                    {upcomingSessions.length}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {completedSessions.length} completed
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Overall Progress</CardTitle>
                  <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold" data-testid="text-overall-progress">
                    {enrollments.length > 0
                      ? Math.round(
                          enrollments.reduce((sum, e) => sum + e.progress, 0) / enrollments.length
                        )
                      : 0}%
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Average across all courses
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Access your learning resources</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-3">
                <Button variant="default" data-testid="button-view-courses" onClick={() => {
                  const tabButton = document.querySelector('[value="courses"]') as HTMLButtonElement;
                  tabButton?.click();
                }}>
                  <BookOpen className="h-4 w-4 mr-2" />
                  View My Courses
                </Button>
                <Button variant="outline" data-testid="button-schedule-session" onClick={() => {
                  const tabButton = document.querySelector('[value="sessions"]') as HTMLButtonElement;
                  tabButton?.click();
                }}>
                  <Calendar className="h-4 w-4 mr-2" />
                  View Sessions
                </Button>
                <Button variant="outline" data-testid="button-contact-support" onClick={() => setLocation("/contact")}>
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Contact Support
                </Button>
              </CardContent>
            </Card>

            {/* Recent Sessions */}
            {upcomingSessions.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Mentorship Sessions</CardTitle>
                  <CardDescription>Your scheduled sessions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {upcomingSessions.slice(0, 3).map((session) => (
                    <div
                      key={session.id}
                      className="flex items-center justify-between p-4 rounded-lg border hover-elevate"
                      data-testid={`session-${session.id}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Calendar className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold">{session.topic}</h4>
                          <p className="text-sm text-muted-foreground">
                            {new Date(session.scheduledAt).toLocaleString()}
                          </p>
                          {session.meetingLink && (
                            <p className="text-sm text-muted-foreground mt-1">
                              Duration: {session.duration} minutes
                            </p>
                          )}
                        </div>
                      </div>
                      <Badge variant={session.status === "scheduled" ? "default" : "secondary"}>
                        {session.status}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Courses Tab */}
          <TabsContent value="courses" className="space-y-6">
            {loadingEnrollments ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                <p className="mt-4 text-muted-foreground">Loading courses...</p>
              </div>
            ) : enrollments.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Courses Yet</h3>
                  <p className="text-muted-foreground mb-4">
                    You haven't enrolled in any courses yet.
                  </p>
                  <Button onClick={() => setLocation("/services")} data-testid="button-browse-services">
                    Browse Our Services
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                {enrollments.map((enrollment) => (
                  <Card key={enrollment.id} data-testid={`enrollment-${enrollment.id}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <CardTitle>{enrollment.courseName}</CardTitle>
                          <CardDescription className="mt-1">
                            Enrolled on {new Date(enrollment.enrolledAt).toLocaleDateString()}
                          </CardDescription>
                        </div>
                        <Badge variant={enrollment.status === "active" ? "default" : "secondary"}>
                          {enrollment.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium">{enrollment.progress}%</span>
                        </div>
                        <Progress value={enrollment.progress} />
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          variant="default" 
                          size="sm" 
                          className="flex-1"
                          data-testid={`button-continue-${enrollment.id}`}
                        >
                          <PlayCircle className="h-4 w-4 mr-2" />
                          Continue Learning
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Sessions Tab */}
          <TabsContent value="sessions" className="space-y-6">
            {loadingSessions ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                <p className="mt-4 text-muted-foreground">Loading sessions...</p>
              </div>
            ) : sessions.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Sessions Scheduled</h3>
                  <p className="text-muted-foreground mb-4">
                    You don't have any mentorship sessions scheduled yet.
                  </p>
                  <Button onClick={() => setLocation("/contact")} data-testid="button-contact-mentor">
                    Contact Us to Schedule
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {upcomingSessions.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Upcoming Sessions</h3>
                    <div className="grid gap-4">
                      {upcomingSessions.map((session) => (
                        <Card key={session.id} data-testid={`upcoming-session-${session.id}`}>
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex gap-4 flex-1">
                                <div className="p-3 rounded-lg bg-primary/10">
                                  <Calendar className="h-6 w-6 text-primary" />
                                </div>
                                <div className="flex-1">
                                  <h4 className="font-semibold text-lg mb-1">{session.topic}</h4>
                                  <div className="space-y-1 text-sm text-muted-foreground">
                                    <p className="flex items-center gap-2">
                                      <Clock className="h-4 w-4" />
                                      {new Date(session.scheduledAt).toLocaleString()}
                                    </p>
                                    <p>Duration: {session.duration} minutes</p>
                                    {session.notes && <p className="mt-2">{session.notes}</p>}
                                  </div>
                                  {session.meetingLink && (
                                    <Button 
                                      variant="default" 
                                      size="sm" 
                                      className="mt-3"
                                      onClick={() => window.open(session.meetingLink!, '_blank')}
                                      data-testid={`button-join-${session.id}`}
                                    >
                                      Join Meeting
                                    </Button>
                                  )}
                                </div>
                              </div>
                              <Badge variant="default">{session.status}</Badge>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {completedSessions.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Past Sessions</h3>
                    <div className="grid gap-4">
                      {completedSessions.map((session) => (
                        <Card key={session.id} data-testid={`completed-session-${session.id}`}>
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex gap-4 flex-1">
                                <div className="p-3 rounded-lg bg-muted">
                                  <CheckCircle2 className="h-6 w-6 text-muted-foreground" />
                                </div>
                                <div className="flex-1">
                                  <h4 className="font-semibold text-lg mb-1">{session.topic}</h4>
                                  <div className="space-y-1 text-sm text-muted-foreground">
                                    <p className="flex items-center gap-2">
                                      <Clock className="h-4 w-4" />
                                      {new Date(session.scheduledAt).toLocaleString()}
                                    </p>
                                    {session.notes && <p className="mt-2">{session.notes}</p>}
                                  </div>
                                </div>
                              </div>
                              <Badge variant="secondary">{session.status}</Badge>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          {/* Materials Tab */}
          <TabsContent value="materials" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Course Materials</CardTitle>
                <CardDescription>Select a course to view materials</CardDescription>
              </CardHeader>
              <CardContent>
                {enrollments.length === 0 ? (
                  <div className="text-center py-12">
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No Courses</h3>
                    <p className="text-muted-foreground">
                      Enroll in a course to access materials
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {enrollments.map((enrollment) => (
                        <Button
                          key={enrollment.id}
                          variant={selectedCourse === enrollment.courseName ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedCourse(enrollment.courseName)}
                          data-testid={`button-select-course-${enrollment.id}`}
                        >
                          {enrollment.courseName}
                        </Button>
                      ))}
                    </div>

                    {selectedCourse && (
                      <div className="mt-6">
                        {loadingMaterials ? (
                          <div className="text-center py-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                            <p className="mt-2 text-sm text-muted-foreground">Loading materials...</p>
                          </div>
                        ) : courseMaterials.length === 0 ? (
                          <div className="text-center py-8">
                            <FileText className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                            <p className="text-muted-foreground">No materials available yet</p>
                          </div>
                        ) : (
                          <div className="grid gap-4">
                            {courseMaterials.map((material) => (
                              <Card key={material.id} data-testid={`material-${material.id}`}>
                                <CardHeader>
                                  <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1">
                                      <CardTitle className="text-base">{material.title}</CardTitle>
                                      {material.description && (
                                        <CardDescription className="mt-1">
                                          {material.description}
                                        </CardDescription>
                                      )}
                                    </div>
                                    <Badge>{material.type}</Badge>
                                  </div>
                                </CardHeader>
                                <CardContent className="flex gap-2">
                                  {material.fileUrl && (
                                    <Button
                                      variant="default"
                                      size="sm"
                                      onClick={() => window.open(material.fileUrl!, '_blank')}
                                      data-testid={`button-download-${material.id}`}
                                    >
                                      <Download className="h-4 w-4 mr-2" />
                                      Download
                                    </Button>
                                  )}
                                  {material.externalUrl && (
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={() => window.open(material.externalUrl!, '_blank')}
                                      data-testid={`button-external-${material.id}`}
                                    >
                                      <ExternalLink className="h-4 w-4 mr-2" />
                                      Open Link
                                    </Button>
                                  )}
                                </CardContent>
                              </Card>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Chat Tab */}
          <TabsContent value="chat" className="space-y-6">
            <Card className="h-[600px] flex flex-col">
              <CardHeader>
                <CardTitle>Live Support Chat</CardTitle>
                <CardDescription>Get help from our support team</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col p-0">
                <ScrollArea className="flex-1 p-4" data-testid="chat-messages">
                  {loadingChat ? (
                    <div className="text-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                      <p className="mt-2 text-sm text-muted-foreground">Loading chat...</p>
                    </div>
                  ) : chatMessages.length === 0 ? (
                    <div className="text-center py-12">
                      <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No messages yet</h3>
                      <p className="text-muted-foreground">
                        Start a conversation with our support team
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {chatMessages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex ${msg.isStaff ? 'justify-start' : 'justify-end'}`}
                          data-testid={`chat-message-${msg.id}`}
                        >
                          <div
                            className={`max-w-[70%] rounded-lg p-3 ${
                              msg.isStaff
                                ? 'bg-muted'
                                : 'bg-primary text-primary-foreground'
                            }`}
                          >
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold text-sm">{msg.senderName}</span>
                              {msg.isStaff && (
                                <Badge variant="secondary" className="text-xs">Staff</Badge>
                              )}
                            </div>
                            <p className="text-sm">{msg.message}</p>
                            <p className="text-xs opacity-70 mt-1">
                              {new Date(msg.sentAt).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      ))}
                      <div ref={chatEndRef} />
                    </div>
                  )}
                </ScrollArea>
                <div className="p-4 border-t">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (chatMessage.trim()) {
                        sendMessageMutation.mutate(chatMessage);
                      }
                    }}
                    className="flex gap-2"
                  >
                    <Input
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      placeholder="Type your message..."
                      disabled={sendMessageMutation.isPending}
                      data-testid="input-chat-message"
                    />
                    <Button
                      type="submit"
                      disabled={sendMessageMutation.isPending || !chatMessage.trim()}
                      data-testid="button-send-message"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </form>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>Your account details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg border">
                  <User className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="font-medium" data-testid="text-profile-name">{student?.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg border">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium" data-testid="text-profile-email">{student?.email}</p>
                  </div>
                </div>
                {student?.phone && (
                  <div className="flex items-center gap-3 p-3 rounded-lg border">
                    <Phone className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="font-medium" data-testid="text-profile-phone">{student.phone}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
