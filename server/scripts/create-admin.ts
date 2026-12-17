import "dotenv/config";
import { createAdminAccount } from "../src/services/admin.service.js";
import { prisma } from "../src/config/database.js";

async function main() {
  try {
    await createAdminAccount();
  } catch (error) {
    console.error("Failed to create admin account:", error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

main();