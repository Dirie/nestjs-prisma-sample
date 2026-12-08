import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL as string,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const acme = await prisma.tenant.upsert({
    where: { slug: "acme" },
    update: {},
    create: {
      name: "Acme Inc",
      slug: "acme",
    },
  });

  const globex = await prisma.tenant.upsert({
    where: { slug: "globex" },
    update: {},
    create: {
      name: "Globex Corporation",
      slug: "globex",
    },
  });

  const jane = await prisma.user.upsert({
    where: { email: "jane@example.com" },
    update: {},
    create: {
      email: "jane@example.com",
      firstName: "Jane",
      lastName: "Doe",
      role: "OWNER",
      tenantId: acme.id,
    },
  });

  const john = await prisma.user.upsert({
    where: { email: "john@example.com" },
    update: {},
    create: {
      email: "john@example.com",
      firstName: "John",
      lastName: "Smith",
      role: "ADMIN",
      tenantId: acme.id,
    },
  });

  const alice = await prisma.user.upsert({
    where: { email: "alice@example.com" },
    update: {},
    create: {
      email: "alice@example.com",
      firstName: "Alice",
      lastName: "Johnson",
      role: "MEMBER",
      tenantId: globex.id,
    },
  });

  const bob = await prisma.user.upsert({
    where: { email: "bob@example.com" },
    update: {},
    create: {
      email: "bob@example.com",
      firstName: "Bob",
      lastName: "Brown",
      role: "MEMBER",
      tenantId: globex.id,
    },
  });

  await prisma.order.upsert({
    where: { reference: "ORD-SEED-001" },
    update: {},
    create: {
      reference: "ORD-SEED-001",
      amount: 149.99,
      currency: "USD",
      status: "PAID",
      tenantId: acme.id,
      userId: jane.id,
    },
  });

  await prisma.order.upsert({
    where: { reference: "ORD-SEED-002" },
    update: {},
    create: {
      reference: "ORD-SEED-002",
      amount: 79.5,
      currency: "USD",
      status: "PENDING",
      tenantId: acme.id,
      userId: john.id,
    },
  });

  await prisma.order.upsert({
    where: { reference: "ORD-SEED-003" },
    update: {},
    create: {
      reference: "ORD-SEED-003",
      amount: 249.0,
      currency: "EUR",
      status: "PAID",
      tenantId: globex.id,
      userId: alice.id,
    },
  });

  await prisma.order.upsert({
    where: { reference: "ORD-SEED-004" },
    update: {},
    create: {
      reference: "ORD-SEED-004",
      amount: 35.75,
      currency: "EUR",
      status: "CANCELLED",
      tenantId: globex.id,
      userId: bob.id,
    },
  });

  console.log("Database seeded successfully.");
  console.log(`Tenants: ${acme.name}, ${globex.name}`);
  console.log(`Users: ${jane.email}, ${john.email}, ${alice.email}, ${bob.email}`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error("Seeding failed:", error);
    await prisma.$disconnect();
    process.exit(1);
  });