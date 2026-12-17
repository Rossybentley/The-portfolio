import "dotenv/config";
import bcrypt from "bcryptjs";
import { prisma } from "../src/config/database.js";

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.log("Missing ADMIN_EMAIL or ADMIN_PASSWORD in server/.env");
    return;
  }

  const admin = await prisma.admin.findUnique({
    where: { email },
  });

  console.log("Environment email:", email);
  console.log("Admin account found:", Boolean(admin));

  if (!admin) return;

  const passwordMatches = await bcrypt.compare(
    password,
    admin.passwordHash
  );

  console.log("Password matches database:", passwordMatches);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });