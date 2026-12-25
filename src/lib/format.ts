import Decimal from "decimal.js";
import { Prisma } from "@prisma/client";

export function decimalToApiString(
  value: Prisma.Decimal | Decimal | string | number,
): string {
  const d =
    value instanceof Prisma.Decimal
      ? value
      : value instanceof Decimal
        ? new Prisma.Decimal(value.toFixed(2))
        : new Prisma.Decimal(value);
  return d.toFixed(2);
}

export function centsToApiString(cents: bigint): string {
  return new Prisma.Decimal(cents.toString()).div(100).toFixed(2);
}

export function formatEurEs(amount: string): string {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
  }).format(Number(amount));
}