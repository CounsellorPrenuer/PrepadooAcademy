import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import session from "express-session";
import pgSession from "connect-pg-simple";
import { randomBytes, createHmac } from "crypto";
import bcrypt from "bcrypt";
import Razorpay from "razorpay";
import { sendContactNotification, sendPaymentConfirmation } from "./email";
import { pool } from "./db";
import { 
  adminLoginSchema,
  studentLoginSchema,
  studentRegisterSchema,
  insertServiceSchema,
  updateServiceSchema,
  insertBlogSchema,
  updateBlogSchema,
  insertTestimonialSchema,
  updateTestimonialSchema,
  insertContactSchema,
  insertPaymentSchema,
  paymentVerificationSchema,
  insertHomepageContentSchema,
  updateHomepageContentSchema,
  insertCourseMaterialSchema,
  updateCourseMaterialSchema,
  insertSessionSchema,
  updateSessionSchema,
  insertChatMessageSchema,
  insertEnrollmentSchema,
} from "@shared/schema";

// Server-side payment plans configuration
const PAYMENT_PLANS: Record<string, { name: string; amount: number; currency: string }> = {
  "sat-prep": {
    name: "SAT Preparation",
    amount: 49900, // in paise (₹499)
    currency: "INR",
  },
  "essay-review": {
    name: "Essay Review & SOP",
    amount: 29900, // in paise (₹299)
    currency: "INR",
  },
  "admission-mentorship": {
    name: "Admission Mentorship",
    amount: 79900, // in paise (₹799)
    currency: "INR",
  },
};

