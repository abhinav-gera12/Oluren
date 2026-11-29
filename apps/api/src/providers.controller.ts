import { BadRequestException, Controller, Get, Query } from "@nestjs/common";
import { providersFor, type CareRole } from "@oluren/domain";
import { parseRole } from "./parse-role.js";

@Controller()
export class ProvidersController {
  @Get("providers")
  list(
    @Query("role") role: string | undefined,
    @Query("city") city: string | undefined,
  ) {
    if (role === undefined || role === "") {
      throw new BadRequestException("role is required");
    }
    const careRole: CareRole = parseRole(role);
    const cityFilter = city === undefined || city === "" ? undefined : city;
    return providersFor(careRole, cityFilter);
  }
}
