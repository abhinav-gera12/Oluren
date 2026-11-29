import { BadRequestException } from "@nestjs/common";
import type { CareRole, QuoteInput } from "@oluren/domain";

const ROLES: readonly CareRole[] = ["helper", "nurse", "doctor"];

export function parseRole(value: unknown): CareRole {
  if (value === "helper" || value === "nurse" || value === "doctor") {
    return value;
  }
  throw new BadRequestException(
    `role must be one of: ${ROLES.join(", ")}`,
  );
}

function finiteNumber(value: unknown, field: string): number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new BadRequestException(`${field} must be a finite number`);
  }
  return value;
}

export function parseQuoteInput(body: unknown): QuoteInput {
  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    throw new BadRequestException("body must be a JSON object");
  }
  const record = body as Record<string, unknown>;
  return {
    role: parseRole(record.role),
    hourlyRate: finiteNumber(record.hourlyRate, "hourlyRate"),
    hours: finiteNumber(record.hours, "hours"),
    distanceKm: finiteNumber(record.distanceKm, "distanceKm"),
  };
}
