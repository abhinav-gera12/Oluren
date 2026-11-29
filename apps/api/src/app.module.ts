import { Module } from "@nestjs/common";
import { BookingsController } from "./bookings.controller.js";
import { BookingsService } from "./bookings.service.js";
import { CatalogueController } from "./catalogue.controller.js";
import { HealthController } from "./health.controller.js";
import { ProvidersController } from "./providers.controller.js";
import { QuotesController } from "./quotes.controller.js";

@Module({
  controllers: [
    HealthController,
    CatalogueController,
    ProvidersController,
    QuotesController,
    BookingsController,
  ],
  providers: [BookingsService],
})
export class AppModule {}
