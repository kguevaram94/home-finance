import { OwnerCode, PrismaClient } from "@prisma/client";
import { execSync } from "node:child_process";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { FundingTrailError } from "@/services/funding-trail.service";
import {
  consumeFundingTrail,
  getAvailableFundingBalance,
  openOrIncrementFundingTrail,
} from "@/services/funding-trail.service";

const databaseUrl = process.env.DATABASE_URL;
const prisma = databaseUrl ? new PrismaClient() : null;

describe.runIf(Boolean(databaseUrl))("funding trail", () => {
  let propertyId: string;
  let kevinId: string;

  beforeAll(async () => {
    execSync("npm run db:migrate", { stdio: "pipe", env: process.env });
    execSync("npm run db:seed", { stdio: "pipe", env: process.env });
    const property = await prisma!.property.findFirstOrThrow();
    propertyId = property.id;
    const kevin = await prisma!.user.findFirstOrThrow({
      where: { code: OwnerCode.KEVIN },
    });
    kevinId = kevin.id;
  });

  afterAll(async () => {
    await prisma?.$disconnect();
  });

  it("opens, partially consumes, and fully consumes FIFO", async () => {
    await openOrIncrementFundingTrail({
      propertyId,
      ownerUserId: kevinId,
      amount: "100.00",
      actorUserId: kevinId,
    });
    await openOrIncrementFundingTrail({
      propertyId,
      ownerUserId: kevinId,
      amount: "50.00",
      actorUserId: kevinId,
    });

    expect(
      (await getAvailableFundingBalance({ propertyId, ownerUserId: kevinId })).toFixed(2),
    ).toBe("150.00");

    await consumeFundingTrail({
      propertyId,
      ownerUserId: kevinId,
      amount: "80.00",
      actorUserId: kevinId,
    });

    expect(
      (await getAvailableFundingBalance({ propertyId, ownerUserId: kevinId })).toFixed(2),
    ).toBe("70.00");

    await consumeFundingTrail({
      propertyId,
      ownerUserId: kevinId,
      amount: "70.00",
      actorUserId: kevinId,
    });

    expect(
      (await getAvailableFundingBalance({ propertyId, ownerUserId: kevinId })).toFixed(2),
    ).toBe("0.00");
  });

  it("rejects over-consumption without exception", async () => {
    await expect(
      consumeFundingTrail({
        propertyId,
        ownerUserId: kevinId,
        amount: "9999.00",
        actorUserId: kevinId,
      }),
    ).rejects.toBeInstanceOf(FundingTrailError);
  });

  it("records explicit exception for over-consumption when reason provided", async () => {
    await openOrIncrementFundingTrail({
      propertyId,
      ownerUserId: kevinId,
      amount: "10.00",
      actorUserId: kevinId,
    });

    const result = await consumeFundingTrail({
      propertyId,
      ownerUserId: kevinId,
      amount: "25.00",
      actorUserId: kevinId,
      overConsumptionReason: "Prueba controlada PR-T3",
    });

    expect(result.allocations.length).toBeGreaterThan(0);
    const audit = await prisma!.auditLog.findFirst({
      where: {
        action: "FUNDING_TRAIL_OVER_CONSUMPTION_EXCEPTION",
        propertyId,
      },
      orderBy: { at: "desc" },
    });
    expect(audit?.reason).toBe("Prueba controlada PR-T3");
  });

  it("prevents duplicate allocation double-count via bounded consume", async () => {
    const trail = await openOrIncrementFundingTrail({
      propertyId,
      ownerUserId: kevinId,
      amount: "40.00",
      actorUserId: kevinId,
    });

    await consumeFundingTrail({
      propertyId,
      ownerUserId: kevinId,
      amount: "40.00",
      fundingTrailId: trail.id,
      actorUserId: kevinId,
    });

    await expect(
      consumeFundingTrail({
        propertyId,
        ownerUserId: kevinId,
        amount: "0.01",
        fundingTrailId: trail.id,
        actorUserId: kevinId,
      }),
    ).rejects.toBeInstanceOf(FundingTrailError);
  });
});