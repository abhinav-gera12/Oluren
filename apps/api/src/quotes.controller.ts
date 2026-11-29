import { Body, Controller, Post } from "@nestjs/common";
import { quoteVisit } from "@oluren/domain";
import { parseQuoteInput } from "./parse-role.js";

@Controller()
export class QuotesController {
  @Post("quotes")
  create(@Body() body: unknown) {
    return quoteVisit(parseQuoteInput(body));
  }
}
