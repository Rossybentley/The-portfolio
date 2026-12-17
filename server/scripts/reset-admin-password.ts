import "dotenv/config";
import bcrypt from "bcryptjs";
import { prisma } from "../src/config/database.js";

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error("ADMIN_EMAIL or ADMIN_PASSWORD is missing.");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const admin = await prisma.admin.update({
    where: { email: email.toLowerCase().trim() },
    data: { passwordHash },
  });

  console.log(`Password successfully reset for ${admin.email}`);
}

main()
  .catch((error) => {
    console.error("Password reset failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });