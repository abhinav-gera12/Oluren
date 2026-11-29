import { Controller, Get } from "@nestjs/common";
import { catalogue } from "@oluren/domain";

@Controller()
export class CatalogueController {
  @Get("catalogue")
  list() {
    return catalogue;
  }
}
