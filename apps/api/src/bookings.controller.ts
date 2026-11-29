import {
  Body,
  Controller,
  Get,
  HttpCode,
  Inject,
  Param,
  Post,
} from "@nestjs/common";
import { BookingsService } from "./bookings.service.js";
import { parseQuoteInput } from "./parse-role.js";

@Controller("bookings")
export class BookingsController {
  constructor(@Inject(BookingsService) private readonly bookings: BookingsService) {}

  @Post()
  @HttpCode(201)
  create(@Body() body: unknown) {
    return this.bookings.create(parseQuoteInput(body));
  }

  @Get(":id")
  get(@Param("id") id: string) {
    return this.bookings.get(id);
  }
}
