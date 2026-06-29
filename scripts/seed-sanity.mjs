import { createClient } from "@sanity/client";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

try {
  const envPath = resolve(dirname(fileURLToPath(import.meta.url)), "..", ".env.local");
  for (const line of readFileSync(envPath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (value && !process.env[key]) process.env[key] = value;
  }
} catch {
  // optional .env.local
}

const token = process.env.SANITY_EDITOR_TOKEN;
const projectId = process.env.SANITY_PROJECT_ID || "o9s3c37w";
if (!token) throw new Error("SANITY_EDITOR_TOKEN is required");

const client = createClient({
  projectId,
  dataset: "production",
  apiVersion: "2026-06-01",
  token,
  useCdn: false,
});

async function uploadFromUrl(url, label) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to fetch image: ${url}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  const asset = await client.assets.upload("image", buffer, { filename: `${label}.jpg` });
  return { _type: "image", asset: { _type: "reference", _ref: asset._id }, alt: label };
}

const imageSources = [
  ["https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=80", "SAT preparation"],
  ["https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900&q=80", "College admissions"],
  ["https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900&q=80", "Career guidance"],
  ["https://images.unsplash.com/photo-1562774053-701939374585?w=900&q=80", "Resume building"],
  ["https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=900&q=80", "Education blog"],
];
const uploadedImages = [];
for (const [url, label] of imageSources) {
  uploadedImages.push(await uploadFromUrl(url, label));
}
const [satImage, admissionsImage, careerImage, resumeImage, blogImage] = uploadedImages;

const standardPlans = [
  ["pkg-1", "Discover", "8-10", 5500, ["Psychometric assessment", "1 career counselling session", "Lifetime Knowledge Gateway access", "Live webinar invites"]],
  ["pkg-2", "Discover Plus+", "8-10", 15000, ["Psychometric assessments", "8 career counselling sessions (1/year)", "Custom reports & study abroad guidance", "CV building"]],
  ["pkg-3", "Achieve Online", "10-12", 5999, ["Psychometric assessment", "1 career counselling session", "Lifetime Knowledge Gateway access", "Pre-recorded webinars"]],
  ["pkg-4", "Achieve Plus+", "10-12", 10599, ["Psychometric assessment", "4 career counselling sessions", "Custom reports & study abroad guidance", "CV reviews"]],
  ["pkg-5", "Ascend Online", "college", 6499, ["Psychometric assessment", "1 career counselling session", "Lifetime Knowledge Gateway access", "Pre-recorded webinars"]],
  ["pkg-6", "Ascend Plus+", "college", 10599, ["Psychometric assessment", "3 career counselling sessions", "Certificate/online course info", "CV reviews for jobs"]],
  ["mp-3", "Ascend Online", "working", 6499, ["Psychometric assessment", "1 career counselling session", "Lifetime Knowledge Gateway access", "Pre-recorded webinars"]],
  ["mp-2", "Ascend Plus+", "working", 10599, ["Psychometric assessment", "3 career counselling sessions", "Certificate/online course info", "CV reviews for jobs"]],
];

const customPlans = [
  ["career-report", "Career Report", 1500, "Get a detailed report of your psychometric assessment for a scientific analysis of your interests. Find out where your interests lie and which future paths you can potentially consider."],
  ["career-report-counselling", "Career Report + Career Counselling", 3000, "Connect with India's top career coaches to analyse your psychometric report and shortlist the top three career paths you're most likely to enjoy and excel at."],
  ["knowledge-gateway", "Knowledge Gateway + Career Helpline Access", 100, "Unlock holistic information on your career paths and get direct access to Prepadoo Academy's experts, who will resolve your career-related queries through our dedicated Career Helpline."],
  ["one-to-one-session", "One-to-One Session with a Career Expert", 3500, "Resolve your career queries and glimpse into your future world through a one-on-one session with an expert from your chosen field."],
  ["college-admission-planning", "College Admission Planning", 3000, "Get unbiased recommendations and details on your future college options in India and abroad, organised in one resourceful planner."],
  ["exam-stress-management", "Exam Stress Management", 1000, "Get expert guidance on tackling exam stress, planning your study schedule, revision tips and more from India's top educators."],
  ["cap-100", "College Admissions Planner - 100 (CAP-100)", 199, "Rs.199 for a ranked list of the top 100 colleges in your course. Get an expert-curated list of colleges based on verified cut-offs."],
];

const block = (text) => ({
  _type: "block",
  _key: crypto.randomUUID().slice(0, 12),
  style: "normal",
  markDefs: [],
  children: [{ _type: "span", _key: crypto.randomUUID().slice(0, 12), text, marks: [] }],
});

const planImages = [satImage, admissionsImage, careerImage, resumeImage];

