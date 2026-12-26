import { TimeSlot } from "../generated/prisma/client";
import { connectDB, prisma } from "../src/infrastructure/database/connect-db";
import { PasswordService } from "../src/infrastructure/services/password.service";

const DEMO_USER = {
  name: "Demo User",
  email: "demo@sweety.com",
  password: "Demo@123",
};

function getSampleDates(): Date[] {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = now.getUTCMonth();

  return [
    new Date(Date.UTC(year, month - 1, 5)),
    new Date(Date.UTC(year, month - 1, 15)),
    new Date(Date.UTC(year, month, 1)),
    new Date(Date.UTC(year, month, 2)),
  ];
}

const SAMPLE_READINGS = [
  { timeSlot: TimeSlot.MORNING_FASTING, value: 96 },
  { timeSlot: TimeSlot.AFTER_BREAKFAST, value: 132 },
  { timeSlot: TimeSlot.AFTER_LUNCH, value: 141 },
  { timeSlot: TimeSlot.AFTER_DINNER, value: 118 },
];

async function seed(): Promise<void> {
  try {
    await connectDB();

    const passwordService = new PasswordService();
    const passwordHash = await passwordService.hashPassword(DEMO_USER.password);

    const user = await prisma.user.upsert({
      where: { email: DEMO_USER.email },
      update: {
        name: DEMO_USER.name,
        passwordHash,
      },
      create: {
        name: DEMO_USER.name,
        email: DEMO_USER.email,
        passwordHash,
      },
    });

    for (const [dateIndex, date] of getSampleDates().entries()) {
      for (const reading of SAMPLE_READINGS) {
        const value = reading.value + dateIndex * 5;

        await prisma.reading.upsert({
          where: {
            userId_date_timeSlot: {
              userId: user.userId,
              date,
              timeSlot: reading.timeSlot,
            },
          },
          update: { value },
          create: {
            userId: user.userId,
            date,
            timeSlot: reading.timeSlot,
            value,
          },
        });
      }
    }

    console.log("Demo user and 16 sample glucose readings seeded successfully.");
  } catch (error) {
    console.error("Failed to seed the database:", error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

void seed();
