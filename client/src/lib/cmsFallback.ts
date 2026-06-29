import type { BlogPost, CmsContent } from "./sanity";

function block(text: string) {
  return {
    _type: "block",
    _key: text.slice(0, 12),
    style: "normal",
    markDefs: [],
    children: [{ _type: "span", _key: "span", text, marks: [] }],
  };
}

const fallbackBlogPosts: BlogPost[] = [
  {
    _id: "fallback-blog-1",
    title: "SAT Preparation: A Strategic Approach",
    slug: "sat-preparation-strategic-approach",
    excerpt: "Learn how to build a study plan that maximizes your SAT score with proven techniques from Prepadoo Academy.",
    author: "Raghuveer Pasapula",
    publishedAt: "2026-06-01T09:00:00.000Z",
    featured: true,
    body: [
      block("The SAT is more than a test of knowledge — it rewards strategy, timing, and consistent practice."),
      block("Start with a diagnostic test to identify your strengths and gaps. Build a weekly schedule that balances content review with timed practice sections."),
      block("Focus on understanding question patterns rather than memorizing answers. Review every mistake and track your progress over time."),
    ],
  },
  {
    _id: "fallback-blog-2",
    title: "College Admissions: Standing Out in a Competitive Pool",
    slug: "college-admissions-standing-out",
    excerpt: "Expert guidance on building a compelling application profile for top universities worldwide.",
    author: "Raghuveer Pasapula",
    publishedAt: "2026-05-15T09:00:00.000Z",
    featured: false,
    body: [
      block("Top universities seek students who demonstrate genuine passion, leadership, and intellectual curiosity beyond grades."),
      block("Craft a narrative that connects your extracurricular activities, essays, and recommendations into a cohesive story."),
    ],
  },
  {
    _id: "fallback-blog-3",
    title: "Career Planning for High School Students",
    slug: "career-planning-high-school",
    excerpt: "Why early career exploration matters and how mentorship can guide your path forward.",
    author: "Raghuveer Pasapula",
    publishedAt: "2026-05-01T09:00:00.000Z",
    featured: false,
    body: [
      block("Early career exploration helps students make informed choices about courses, activities, and college majors."),
      block("Work with mentors who can help you discover your strengths and align them with real-world opportunities."),
    ],
  },
];

