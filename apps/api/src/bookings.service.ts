import { Injectable, NotFoundException } from "@nestjs/common";
import { quoteVisit, type Quote, type QuoteInput } from "@oluren/domain";
import { randomUUID } from "node:crypto";

export type Booking = QuoteInput & {
  id: string;
  createdAt: string;
  quote: Quote;
};

@Injectable()
export class BookingsService {
  private readonly bookings = new Map<string, Booking>();

  create(input: QuoteInput): Booking {
    const booking: Booking = {
      id: randomUUID(),
      createdAt: new Date().toISOString(),
      role: input.role,
      hourlyRate: input.hourlyRate,
      hours: input.hours,
      distanceKm: input.distanceKm,
      quote: quoteVisit(input),
    };
    this.bookings.set(booking.id, booking);
    return booking;
  }

  get(id: string): Booking {
    const booking = this.bookings.get(id);
    if (!booking) {
      throw new NotFoundException(`Booking ${id} was not found`);
    }
    return booking;
  }
}