declare module "express-session" {
  interface SessionData {
    adminId: string;
    studentId: string;
  }
}

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || "",
  key_secret: process.env.RAZORPAY_KEY_SECRET || "",
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Trust proxy for production deployments (required for secure cookies behind TLS termination)
  if (process.env.NODE_ENV === "production") {
    app.set("trust proxy", 1);
  }
  
  // Enforce session secret configuration (required for persistent sessions)
  const sessionSecret = process.env.SESSION_SECRET;
  if (!sessionSecret) {
    throw new Error(
      "SESSION_SECRET environment variable is required. " +
      "Sessions will not persist across server restarts without a stable secret. " +
      "Please set SESSION_SECRET in your environment variables."
    );
  }
  
  // PostgreSQL session store
  const PgStore = pgSession(session);
  
  // Session middleware with persistent store
  app.use(
    session({
      store: new PgStore({
        pool,
        tableName: "session", // PostgreSQL table for sessions
        createTableIfMissing: true,
      }),
      secret: sessionSecret,
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: process.env.NODE_ENV === "production",
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
      },
    })
  );

  // Middleware to check if admin is authenticated
  const requireAdmin = async (req: Request, res: Response, next: Function) => {
    if (!req.session.adminId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    next();
  };

  // ===== ADMIN AUTH ROUTES =====

  // Admin Login
  app.post("/api/admin/login", async (req: Request, res: Response) => {
    try {
      const { email, password } = adminLoginSchema.parse(req.body);
      
      const admin = await storage.getAdminByEmail(email);
      if (!admin) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const isValidPassword = await bcrypt.compare(password, admin.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      req.session.adminId = admin.id;
      res.json({ id: admin.id, email: admin.email });
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Login failed" });
    }
  });

  // Admin Logout
  app.post("/api/admin/logout", (req: Request, res: Response) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "Logout failed" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });

  // Get Admin Session
  app.get("/api/admin/session", requireAdmin, async (req: Request, res: Response) => {
    try {
      const admin = await storage.getAdmin(req.session.adminId!);
      if (!admin) {
        return res.status(404).json({ message: "Admin not found" });
      }
      res.json({ id: admin.id, email: admin.email });
    } catch (error) {
      res.status(500).json({ message: "Failed to get session" });
    }
  });

  // ===== HOMEPAGE CONTENT ROUTES =====

  // Get Homepage Content
  app.get("/api/homepage", async (req: Request, res: Response) => {
    try {
      const content = await storage.getHomepageContent();
      if (!content) {
        // Return default content
        return res.json({
          heroTitle: "Your Journey,",
          heroSubtitle: "Our Guidance",
          heroDescription: "Expert SAT coaching, admissions guidance, and career mentorship to help you achieve your academic and professional dreams.",
          aboutTitle: "An educator and mentor with a passion for helping students find their path",
          aboutContent: "I am an educator and mentor with a passion for helping students find their path. Over the years, I have successfully tutored thousands for SAT and mentored students for top universities and B-Schools across the globe.",
          statsStudentsMentored: 1000,
          statsSuccessRate: 95,
          statsYearsExperience: 10,
        });
      }
      res.json(content);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch homepage content" });
    }
  });

  // Update Homepage Content (Admin Only)
  app.put("/api/homepage", requireAdmin, async (req: Request, res: Response) => {
    try {
      const content = updateHomepageContentSchema.parse(req.body);
      const updated = await storage.updateHomepageContent(content);
      res.json(updated);
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Failed to update homepage content" });
    }
  });

  // ===== SERVICE ROUTES =====

  // Get All Services
  app.get("/api/services", async (req: Request, res: Response) => {
    try {
      const services = await storage.getAllServices();
      res.json(services);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch services" });
    }
  });

  // Create Service (Admin Only)
  app.post("/api/services", requireAdmin, async (req: Request, res: Response) => {
    try {
      const service = insertServiceSchema.parse(req.body);
      const created = await storage.createService(service);
      res.status(201).json(created);
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Failed to create service" });
    }
  });

  // Update Service (Admin Only)
  app.put("/api/services/:id", requireAdmin, async (req: Request, res: Response) => {
    try {
      const service = updateServiceSchema.parse(req.body);
      const updated = await storage.updateService(req.params.id, service);
      res.json(updated);
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Failed to update service" });
    }
  });

  // Delete Service (Admin Only)
  app.delete("/api/services/:id", requireAdmin, async (req: Request, res: Response) => {
    try {
      await storage.deleteService(req.params.id);
      res.json({ message: "Service deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete service" });
    }
  });

  // ===== BLOG ROUTES =====

  // Get All Blogs
  app.get("/api/blogs", async (req: Request, res: Response) => {
    try {
      const blogs = await storage.getAllBlogs();
      res.json(blogs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch blogs" });
    }
  });

  // Create Blog (Admin Only)
  app.post("/api/blogs", requireAdmin, async (req: Request, res: Response) => {
    try {
      const blog = insertBlogSchema.parse(req.body);
      const created = await storage.createBlog(blog);
      res.status(201).json(created);
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Failed to create blog" });
    }
  });

  // Update Blog (Admin Only)
  app.put("/api/blogs/:id", requireAdmin, async (req: Request, res: Response) => {
    try {
      const blog = updateBlogSchema.parse(req.body);
      const updated = await storage.updateBlog(req.params.id, blog);
      res.json(updated);
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Failed to update blog" });
    }
  });

  // Delete Blog (Admin Only)
  app.delete("/api/blogs/:id", requireAdmin, async (req: Request, res: Response) => {
    try {
      await storage.deleteBlog(req.params.id);
      res.json({ message: "Blog deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete blog" });
    }
  });

  // ===== TESTIMONIAL ROUTES =====

  // Get All Testimonials
  app.get("/api/testimonials", async (req: Request, res: Response) => {
    try {
      const testimonials = await storage.getAllTestimonials();
      res.json(testimonials);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch testimonials" });
    }
  });

  // Create Testimonial (Admin Only)
  app.post("/api/testimonials", requireAdmin, async (req: Request, res: Response) => {
    try {
      const testimonial = insertTestimonialSchema.parse(req.body);
      const created = await storage.createTestimonial(testimonial);
      res.status(201).json(created);
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Failed to create testimonial" });
    }
  });

  // Update Testimonial (Admin Only)
  app.put("/api/testimonials/:id", requireAdmin, async (req: Request, res: Response) => {
    try {
      const testimonial = updateTestimonialSchema.parse(req.body);
      const updated = await storage.updateTestimonial(req.params.id, testimonial);
      res.json(updated);
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Failed to update testimonial" });
    }
  });

  // Delete Testimonial (Admin Only)
  app.delete("/api/testimonials/:id", requireAdmin, async (req: Request, res: Response) => {
    try {
      await storage.deleteTestimonial(req.params.id);
      res.json({ message: "Testimonial deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete testimonial" });
    }
  });

  // ===== CONTACT ROUTES =====

  // Get All Contacts (Admin Only)
  app.get("/api/contacts", requireAdmin, async (req: Request, res: Response) => {
    try {
      const contacts = await storage.getAllContacts();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch contacts" });
    }
  });

  // Create Contact (Public)
  app.post("/api/contacts", async (req: Request, res: Response) => {
    try {
      const contact = insertContactSchema.parse(req.body);
      const created = await storage.createContact(contact);
      
      // Send email notification to admin (non-blocking)
      sendContactNotification(contact).catch(err => {
        console.error("Failed to send contact notification email:", err);
      });
      
      res.status(201).json(created);
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Failed to submit contact form" });
    }
  });

  // Update Contact Status (Admin Only)
  app.put("/api/contacts/:id", requireAdmin, async (req: Request, res: Response) => {
    try {
      const { status } = req.body;
      const updated = await storage.updateContactStatus(req.params.id, status);
      res.json(updated);
    } catch (error) {
      res.status(500).json({ message: "Failed to update contact status" });
    }
  });

  // ===== PAYMENT ROUTES =====

  // Get All Payments (Admin Only)
  app.get("/api/payments", requireAdmin, async (req: Request, res: Response) => {
    try {
      const payments = await storage.getAllPayments();
      res.json(payments);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch payments" });
    }
  });

  // Create Razorpay Order (Public)
  app.post("/api/payments/create-order", async (req: Request, res: Response) => {
    try {
      const { planId, customerName, customerEmail, customerPhone } = req.body;

      // Server-side plan validation - prevent tampering
      const plan = PAYMENT_PLANS[planId];
      if (!plan) {
        return res.status(400).json({ message: "Invalid plan selected" });
      }

      // Create Razorpay order with server-defined amount
      const order = await razorpay.orders.create({
        amount: plan.amount, // Server-controlled amount in paise
        currency: plan.currency,
        receipt: `order_${Date.now()}`,
      });

      // Save to database with server-validated data
      const payment = await storage.createPayment({
        razorpayOrderId: order.id,
        planName: plan.name,
        amount: plan.amount,
        currency: plan.currency,
        customerName,
        customerEmail,
        customerPhone,
        status: "created",
      });

      res.json({
        razorpayOrderId: order.id,
        amount: order.amount,
        currency: order.currency,
      });
    } catch (error: any) {
      console.error("Razorpay order creation error:", error);
      res.status(500).json({ message: error.message || "Failed to create payment order" });
    }
  });

  // Verify Razorpay Payment (Public)
  app.post("/api/payments/verify", async (req: Request, res: Response) => {
    try {
      const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = 
        paymentVerificationSchema.parse(req.body);

      // Verify signature
      const text = `${razorpayOrderId}|${razorpayPaymentId}`;
      const generatedSignature = createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "")
        .update(text)
        .digest("hex");

      if (generatedSignature !== razorpaySignature) {
        return res.status(400).json({ message: "Invalid payment signature" });
      }

      // Update payment in database
      const payment = await storage.getPaymentByOrderId(razorpayOrderId);
      if (payment) {
        const updated = await storage.updatePayment(payment.id, {
          razorpayPaymentId,
          razorpaySignature,
          status: "paid",
          paidAt: new Date(),
        });

        // Send payment confirmation email (non-blocking)
        sendPaymentConfirmation({
          customerName: updated.customerName,
          customerEmail: updated.customerEmail,
          planName: updated.planName,
          amount: updated.amount,
          razorpayPaymentId,
        }).catch(err => {
          console.error("Failed to send payment confirmation email:", err);
        });
      }

      res.json({ message: "Payment verified successfully" });
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Payment verification failed" });
    }
  });

  // ===== STUDENT AUTH ROUTES =====

  // Middleware to check if student is authenticated
  const requireStudent = async (req: Request, res: Response, next: Function) => {
    if (!req.session.studentId) {
      return res.status(401).json({ message: "Unauthorized - Please login" });
    }
    next();
  };

  // Student Registration (Public)
  app.post("/api/student/register", async (req: Request, res: Response) => {
    try {
      const data = studentRegisterSchema.parse(req.body);

      // Check if student already exists
      const existing = await storage.getStudentByEmail(data.email);
      if (existing) {
        return res.status(400).json({ message: "Email already registered" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(data.password, 10);

      // Create student
      const student = await storage.createStudent({
        ...data,
        password: hashedPassword,
      });

      // Set session
      req.session.studentId = student.id;

      res.status(201).json({
        id: student.id,
        email: student.email,
        name: student.name,
      });
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Registration failed" });
    }
  });

  // Student Login (Public)
  app.post("/api/student/login", async (req: Request, res: Response) => {
    try {
      const { email, password } = studentLoginSchema.parse(req.body);

      const student = await storage.getStudentByEmail(email);
      if (!student) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const validPassword = await bcrypt.compare(password, student.password);
      if (!validPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Update last login time
      await storage.updateStudentLoginTime(student.id);

      // Set session
      req.session.studentId = student.id;

      res.json({
        id: student.id,
        email: student.email,
        name: student.name,
      });
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Login failed" });
    }
  });

  // Student Logout
  app.post("/api/student/logout", (req: Request, res: Response) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "Logout failed" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });

  // Get Current Student
  app.get("/api/student/me", requireStudent, async (req: Request, res: Response) => {
    try {
      const student = await storage.getStudent(req.session.studentId!);
      if (!student) {
        return res.status(404).json({ message: "Student not found" });
      }

      res.json({
        id: student.id,
        email: student.email,
        name: student.name,
        phone: student.phone,
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch student" });
    }
  });

  // ===== ENROLLMENT ROUTES =====

  // Get Student Enrollments
  app.get("/api/student/enrollments", requireStudent, async (req: Request, res: Response) => {
    try {
      const enrollments = await storage.getEnrollmentsByStudent(req.session.studentId!);
      res.json(enrollments);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch enrollments" });
    }
  });

  // Create Enrollment (Admin Only)
  app.post("/api/enrollments", requireAdmin, async (req: Request, res: Response) => {
    try {
      const enrollment = insertEnrollmentSchema.parse(req.body);
      const created = await storage.createEnrollment(enrollment);
      res.status(201).json(created);
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Failed to create enrollment" });
    }
  });

  // Update Enrollment Progress (Student or Admin)
  app.patch("/api/enrollments/:id/progress", requireStudent, async (req: Request, res: Response) => {
    try {
      const { progress } = req.body;
      const updated = await storage.updateEnrollmentProgress(req.params.id, progress);
      res.json(updated);
    } catch (error) {
      res.status(500).json({ message: "Failed to update progress" });
    }
  });

  // Get All Enrollments (Admin Only)
  app.get("/api/enrollments", requireAdmin, async (req: Request, res: Response) => {
    try {
      const enrollments = await storage.getAllEnrollments();
      res.json(enrollments);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch enrollments" });
    }
  });

  // ===== COURSE MATERIAL ROUTES =====

  // Get Course Materials (Student)
  app.get("/api/course/:courseName/materials", requireStudent, async (req: Request, res: Response) => {
    try {
      const materials = await storage.getMaterialsByCourse(req.params.courseName);
      res.json(materials);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch course materials" });
    }
  });

  // Create Course Material (Admin Only)
  app.post("/api/course-materials", requireAdmin, async (req: Request, res: Response) => {
    try {
      const material = insertCourseMaterialSchema.parse(req.body);
      const created = await storage.createCourseMaterial(material);
      res.status(201).json(created);
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Failed to create material" });
    }
  });

  // Update Course Material (Admin Only)
  app.put("/api/course-materials/:id", requireAdmin, async (req: Request, res: Response) => {
    try {
      const material = updateCourseMaterialSchema.parse(req.body);
      const updated = await storage.updateCourseMaterial(req.params.id, material);
      res.json(updated);
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Failed to update material" });
    }
  });

  // Delete Course Material (Admin Only)
  app.delete("/api/course-materials/:id", requireAdmin, async (req: Request, res: Response) => {
    try {
      await storage.deleteCourseMaterial(req.params.id);
      res.json({ message: "Material deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete material" });
    }
  });

  // ===== SESSION ROUTES =====

  // Get Student Sessions
  app.get("/api/student/sessions", requireStudent, async (req: Request, res: Response) => {
    try {
      const sessions = await storage.getSessionsByStudent(req.session.studentId!);
      res.json(sessions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch sessions" });
    }
  });

  // Get All Sessions (Admin Only)
  app.get("/api/sessions", requireAdmin, async (req: Request, res: Response) => {
    try {
      const sessions = await storage.getAllSessions();
      res.json(sessions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch sessions" });
    }
  });

  // Create Session (Admin Only)
  app.post("/api/sessions", requireAdmin, async (req: Request, res: Response) => {
    try {
      const session = insertSessionSchema.parse(req.body);
      const created = await storage.createSession(session);
      res.status(201).json(created);
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Failed to create session" });
    }
  });

  // Update Session (Admin Only)
  app.put("/api/sessions/:id", requireAdmin, async (req: Request, res: Response) => {
    try {
      const session = updateSessionSchema.parse(req.body);
      const updated = await storage.updateSession(req.params.id, session);
      res.json(updated);
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Failed to update session" });
    }
  });

  // Delete Session (Admin Only)
  app.delete("/api/sessions/:id", requireAdmin, async (req: Request, res: Response) => {
    try {
      await storage.deleteSession(req.params.id);
      res.json({ message: "Session deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete session" });
    }
  });

  // ===== CHAT ROUTES =====

  // Get Chat Messages (Public - with sessionId)
  app.get("/api/chat/:sessionId/messages", async (req: Request, res: Response) => {
    try {
      const messages = await storage.getChatMessages(req.params.sessionId);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  // Send Chat Message (Public)
  app.post("/api/chat/messages", async (req: Request, res: Response) => {
    try {
      const message = insertChatMessageSchema.parse(req.body);
      const created = await storage.createChatMessage(message);
      res.status(201).json(created);
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Failed to send message" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