export const CMS_FALLBACK: CmsContent = {
  standardPlans: [
    { _id: "fallback-pkg-1", planId: "pkg-1", title: "Discover", subgroup: "8-10", price: 5500, features: ["Psychometric assessment", "1 career counselling session", "Lifetime Knowledge Gateway access", "Live webinar invites"] },
    { _id: "fallback-pkg-2", planId: "pkg-2", title: "Discover Plus+", subgroup: "8-10", price: 15000, features: ["Psychometric assessments", "8 career counselling sessions (1/year)", "Custom reports & study abroad guidance", "CV building"] },
    { _id: "fallback-pkg-3", planId: "pkg-3", title: "Achieve Online", subgroup: "10-12", price: 5999, features: ["Psychometric assessment", "1 career counselling session", "Lifetime Knowledge Gateway access", "Pre-recorded webinars"] },
    { _id: "fallback-pkg-4", planId: "pkg-4", title: "Achieve Plus+", subgroup: "10-12", price: 10599, features: ["Psychometric assessment", "4 career counselling sessions", "Custom reports & study abroad guidance", "CV reviews"] },
    { _id: "fallback-pkg-5", planId: "pkg-5", title: "Ascend Online", subgroup: "college", price: 6499, features: ["Psychometric assessment", "1 career counselling session", "Lifetime Knowledge Gateway access", "Pre-recorded webinars"] },
    { _id: "fallback-pkg-6", planId: "pkg-6", title: "Ascend Plus+", subgroup: "college", price: 10599, features: ["Psychometric assessment", "3 career counselling sessions", "Certificate/online course info", "CV reviews for jobs"] },
    { _id: "fallback-mp-3", planId: "mp-3", title: "Ascend Online", subgroup: "working", price: 6499, features: ["Psychometric assessment", "1 career counselling session", "Lifetime Knowledge Gateway access", "Pre-recorded webinars"] },
    { _id: "fallback-mp-2", planId: "mp-2", title: "Ascend Plus+", subgroup: "working", price: 10599, features: ["Psychometric assessment", "3 career counselling sessions", "Certificate/online course info", "CV reviews for jobs"] },
  ],
  customPlans: [
    { _id: "fallback-career-report", planId: "career-report", title: "Career Report", price: 1500, description: "Get a detailed report of your psychometric assessment for a scientific analysis of your interests. Find out where your interests lie and which future paths you can potentially consider." },
    { _id: "fallback-career-report-counselling", planId: "career-report-counselling", title: "Career Report + Career Counselling", price: 3000, description: "Connect with India's top career coaches to analyse your psychometric report and shortlist the top three career paths you're most likely to enjoy and excel at." },
    { _id: "fallback-knowledge-gateway", planId: "knowledge-gateway", title: "Knowledge Gateway + Career Helpline Access", price: 100, description: "Unlock holistic information on your career paths and get direct access to Prepadoo Academy's experts, who will resolve your career-related queries through our dedicated Career Helpline." },
    { _id: "fallback-one-to-one-session", planId: "one-to-one-session", title: "One-to-One Session with a Career Expert", price: 3500, description: "Resolve your career queries and glimpse into your future world through a one-on-one session with an expert from your chosen field." },
    { _id: "fallback-college-admission-planning", planId: "college-admission-planning", title: "College Admission Planning", price: 3000, description: "Get unbiased recommendations and details on your future college options in India and abroad, organised in one resourceful planner." },
    { _id: "fallback-exam-stress-management", planId: "exam-stress-management", title: "Exam Stress Management", price: 1000, description: "Get expert guidance on tackling exam stress, planning your study schedule, revision tips and more from India's top educators." },
    { _id: "fallback-cap-100", planId: "cap-100", title: "College Admissions Planner - 100 (CAP-100)", price: 199, description: "Rs.199 for a ranked list of the top 100 colleges in your course. Get an expert-curated list of colleges based on verified cut-offs." },
  ],
  blogPosts: fallbackBlogPosts,
  testimonials: [
    { _id: "fallback-testimonial-1", name: "Ananya R.", role: "SAT Student", quote: "Prepadoo Academy helped me improve my SAT score by 200 points. Raghuveer's personalized approach made all the difference!", rating: 5 },
    { _id: "fallback-testimonial-2", name: "Rohan K.", role: "College Admit", quote: "Got into my dream university with their admissions guidance. The essay review and interview prep were invaluable.", rating: 5 },
    { _id: "fallback-testimonial-3", name: "Priya M.", role: "Career Mentee", quote: "The career counseling sessions gave me clarity on my path forward. Highly recommend Prepadoo Academy!", rating: 5 },
  ],
  services: [
    { _id: "fallback-service-1", title: "SAT Preparation", description: "Comprehensive SAT coaching with personalized study plans and practice tests.", link: "/services" },
    { _id: "fallback-service-2", title: "Essay Review & SOP", description: "Expert feedback on college essays and statements of purpose.", link: "/services" },
    { _id: "fallback-service-3", title: "Resume Building", description: "Professional resume crafting for college and job applications.", link: "/services" },
    { _id: "fallback-service-4", title: "Career Guidance", description: "One-on-one mentorship to help you discover and pursue your ideal career path.", link: "/services" },
    { _id: "fallback-service-5", title: "Admissions Guidance", description: "End-to-end support for college applications worldwide.", link: "/services" },
    { _id: "fallback-service-6", title: "Workshops & Seminars", description: "Interactive sessions on test prep, admissions, and career planning.", link: "/workshops" },
  ],
};
