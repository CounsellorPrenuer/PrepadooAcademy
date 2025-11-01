import { db } from "./db";
import { admins } from "@shared/schema";
import bcrypt from "bcrypt";
import { eq } from "drizzle-orm";

async function seed() {
  console.log("Seeding database...");

  // Create default admin if not exists
  const existingAdmin = await db.select().from(admins).where(eq(admins.email, "admin@prepadooacademy.com")).limit(1);
  
  if (existingAdmin.length === 0) {
    const hashedPassword = await bcrypt.hash("prepadoo123", 10);
    await db.insert(admins).values({
      email: "admin@prepadooacademy.com",
      password: hashedPassword,
    });
    console.log("✅ Default admin created (email: admin@prepadooacademy.com, password: prepadoo123)");
  } else {
    console.log("ℹ️  Admin already exists");
  }

  console.log("Seeding complete!");
  process.exit(0);
}

seed().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