const documents = [
  ...standardPlans.map(([planId, title, subgroup, price, features], order) => ({
    _id: `standard-plan-${planId}`,
    _type: "standardPlan",
    planId, title, subgroup, price, features, order: order + 1,
    image: planImages[order % planImages.length],
  })),
  ...customPlans.map(([planId, title, price, description], order) => ({
    _id: `custom-plan-${planId}`,
    _type: "customPlan",
    planId, title, price, description, order: order + 1,
    image: planImages[order % planImages.length],
  })),
  { _id: "service-sat-prep", _type: "services", title: "SAT Preparation", description: "Comprehensive SAT coaching with personalized study plans and practice tests.", link: "/services", image: satImage, order: 1 },
  { _id: "service-essay-review", _type: "services", title: "Essay Review & SOP", description: "Expert feedback on college essays and statements of purpose.", link: "/services", image: admissionsImage, order: 2 },
  { _id: "service-resume-building", _type: "services", title: "Resume Building", description: "Professional resume crafting for college and job applications.", link: "/services", image: resumeImage, order: 3 },
  { _id: "service-career-guidance", _type: "services", title: "Career Guidance", description: "One-on-one mentorship to help you discover and pursue your ideal career path.", link: "/services", image: careerImage, order: 4 },
  { _id: "service-admissions", _type: "services", title: "Admissions Guidance", description: "End-to-end support for college applications worldwide.", link: "/admissions", image: admissionsImage, order: 5 },
  { _id: "service-workshops", _type: "services", title: "Workshops & Seminars", description: "Interactive sessions on test prep, admissions, and career planning.", link: "/workshops", image: satImage, order: 6 },
  {
    _id: "testimonial-1", _type: "testimonials", name: "Ananya R.", role: "SAT Student",
    quote: "Prepadoo Academy helped me improve my SAT score by 200 points. Raghuveer's personalized approach made all the difference!",
    rating: 5, image: satImage, order: 1,
  },
  {
    _id: "testimonial-2", _type: "testimonials", name: "Rohan K.", role: "College Admit",
    quote: "Got into my dream university with their admissions guidance. The essay review and interview prep were invaluable.",
    rating: 5, image: admissionsImage, order: 2,
  },
  {
    _id: "testimonial-3", _type: "testimonials", name: "Priya M.", role: "Career Mentee",
    quote: "The career counseling sessions gave me clarity on my path forward. Highly recommend Prepadoo Academy!",
    rating: 5, image: careerImage, order: 3,
  },
  {
    _id: "blog-sat-prep", _type: "blogPost", title: "SAT Preparation: A Strategic Approach",
    slug: { _type: "slug", current: "sat-preparation-strategic-approach" },
    excerpt: "Learn how to build a study plan that maximizes your SAT score with proven techniques from Prepadoo Academy.",
    author: "Raghuveer Pasapula", publishedAt: "2026-06-01T09:00:00.000Z", featured: true, image: blogImage,
    body: [
      block("The SAT is more than a test of knowledge — it rewards strategy, timing, and consistent practice."),
      block("Start with a diagnostic test to identify your strengths and gaps. Build a weekly schedule that balances content review with timed practice sections."),
      block("Focus on understanding question patterns rather than memorizing answers. Review every mistake and track your progress over time."),
    ],
  },
  {
    _id: "blog-admissions", _type: "blogPost", title: "College Admissions: Standing Out in a Competitive Pool",
    slug: { _type: "slug", current: "college-admissions-standing-out" },
    excerpt: "Expert guidance on building a compelling application profile for top universities worldwide.",
    author: "Raghuveer Pasapula", publishedAt: "2026-05-15T09:00:00.000Z", featured: false, image: resumeImage,
    body: [
      block("Top universities seek students who demonstrate genuine passion, leadership, and intellectual curiosity beyond grades."),
      block("Craft a narrative that connects your extracurricular activities, essays, and recommendations into a cohesive story."),
    ],
  },
  {
    _id: "blog-career-planning", _type: "blogPost", title: "Career Planning for High School Students",
    slug: { _type: "slug", current: "career-planning-high-school" },
    excerpt: "Why early career exploration matters and how mentorship can guide your path forward.",
    author: "Raghuveer Pasapula", publishedAt: "2026-05-01T09:00:00.000Z", featured: false, image: admissionsImage,
    body: [
      block("Early career exploration helps students make informed choices about courses, activities, and college majors."),
      block("Work with mentors who can help you discover your strengths and align them with real-world opportunities."),
    ],
  },
];

let transaction = client.transaction();
for (const document of documents) transaction = transaction.createOrReplace(document);
await transaction.commit();

console.log(`Seeded ${documents.length} Sanity documents for Prepadoo Academy.`);
