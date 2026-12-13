import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

try {
  process.loadEnvFile(".env");
} catch {
  // Env may already be injected by the Prisma CLI or the host.
}

const prisma = new PrismaClient();

function daysAgo(days: number, hours = 0): Date {
  return new Date(Date.now() - days * 86_400_000 - hours * 3_600_000);
}

async function main() {
  const adminEmail = (process.env.ADMIN_EMAIL ?? "").toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  const demoEmail = (process.env.DEMO_EMAIL ?? "").toLowerCase();
  const demoPassword = process.env.DEMO_PASSWORD;

  if (!adminEmail || !adminPassword || !demoEmail || !demoPassword) {
    throw new Error(
      "Set ADMIN_EMAIL, ADMIN_PASSWORD, DEMO_EMAIL and DEMO_PASSWORD before seeding.",
    );
  }

  const [adminHash, demoHash] = await Promise.all([
    bcrypt.hash(adminPassword, 10),
    bcrypt.hash(demoPassword, 10),
  ]);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: { role: "admin" },
    create: {
      email: adminEmail,
      passwordHash: adminHash,
      fullName: "Sendasap Admin",
      phoneNumber: "08030000000",
      role: "admin",
    },
  });

  const importer = await prisma.user.upsert({
    where: { email: demoEmail },
    update: {},
    create: {
      email: demoEmail,
      passwordHash: demoHash,
      fullName: "Adaeze Okonkwo",
      phoneNumber: "08031234567",
      role: "user",
    },
  });

  const existingShipments = await prisma.shipment.count({
    where: { userId: importer.id },
  });

  if (existingShipments === 0) {
    const cargo = await prisma.shipment.create({
      data: {
        userId: importer.id,
        trackingNumber: "SDA-2026-4F7A21C9",
        origin: "Guangzhou, China",
        destination: "Lagos, Nigeria",
        freightType: "cargo",
        status: "CUSTOMS_CLEARANCE",
        customsNotes:
          "Duties assessed at Apapa. Agent has the bill of lading; awaiting final release.",
        createdAt: daysAgo(12),
        events: {
          create: [
            {
              status: "PENDING",
              note: "Shipment booked. Awaiting freight handover.",
              createdAt: daysAgo(12),
              createdById: importer.id,
            },
            {
              status: "IN_TRANSIT",
              note: "Consolidated in Guangzhou and loaded for sea freight.",
              createdAt: daysAgo(8),
              createdById: admin.id,
            },
            {
              status: "CUSTOMS_CLEARANCE",
              note: "Arrived Apapa. Documentation submitted for clearing.",
              createdAt: daysAgo(2),
              createdById: admin.id,
            },
          ],
        },
      },
    });

    const express = await prisma.shipment.create({
      data: {
        userId: importer.id,
        trackingNumber: "SDA-2026-9B2E6D10",
        origin: "Shenzhen, China",
        destination: "Lagos, Nigeria",
        freightType: "express",
        status: "IN_TRANSIT",
        createdAt: daysAgo(4),
        events: {
          create: [
            {
              status: "PENDING",
              note: "Shipment booked. Awaiting freight handover.",
              createdAt: daysAgo(4),
              createdById: importer.id,
            },
            {
              status: "IN_TRANSIT",
              note: "Air freight departed Shenzhen. ETA Lagos in 3 days.",
              createdAt: daysAgo(1),
              createdById: admin.id,
            },
          ],
        },
      },
    });

    const local = await prisma.shipment.create({
      data: {
        userId: importer.id,
        trackingNumber: "SDA-2026-1C8F5A02",
        origin: "Sendasap hub, Ipaja",
        destination: "Ikeja, Lagos",
        freightType: "ground",
        status: "DELIVERED",
        createdAt: daysAgo(20),
        events: {
          create: [
            {
              status: "PENDING",
              note: "Shipment booked for local dispatch.",
              createdAt: daysAgo(20),
              createdById: importer.id,
            },
            {
              status: "IN_TRANSIT",
              note: "Dispatched with rider from the Ipaja hub.",
              createdAt: daysAgo(20, 3),
              createdById: admin.id,
            },
            {
              status: "DELIVERED",
              note: "Delivered and signed for at the destination.",
              createdAt: daysAgo(20, 5),
              createdById: admin.id,
            },
          ],
        },
      },
    });

    const quotedRequest = await prisma.procurementRequest.create({
      data: {
        userId: importer.id,
        requestNumber: "PRC-2026-8D2A41",
        productName: "Solar-powered LED street lights, 60W",
        sourceUrl:
          "https://www.alibaba.com/product-detail/60W-LED-Solar-Street-Light",
        quantity: 40,
        description:
          "60W solar street lights with motion sensor, IP65. Need the pole bracket option too. Prefer warm white.",
        status: "quoted",
        quotedAmount: 185_000,
        adminNotes:
          "Two suppliers shortlisted. Unit quote includes freight estimate; sample photos available on request.",
        createdAt: daysAgo(9),
      },
    });

    await prisma.procurementRequest.create({
      data: {
        userId: importer.id,
        requestNumber: "PRC-2026-5E9B73",
        productName: "Stainless steel dough mixers",
        quantity: 12,
        description:
          "Commercial dough mixer, 15L stainless bowl, 220V. Need supplier confirmation on plug type and warranty.",
        status: "sourcing",
        createdAt: daysAgo(3),
      },
    });

    await prisma.notification.createMany({
      data: [
        {
          userId: importer.id,
          message: `Shipment ${cargo.trackingNumber} is now "Customs clearance".`,
          href: `/shipments/${cargo.id}`,
          createdAt: daysAgo(2),
        },
        {
          userId: importer.id,
          message: `Shipment ${express.trackingNumber} is now "In transit".`,
          href: `/shipments/${express.id}`,
          createdAt: daysAgo(1),
          readAt: daysAgo(0, 20),
        },
        {
          userId: importer.id,
          message: `Procurement PRC-2026-8D2A41 (Solar-powered LED street lights, 60W) is now "Quote ready".`,
          href: `/procurement/${quotedRequest.id}`,
          createdAt: daysAgo(1, 6),
        },
        {
          userId: importer.id,
          message: `Shipment ${local.trackingNumber} is now "Delivered".`,
          href: `/shipments/${local.id}`,
          createdAt: daysAgo(20, 5),
          readAt: daysAgo(19),
        },
      ],
    });

    console.log("Seeded demo shipments, sourcing requests and notifications.");
  } else {
    console.log("Demo importer already has data; skipped demo records.");
  }

  console.log(`Admin ready: ${admin.email}`);
  console.log(`Importer ready: ${importer.email}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
